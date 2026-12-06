import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { agencyMarkets } from "../src/agency/markets.ts";
import { INDEXABLE_AGENCY_MARKETS } from "../src/agency/seo-release.ts";
import { AGENCY_HOSTNAME } from "../src/agency/domains.ts";

const workerName = "onlytop-agency";
const projectUrl = "https://twdsyvypmqyjsrxjrzih.supabase.co";
const artifactPath = "dist/server/wrangler.json";
const apiOrigin = "https://api.cloudflare.com";

const countryDomains = agencyMarkets
  .map((market) => market.directoryDomain)
  .filter((domain) => domain !== null);

assert.equal(
  countryDomains.length,
  5,
  "Exactly five new country domains are approved",
);
assert.equal(new Set(countryDomains).size, 5, "Country domains must be unique");

// Only the six newly approved .com sites are published. Retired .eu domains
// and markets without a new purchased hostname cannot block or join this release.
export const approvedDomains = [AGENCY_HOSTNAME, ...countryDomains];
assert.equal(
  agencyMarkets.find((market) => market.id === "united-kingdom")
    ?.directoryDomain,
  null,
  "The United Kingdom domain must remain unset",
);

export function configuredDomains(routes) {
  assert.ok(Array.isArray(routes), "Explicit routes array is required");
  const allowed = new Set(
    approvedDomains.flatMap((domain) => [domain, `www.${domain}`]),
  );
  const hosts = new Set();
  for (const route of routes) {
    assert.ok(
      route && typeof route === "object" && !Array.isArray(route),
      "Invalid route entry",
    );
    assert.deepEqual(
      Object.keys(route).sort(),
      ["custom_domain", "pattern"],
      "Only exact custom-domain routes are allowed",
    );
    assert.equal(
      route.custom_domain,
      true,
      "Country routes must use custom_domain: true",
    );
    assert.ok(allowed.has(route.pattern), "Unapproved country hostname");
    assert.ok(!hosts.has(route.pattern), "Duplicate country hostname");
    hosts.add(route.pattern);
  }
  for (const domain of approvedDomains) {
    assert.equal(
      hosts.has(domain),
      hosts.has(`www.${domain}`),
      "Each country needs both its apex and www hostname",
    );
  }
  return approvedDomains.filter((domain) => hosts.has(domain));
}

function requireAccount(accountId) {
  assert.match(
    accountId ?? "",
    /^[a-f0-9]{32}$/,
    "Explicit Cloudflare account is required",
  );
  return accountId;
}

export function assertAgencyDeployment(
  config,
  accountId,
  indexableMarkets = INDEXABLE_AGENCY_MARKETS,
) {
  requireAccount(accountId);
  assert.equal(config.name, workerName, "Unexpected Worker target");
  assert.equal(config.workers_dev, true, "workers.dev must remain enabled");
  assert.equal(config.route, undefined, "Unexpected singular route");
  assert.deepEqual(
    config.triggers?.crons,
    ["15 * * * *"],
    "The hourly application retention schedule is required",
  );
  assert.equal(
    config.vars?.ONLYAGENCIJA_DEPLOYMENT,
    "agency",
    "Agency isolation is required",
  );
  assert.equal(
    config.vars?.ONLYAGENCIJA_SUPABASE_URL,
    projectUrl,
    "Unexpected application project",
  );
  if (config.account_id !== undefined) {
    assert.equal(
      config.account_id,
      accountId,
      "Build selected a different account",
    );
  }
  const domains = configuredDomains(config.routes);
  assertIndexableMarkets(domains, indexableMarkets);
  return domains;
}

/** Indexing is an explicit release action after verified HTTPS launch. A
 * country cannot advertise crawl-ready metadata without both hostname routes. */
export function assertIndexableMarkets(
  domains,
  marketIds = INDEXABLE_AGENCY_MARKETS,
) {
  assert.ok(
    Array.isArray(marketIds),
    "Explicit indexing market list is required",
  );
  assert.equal(
    new Set(marketIds).size,
    marketIds.length,
    "Duplicate indexing market",
  );
  for (const id of marketIds) {
    const market = agencyMarkets.find((item) => item.id === id);
    assert.ok(
      market?.directoryDomain,
      "Indexing needs an approved country domain",
    );
    assert.ok(
      domains.includes(market.directoryDomain),
      "Indexing country is missing its configured apex/www routes",
    );
  }
}

function readArtifact() {
  return JSON.parse(readFileSync(artifactPath, "utf8"));
}

// Every request is a GET to this fixed origin. Redirects fail closed so the
// bearer token cannot follow an API redirect to another host.
async function apiList(path, query, token, fetcher) {
  const results = [];
  for (let page = 1; page <= 100; page += 1) {
    const url = new URL(`/client/v4${path}`, apiOrigin);
    for (const [key, value] of Object.entries(query))
      url.searchParams.set(key, value);
    url.searchParams.set("page", String(page));
    url.searchParams.set("per_page", "50");
    let response;
    let body;
    try {
      response = await fetcher(url, {
        method: "GET",
        headers: { authorization: `Bearer ${token}` },
        redirect: "error",
        signal: AbortSignal.timeout(20_000),
      });
      body = await response.json();
    } catch {
      throw new Error("Cloudflare read request failed or timed out");
    }
    if (!response.ok || body?.success !== true || !Array.isArray(body.result)) {
      throw new Error(
        `Cloudflare read request was rejected (HTTP ${response.status}); check read permissions`,
      );
    }
    results.push(...body.result);
    const totalPages = body.result_info?.total_pages ?? 1;
    if (page === 1 && totalPages === 0 && body.result.length === 0) return [];
    assert.ok(
      Number.isInteger(totalPages) && totalPages >= 1 && totalPages <= 100,
      "Unexpected Cloudflare pagination",
    );
    if (page >= totalPages) return results;
  }
  throw new Error("Cloudflare read pagination limit exceeded");
}

