import { agencyMarkets, getMarket, type Market } from "./markets";
import { creatorStages, selectedSupport } from "./support-plan";
import { agencyEditorialHref, resolveEditorialPath } from "./editorial/paths";
import { blogHref, resolveBlogPath } from "./blog/paths";

import { AGENCY_HOSTNAME, AGENCY_ORIGIN } from "./domains";
export { AGENCY_ORIGIN } from "./domains";

export type AgencyHost =
  | { kind: "agency"; canonicalHostname: string }
  | { kind: "country"; canonicalHostname: string; market: Market };

function normalizedHostname(hostname: string) {
  return hostname.trim().toLowerCase().replace(/\.$/, "");
}

/** This registry is separate from Onlyworld's tenants. An unset UK domain is
 * never invented, and unknown/legacy domains cannot become agency hosts. */
export function resolveAgencyHost(hostname: string): AgencyHost | undefined {
  const host = normalizedHostname(hostname);
  const bare = host.replace(/^www\./, "");
  const market = agencyMarkets.find((item) => item.directoryDomain === bare);
  if (market?.directoryDomain)
    return {
      kind: "country",
      canonicalHostname: market.directoryDomain,
      market,
    };
  if (bare === AGENCY_HOSTNAME)
    return { kind: "agency", canonicalHostname: AGENCY_HOSTNAME };
  if (
    /^onlytop-agency\.[a-z0-9-]+\.workers\.dev$/.test(host) ||
    host === "localhost" ||
    host === "127.0.0.1"
  )
    return { kind: "agency", canonicalHostname: host };
  return undefined;
}

/** Router input and output share the same country-root mapping in SSR and
 * the browser. The public homepage is '/', backed by the agency market page. */
export function rewriteAgencyUrl(
  url: URL,
  direction: "input" | "output",
): URL | undefined {
  const host = resolveAgencyHost(url.hostname);
  if (host?.kind !== "country") return undefined;
  const blog = resolveBlogPath(host.market.id, url.pathname);
  if (blog) {
    const target = blogHref(host.market.id, blog.slug, direction === "output");
    if (target && target !== url.pathname) {
      const rewritten = new URL(url.href);
      rewritten.pathname = target;
      return rewritten;
    }
    return undefined;
  }
  const editorial = resolveEditorialPath(host.market.id, url.pathname);
  if (editorial) {
    const target = agencyEditorialHref(
      host.market.id,
      editorial.kind,
      editorial.id,
      direction === "output",
    );
    if (target && target !== url.pathname) {
      const rewritten = new URL(url.href);
      rewritten.pathname = target;
      return rewritten;
    }
    return undefined;
  }
  const marketPath = `/markets/${host.market.id}`;
  const target =
    direction === "input"
      ? url.pathname === "/"
        ? marketPath
        : undefined
      : url.pathname === marketPath
        ? "/"
        : undefined;
  if (!target) return undefined;
  const rewritten = new URL(url.href);
  rewritten.pathname = target;
  return rewritten;
}

/** Only navigation context crosses to the central site, never applicant data
 * or arbitrary return URLs. A country host supplies its own market. */
export function countryAgencyRedirect(
  url: URL,
  market: Market,
): URL | undefined {
  const path = url.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const marketMatch = path.match(/^\/markets\/([^/]+)$/);
  const targetMarket = marketMatch ? getMarket(marketMatch[1]) : undefined;
  const serviceMatch = path.match(/^\/services\/([^/]+)$/);
  if (
    ![
      "/services",
      "/approach",
      "/apply",
      "/demo",
      "/demo/apply",
      "/markets",
      "/privacy",
      "/terms",
      "/application/withdraw",
    ].includes(path) &&
    !targetMarket &&
    !(serviceMatch && selectedSupport([serviceMatch[1]]).length)
  )
    return undefined;
  const target = new URL(path, AGENCY_ORIGIN);
  target.searchParams.set("market", (targetMarket ?? market).id);
  const service = selectedSupport([url.searchParams.get("service") ?? ""])[0];
  if (service) target.searchParams.set("service", service.id);
  const services = selectedSupport(
    (url.searchParams.get("services") ?? "").split(","),
  );
  if (services.length)
    target.searchParams.set(
      "services",
      services.map((item) => item.id).join(","),
    );
  const stage = url.searchParams.get("stage");
  if (creatorStages.some((item) => item.id === stage))
    target.searchParams.set("stage", stage!);
  if (url.searchParams.get("intent") === "directory")
    target.searchParams.set("intent", "directory");
  if (path === "/privacy" && url.searchParams.get("view") === "tab")
    target.searchParams.set("view", "tab");
  target.hash = url.hash;
  return target;
}
