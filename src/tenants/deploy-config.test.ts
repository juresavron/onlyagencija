import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { parseConfigFileTextToJson } from "typescript";
import { describe, it, expect } from "vitest";
import { agencyMarkets } from "@/agency/markets";

const root = resolve(__dirname, "../..");
const parsedWrangler = parseConfigFileTextToJson(
  "wrangler.jsonc",
  readFileSync(resolve(root, "wrangler.jsonc"), "utf8"),
);
if (parsedWrangler.error) throw new Error("Wrangler configuration is invalid");
const wrangler = parsedWrangler.config;
const deploySrc = readFileSync(
  resolve(root, ".github/workflows/deploy.yml"),
  "utf8",
);
const accountId = "0123456789abcdef0123456789abcdef";
const projectUrl = "https://twdsyvypmqyjsrxjrzih.supabase.co";
const scriptPath = resolve(root, "scripts/check-agency-deployment.mjs");
const approved = [
  ["argentina", "onlytopagencyargentina.com"],
  ["ukraine", "onlytopagencyukraine.com"],
  ["romania", "onlytopagencyromania.com"],
  ["poland", "onlytopagencypolska.com"],
  ["greece", "onlytopagencyellada.com"],
];
const domains = approved.map(([, domain]) => domain);
const allDomains = [...domains, "onlytopagency.com"];
const pairedRoutes = (domain: string) =>
  [domain, `www.${domain}`].map((pattern) => ({
    pattern,
    custom_domain: true,
  }));
const validConfig = {
  ...wrangler,
  triggers: { crons: ["15 * * * *"] },
};
const emptyConfig = { ...validConfig, routes: [] };
const oneCountryConfig = { ...validConfig, routes: pairedRoutes(domains[0]) };
const zoneId = (index: number) => (index + 1).toString(16).padStart(32, "0");
const defaultZones = Object.fromEntries(
  allDomains.map((name, index) => [
    name,
    [{ name, id: zoneId(index), status: "active", account: { id: accountId } }],
  ]),
);

describe("country indexing deployment gate", () => {
  it.each([
    ["staged countries", [], [], true],
    ["a configured country", [domains[0]], ["argentina"], true],
    ["a country without its routes", [], ["argentina"], false],
    ["another country's routes", [domains[1]], ["argentina"], false],
    ["the unset UK domain", domains, ["united-kingdom"], false],
    ["an unknown market", domains, ["germany"], false],
    ["duplicate release entries", domains, ["argentina", "argentina"], false],
  ])("validates %s", (_label, configured, active, valid) => {
    const result = spawnSync(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        `
      const { assertIndexableMarkets } = await import(${JSON.stringify(scriptPath)});
      assertIndexableMarkets(${JSON.stringify(configured)}, ${JSON.stringify(active)});
    `,
      ],
      { encoding: "utf8", timeout: 15_000 },
    );
    expect(result.status === 0, result.stderr).toBe(valid);
  });
});

type MockFixture = {
  zones?: Record<string, unknown[]>;
  records?: Record<string, unknown[]>;
  bindings?: Record<string, unknown[]>;
  dnsPages?: Record<string, unknown[][]>;
  httpFailure?: number;
  fetchError?: boolean;
  zeroEmptyPages?: boolean;
};
type MockCall = {
  method: string;
  url: string;
  redirect: string;
  hasTimeout: boolean;
  correctToken: boolean;
};