export async function preflightZones({
  domains = approvedDomains,
  accountId,
  token,
  fetcher = fetch,
}) {
  requireAccount(accountId);
  assert.ok(
    typeof token === "string" && token.trim(),
    "CLOUDFLARE_API_TOKEN is required for read-only zone verification",
  );
  assert.ok(
    domains.every((domain) => approvedDomains.includes(domain)),
    "Unapproved zone requested",
  );
  assert.equal(
    new Set(domains).size,
    domains.length,
    "Duplicate zone requested",
  );

  const results = await Promise.allSettled(
    domains.map(async (domain) => {
      const zones = await apiList(
        "/zones",
        { "account.id": accountId, name: domain },
        token,
        fetcher,
      );
      assert.equal(
        zones.length,
        1,
        "Expected one exact zone in the selected account",
      );
      const zone = zones[0];
      assert.equal(
        zone.name,
        domain,
        "Zone name does not match the requested country",
      );
      assert.equal(
        zone.account?.id,
        accountId,
        "Zone belongs to a different account",
      );
      assert.equal(zone.status, "active", "Zone is not active");
      assert.match(zone.id ?? "", /^[a-f0-9]{32}$/, "Invalid zone identifier");

      const hostResults = await Promise.all(
        [domain, `www.${domain}`].map(async (hostname) => {
          const [records, listedBindings] = await Promise.all([
            apiList(
              `/zones/${zone.id}/dns_records`,
              { name: hostname },
              token,
              fetcher,
            ),
            apiList(
              `/accounts/${accountId}/workers/domains`,
              { hostname },
              token,
              fetcher,
            ),
          ]);
          const bindings = listedBindings.filter(
            (binding) => binding.hostname === hostname,
          );
          assert.ok(
            bindings.length <= 1,
            "Multiple Worker bindings found for a country hostname",
          );
          const binding = bindings[0];
          if (binding) {
            assert.equal(
              binding.service,
              workerName,
              "Country hostname is attached to another Worker",
            );
            assert.equal(
              binding.zone_id,
              zone.id,
              "Worker binding belongs to another zone",
            );
            assert.ok(
              binding.environment === undefined ||
                binding.environment === "production",
              "Country hostname uses a nonproduction Worker environment",
            );
          }
          const conflicting = records.filter(
            (record) =>
              record.name === hostname &&
              ["A", "AAAA", "CNAME"].includes(record.type),
          );
          assert.ok(
            binding || conflicting.length === 0,
            "Apex or www has existing address records; review without deleting them",
          );
          return binding ? "already attached" : "clear";
        }),
      );
      return { domain, ready: true, apex: hostResults[0], www: hostResults[1] };
    }),
  );

  return results.map((result, index) =>
    result.status === "fulfilled"
      ? result.value
      : {
          domain: domains[index],
          ready: false,
          reason:
            result.reason?.message?.split("\n")[0] ??
            "Read-only verification failed",
        },
  );
}

export async function checkAgencyDeployment(
  args,
  indexableMarkets = INDEXABLE_AGENCY_MARKETS,
) {
  const [command, ...options] = args;
  assert.ok(
    command === "guard" || command === "zones",
    "Usage: node scripts/check-agency-deployment.mjs guard | zones [--configured]",
  );
  assert.ok(
    options.length === 0 ||
      (command === "zones" &&
        options.length === 1 &&
        options[0] === "--configured"),
    "Unexpected deployment-check option",
  );
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  if (command === "guard") {
    const domains = assertAgencyDeployment(
      readArtifact(),
      accountId,
      indexableMarkets,
    );
    console.log(
      `Dedicated Worker verified; ${domains.length} approved country zone(s) configured.`,
    );
    return;
  }
  const domains = options.includes("--configured")
    ? assertAgencyDeployment(readArtifact(), accountId, indexableMarkets)
    : approvedDomains;
  if (domains.length === 0) {
    console.log("No custom domains configured; no zone requests made.");
    return;
  }
  const reports = await preflightZones({
    domains,
    accountId,
    token: process.env.CLOUDFLARE_API_TOKEN,
  });
  for (const report of reports) {
    console.log(
      report.ready
        ? `READY ${report.domain}: active zone; apex ${report.apex}, www ${report.www}.`
        : `BLOCKED ${report.domain}: ${report.reason}`,
    );
  }
  if (reports.some((report) => !report.ready)) process.exitCode = 1;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    await checkAgencyDeployment(process.argv.slice(2));
  } catch (error) {
    // Print a short diagnosis, never API bodies, headers or credential values.
    console.error(
      error instanceof Error
        ? error.message.split("\n")[0]
        : "Deployment verification failed",
    );
    process.exitCode = 1;
  }
}
