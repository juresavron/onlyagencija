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

// Execute the workflow's actual artifact guard against proposed build output.
// A regression must fail before Wrangler can attach a domain or update a Worker.
const guardMatch = deploySrc.match(
  /node --input-type=module <<'NODE'\r?\n([\s\S]*?)^\s*NODE\s*$/m,
);
if (!guardMatch) throw new Error("Dedicated Worker artifact guard is missing");
const artifactGuard = guardMatch[1].replace(/^ {10}/gm, "");

function guardStatus(
  config: Record<string, unknown>,
  explicitAccount = accountId,
) {
  const directory = mkdtempSync(join(tmpdir(), "onlytop-deploy-guard-"));
  try {
    mkdirSync(join(directory, "dist/server"), { recursive: true });
    writeFileSync(
      join(directory, "dist/server/wrangler.json"),
      JSON.stringify(config),
    );
    const result = spawnSync(process.execPath, ["--input-type=module"], {
      cwd: directory,
      input: artifactGuard,
      encoding: "utf8",
      env: { ...process.env, CLOUDFLARE_ACCOUNT_ID: explicitAccount },
    });
    if (result.error) throw result.error;
    return result.status;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

describe("dedicated Onlytop Agency deployment", () => {
  it("publishes only the agency Worker on workers.dev without inherited account or routes", () => {
    expect(wrangler.name).toBe("onlytop-agency");
    expect(wrangler.workers_dev).toBe(true);
    expect(wrangler.routes).toEqual([]);
    expect(wrangler.route).toBeUndefined();
    expect(wrangler.account_id).toBeUndefined();
    expect(wrangler.vars).toMatchObject({
      ONLYAGENCIJA_DEPLOYMENT: "agency",
      ONLYAGENCIJA_SUPABASE_URL: projectUrl,
    });
  });

  it("runs manually in its own environment using explicit dedicated credentials", () => {
    expect(deploySrc).toMatch(/^on:\n {2}workflow_dispatch:\s*\n/m);
    expect(deploySrc).not.toMatch(
      /^\s*(push|pull_request|schedule|workflow_run):/m,
    );
    expect(deploySrc).toContain("environment: onlytop-agency-production");
    expect(deploySrc).toContain("${{ secrets.ONLYTOP_CLOUDFLARE_ACCOUNT_ID }}");
    expect(deploySrc).toContain("${{ secrets.ONLYTOP_CLOUDFLARE_API_TOKEN }}");
    expect(deploySrc).not.toMatch(
      /a92371cf91375ec80a58c86db49c4cdb|fans-network|vywdpokjengptbubldns/,
    );
  });

  it("never mutates DNS, zone settings, or Worker secrets", () => {
    expect(deploySrc).not.toMatch(
      /dns_records|always_use_https|wrangler\s+secret\s+(put|bulk|delete)/,
    );
    expect(deploySrc).not.toMatch(/secrets\.SUPABASE_SERVICE_ROLE_KEY/);
    expect(deploySrc.indexOf("- name: Guard dedicated Worker")).toBeLessThan(
      deploySrc.indexOf("- name: Deploy dedicated Worker"),
    );
    expect(deploySrc).toContain(
      "npx wrangler deploy --config dist/server/wrangler.json",
    );
  });

  it("accepts the dedicated artifact and an explicitly matching account", () => {
    expect(guardStatus(wrangler)).toBe(0);
    expect(guardStatus({ ...wrangler, account_id: accountId })).toBe(0);
  });

  it.each([
    ["another Worker", { name: "fans-network" }],
    [
      "a custom domain",
      { routes: [{ pattern: "example.com", custom_domain: true }] },
    ],
    ["a singular route", { route: "example.com/*" }],
    ["disabled workers.dev", { workers_dev: false }],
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
    expect(guardStatus({ ...wrangler, ...override })).not.toBe(0);
  });

  it("rejects a deployment without an explicit valid account", () => {
    expect(guardStatus(wrangler, "")).not.toBe(0);
  });
});