// Invoke the same Node 24 CLI used by CI. Zone cases replace fetch before the
// module loads, so these integration tests never contact Cloudflare.
function runCheck(
  args: string[],
  config: Record<string, unknown> = emptyConfig,
  fixture?: MockFixture,
  credentials = { account: accountId, token: "synthetic-test-token" },
) {
  const directory = mkdtempSync(join(tmpdir(), "onlytop-deploy-check-"));
  try {
    mkdirSync(join(directory, "dist/server"), { recursive: true });
    writeFileSync(
      join(directory, "dist/server/wrangler.json"),
      JSON.stringify(config),
    );
    const input = `
      import { pathToFileURL } from "node:url";
      const fixture = ${JSON.stringify({ zones: defaultZones, ...fixture })};
      const calls = [];
      globalThis.fetch = async (request, init) => {
        const url = new URL(request);
        calls.push({ method: init.method, url: url.href, redirect: init.redirect,
          hasTimeout: init.signal instanceof AbortSignal,
          correctToken: init.headers.authorization === "Bearer synthetic-test-token" });
        if (fixture.fetchError) throw new Error("synthetic-test-token must never appear in diagnostics");
        if (fixture.httpFailure) return new Response(JSON.stringify({ success: false,
          errors: [{ message: "synthetic-test-token must never appear in diagnostics" }] }), { status: fixture.httpFailure });
        let result;
        let totalPages = 1;
        if (url.pathname === "/client/v4/zones") {
          result = fixture.zones[url.searchParams.get("name")] ?? [];
        } else if (url.pathname.endsWith("/dns_records")) {
          const hostname = url.searchParams.get("name");
          const pages = fixture.dnsPages?.[hostname];
          result = pages ? pages[Number(url.searchParams.get("page")) - 1] : fixture.records?.[hostname] ?? [];
          totalPages = pages?.length ?? 1;
        } else if (url.pathname.endsWith("/workers/domains")) {
          result = fixture.bindings?.[url.searchParams.get("hostname")] ?? [];
        } else {
          throw new Error("Unexpected mocked request");
        }
        if (fixture.zeroEmptyPages && result.length === 0) totalPages = 0;
        return new Response(JSON.stringify({ success: true, result, result_info: { total_pages: totalPages } }));
      };
      const { checkAgencyDeployment } = await import(pathToFileURL(${JSON.stringify(scriptPath)}).href);
      // These cases exercise staged route/DNS fixtures, independently of
      // whichever markets have since been released in production.
      try {
        await checkAgencyDeployment(${JSON.stringify(args)}, []);
      } catch (error) {
        console.error(error.message.split("\\n")[0]);
        process.exitCode = 1;
      }
      console.log("MOCK_REQUESTS " + JSON.stringify(calls));
    `;
    const result = spawnSync(process.execPath, ["--input-type=module"], {
      cwd: directory,
      input,
      encoding: "utf8",
      timeout: 15_000,
      env: {
        ...process.env,
        CLOUDFLARE_ACCOUNT_ID: credentials.account,
        CLOUDFLARE_API_TOKEN: credentials.token,
      },
    });
    if (result.error) throw result.error;
    const callsLine = result.stdout
      .split("\n")
      .find((line) => line.startsWith("MOCK_REQUESTS "));
    return {
      status: result.status,
      output: result.stdout + result.stderr,
      calls: (callsLine
        ? JSON.parse(callsLine.slice("MOCK_REQUESTS ".length))
        : []) as MockCall[],
    };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

describe("dedicated Onlytop Agency deployment", () => {
  it("pins the five new country hosts and leaves other markets unset", () => {
    expect(
      agencyMarkets
        .filter((market) => market.directoryDomain)
        .map((market) => [market.id, market.directoryDomain]),
    ).toEqual(approved);
    expect(
      agencyMarkets.find((market) => market.id === "united-kingdom")
        ?.directoryDomain,
    ).toBeNull();
  });

  it("keeps the dedicated Worker identity, bindings and explicit account selection", () => {
    expect(wrangler.name).toBe("onlytop-agency");
    expect(wrangler.workers_dev).toBe(true);
    expect(wrangler.triggers?.crons).toEqual(["15 * * * *"]);
    expect(wrangler.route).toBeUndefined();
    expect(wrangler.account_id).toBeUndefined();
    expect(wrangler.vars).toMatchObject({
      ONLYAGENCIJA_DEPLOYMENT: "agency",
      ONLYAGENCIJA_SUPABASE_URL: projectUrl,
    });
    expect(runCheck(["guard"], wrangler).status).toBe(0);
  });

  it("runs manually with dedicated credentials, then checks the artifact and zones before deployment", () => {
    expect(deploySrc).toMatch(/^on:\n {2}workflow_dispatch:\s*\n/m);
    expect(deploySrc).not.toMatch(
      /^\s*(push|pull_request|schedule|workflow_run):/m,
    );
    expect(deploySrc).toContain("environment: onlytop-agency-production");
    expect(deploySrc).toContain("${{ secrets.ONLYTOP_CLOUDFLARE_ACCOUNT_ID }}");
    expect(deploySrc).toContain("${{ secrets.ONLYTOP_CLOUDFLARE_API_TOKEN }}");
    expect(deploySrc).not.toMatch(
      /a92371cf91375ec80a58c86db49c4cdb|fans-network|vywdpokjengptbubldns|dns_records|always_use_https|wrangler\s+secret\s+(put|bulk|delete)/,
    );
    const guard = deploySrc.indexOf(
      "node scripts/check-agency-deployment.mjs guard",
    );
    const zones = deploySrc.indexOf(
      "node scripts/check-agency-deployment.mjs zones --configured",
    );
    const deploy = deploySrc.indexOf(
      "npx wrangler deploy --config dist/server/wrangler.json",
    );
    expect(guard).toBeGreaterThan(0);
    expect(zones).toBeGreaterThan(guard);
    expect(deploy).toBeGreaterThan(zones);
  });

  it.each([
    ["empty routes", []],
    ["the main English site", pairedRoutes("onlytopagency.com")],
    ["one complete approved pair", pairedRoutes(domains[0])],
    ["all five complete approved pairs", domains.flatMap(pairedRoutes)],
  ])("accepts %s", (_description, routes) => {
    expect(runCheck(["guard"], { ...wrangler, routes }).status).toBe(0);
  });

  it("accepts a matching explicit account in generated output", () => {
    expect(
      runCheck(["guard"], { ...emptyConfig, account_id: accountId }).status,
    ).toBe(0);
  });

  it.each([
    ["another Worker", { name: "fans-network" }],
    ["a retired .eu host", { routes: pairedRoutes("onlytopargentina.eu") }],
    [
      "an unpurchased Spain .com",
      { routes: pairedRoutes("onlytopagencyespana.com") },
    ],
    ["an unknown domain", { routes: pairedRoutes("example.com") }],
    [
      "an inherited Onlyworld domain",
      { routes: pairedRoutes("greecefans.com") },
    ],
    ["an inferred UK domain", { routes: pairedRoutes("onlytopuk.eu") }],
    ["an apex without www", { routes: pairedRoutes(domains[0]).slice(0, 1) }],
    ["www without its apex", { routes: pairedRoutes(domains[0]).slice(1) }],
    [
      "duplicate hostnames",
      { routes: [...pairedRoutes(domains[0]), ...pairedRoutes(domains[0])] },
    ],
    [
      "a wildcard",
      { routes: [{ pattern: `*.${domains[0]}`, custom_domain: true }] },
    ],
    [
      "a hostname with a path",
      { routes: [{ pattern: `${domains[0]}/*`, custom_domain: true }] },
    ],
    [
      "a hostname with a protocol",
      { routes: [{ pattern: `https://${domains[0]}`, custom_domain: true }] },
    ],
    [
      "a noncustom route",
      {
        routes: pairedRoutes(domains[0]).map((route) => ({
          ...route,
          custom_domain: false,
        })),
      },
    ],
    [
      "a route with an unrelated zone override",
      {
        routes: pairedRoutes(domains[0]).map((route) => ({
          ...route,
          zone_id: "unexpected",
        })),
      },
    ],
    ["a missing routes array", { routes: undefined }],
    ["a singular route", { route: "example.com/*" }],
    ["disabled workers.dev", { workers_dev: false }],
    ["missing retention trigger", { triggers: undefined }],
    ["missing retention cron", { triggers: {} }],
    ["disabled retention cleanup", { triggers: { crons: [] } }],
    ["a different retention schedule", { triggers: { crons: ["15 0 * * *"] } }],
    [
      "additional retention schedules",
      { triggers: { crons: ["15 * * * *", "30 * * * *"] } },
    ],
    [
      "missing agency isolation",
      { vars: { ONLYAGENCIJA_SUPABASE_URL: projectUrl } },
    ],
    [
      "another application project",
      {
        vars: {
          ONLYAGENCIJA_DEPLOYMENT: "agency",
          ONLYAGENCIJA_SUPABASE_URL: "https://example.supabase.co",
        },
      },
    ],
    ["a different account", { account_id: "fedcba9876543210fedcba9876543210" }],
  ])("rejects %s in generated deployment output", (_description, override) => {
    expect(
      runCheck(["guard"], { ...emptyConfig, ...override }).status,
    ).not.toBe(0);
  });

  it("rejects a deployment without an explicit valid account", () => {
    expect(
      runCheck(["guard"], emptyConfig, undefined, { account: "", token: "" })
        .status,
    ).not.toBe(0);
  });
});

describe("read-only country zone preflight", () => {
  it("checks every approved zone using GET only, a fixed origin and protected token transport", () => {
    const result = runCheck(["zones"]);
    expect(result.status).toBe(0);
    for (const domain of allDomains)
      expect(result.output).toContain(`READY ${domain}`);
    expect(result.calls).toHaveLength(30);
    for (const call of result.calls) {
      expect(call.method).toBe("GET");
      expect(new URL(call.url).origin).toBe("https://api.cloudflare.com");
      expect(call.redirect).toBe("error");
      expect(call.hasTimeout).toBe(true);
      expect(call.correctToken).toBe(true);
      expect(new URL(call.url).searchParams.get("per_page")).toBe("50");
      if (new URL(call.url).pathname === "/client/v4/zones") {
        expect(new URL(call.url).searchParams.get("account.id")).toBe(
          accountId,
        );
      }
    }
    expect(result.output).not.toContain("synthetic-test-token");
  });

  it("makes no zone requests for empty configured routes", () => {
    const result = runCheck(["zones", "--configured"], emptyConfig, undefined, {
      account: accountId,
      token: "",
    });
    expect(result.status).toBe(0);
    expect(result.calls).toEqual([]);
  });

  it("checks only configured approved zones", () => {
    const result = runCheck(["zones", "--configured"], oneCountryConfig);
    expect(result.status).toBe(0);
    expect(result.calls).toHaveLength(5);
    expect(result.output).toContain(`READY ${domains[0]}`);
    expect(result.output).not.toContain(`READY ${domains[1]}`);
  });

  it("accepts zero-page empty DNS and Worker-binding listings", () => {
    const result = runCheck(["zones", "--configured"], oneCountryConfig, {
      zeroEmptyPages: true,
    });
    expect(result.status).toBe(0);
    expect(result.output).toContain("apex clear, www clear");
  });

  it("accepts existing dedicated Worker bindings and ignores TXT/MX records", () => {
    const binding = {
      hostname: domains[0],
      service: "onlytop-agency",
      zone_id: zoneId(0),
      environment: "production",
    };
    const result = runCheck(["zones", "--configured"], oneCountryConfig, {
      bindings: { [domains[0]]: [binding] },
      records: {
        [domains[0]]: [{ name: domains[0], type: "AAAA" }],
        [`www.${domains[0]}`]: [
          { name: `www.${domains[0]}`, type: "TXT" },
          { name: `www.${domains[0]}`, type: "MX" },
        ],
      },
    });
    expect(result.status).toBe(0);
    expect(result.output).toContain("apex already attached, www clear");
  });

  it("reports missing Ukraine separately without changing any zone", () => {
    const result = runCheck(["zones"], emptyConfig, {
      zones: { ...defaultZones, "onlytopagencyukraine.com": [] },
    });
    expect(result.status).not.toBe(0);
    expect(result.output).toContain("BLOCKED onlytopagencyukraine.com");
    expect(result.output).toContain("READY onlytopagencyargentina.com");
    expect(result.calls.every((call) => call.method === "GET")).toBe(true);
  });

  it.each([
    ["inactive zone", [{ ...defaultZones[domains[0]][0], status: "pending" }]],
    [
      "wrong account",
      [
        {
          ...defaultZones[domains[0]][0],
          account: { id: "fedcba9876543210fedcba9876543210" },
        },
      ],
    ],
    [
      "incorrect zone name",
      [{ ...defaultZones[domains[0]][0], name: "greecefans.com" }],
    ],
    [
      "duplicate zone results",
      [defaultZones[domains[0]][0], defaultZones[domains[0]][0]],
    ],
  ])("blocks an %s", (_description, zones) => {
    const result = runCheck(["zones", "--configured"], oneCountryConfig, {
      zones: { [domains[0]]: zones },
    });
    expect(result.status).not.toBe(0);
    expect(result.calls).toHaveLength(1);
  });

  it.each(["A", "AAAA", "CNAME"])(
    "blocks conflicting %s records on either hostname",
    (type) => {
      for (const hostname of [domains[0], `www.${domains[0]}`]) {
        const result = runCheck(["zones", "--configured"], oneCountryConfig, {
          records: { [hostname]: [{ name: hostname, type }] },
        });
        expect(result.status).not.toBe(0);
        expect(result.output).toContain("existing address records");
      }
    },
  );

  it("blocks a country hostname attached to another Worker", () => {
    const result = runCheck(["zones", "--configured"], oneCountryConfig, {
      bindings: {
        [domains[0]]: [
          { hostname: domains[0], service: "fans-network", zone_id: zoneId(0) },
        ],
      },
    });
    expect(result.status).not.toBe(0);
    expect(result.output).toContain("attached to another Worker");
  });

  it("follows pagination so later DNS conflicts cannot be missed", () => {
    const result = runCheck(["zones", "--configured"], oneCountryConfig, {
      dnsPages: { [domains[0]]: [[], [{ name: domains[0], type: "A" }]] },
    });
    expect(result.status).not.toBe(0);
    expect(
      result.calls.some(
        (call) => new URL(call.url).searchParams.get("page") === "2",
      ),
    ).toBe(true);
  });

  it.each([{ httpFailure: 403 }, { fetchError: true }])(
    "handles permission and transport failures without printing credentials",
    (fixture) => {
      const result = runCheck(
        ["zones", "--configured"],
        oneCountryConfig,
        fixture,
      );
      expect(result.status).not.toBe(0);
      expect(result.output).toContain("BLOCKED");
      expect(result.output).not.toContain("synthetic-test-token");
    },
  );

  it("rejects missing credentials before fetching", () => {
    const result = runCheck(["zones"], emptyConfig, undefined, {
      account: accountId,
      token: "",
    });
    expect(result.status).not.toBe(0);
    expect(result.calls).toEqual([]);
  });

  it("rejects unknown configured domains before fetching", () => {
    const result = runCheck(["zones", "--configured"], {
      ...wrangler,
      routes: pairedRoutes("greecefans.com"),
    });
    expect(result.status).not.toBe(0);
    expect(result.calls).toEqual([]);
  });
});
