import { agencyMarkets, getMarket } from "../markets";
import { services } from "../content";

export type DemoContext = {
  market?: string;
  service?: string;
};

function validService(value: string | null | undefined) {
  return services.find((service) => service.id === value)?.id;
}

function contextFromSearch(search: string): DemoContext {
  const query = new URLSearchParams(search);
  const market = getMarket(query.get("market") ?? "")?.id;
  const service = validService(query.get("service"));
  return {
    ...(market ? { market } : {}),
    ...(service ? { service } : {}),
  };
}

function normalizeHostname(hostname: string) {
  return hostname
    .trim()
    .toLowerCase()
    .replace(/^www\./, "")
    .replace(/\.$/, "");
}

function marketForHost(hostname: string) {
  const normalized = normalizeHostname(hostname);
  return agencyMarkets.find(
    (market) => market.directoryDomain && market.directoryDomain === normalized,
  );
}

/** Carry only supported page context, never arbitrary tracking or personal data. */
export function demoContextHref(
  path: "/demo" | "/demo/apply",
  searchOrContext: string | DemoContext,
  serviceOverride?: string,
) {
  const incoming =
    typeof searchOrContext === "string"
      ? contextFromSearch(searchOrContext)
      : searchOrContext;
  const query = new URLSearchParams();
  const market = getMarket(incoming.market ?? "");
  if (market) query.set("market", market.id);
  const service = validService(serviceOverride ?? incoming.service);
  if (service) query.set("service", service);
  return query.size ? `${path}?${query}` : path;
}

/** Infer only from an explicit country, a known country host or a trusted page.
 * A direct global visit remains unclassified; form values never enter context. */
export function inferDemoContext(
  search: string,
  hostname: string,
  referrer = "",
): DemoContext {
  const explicit = contextFromSearch(search);
  const currentHostMarket = marketForHost(hostname)?.id;
  let sourceContext: DemoContext = {};
  try {
    const source = new URL(referrer);
    if (source.protocol === "https:" || source.protocol === "http:") {
      const sourceHostMarket = marketForHost(source.hostname)?.id;
      const sameHost =
        normalizeHostname(source.hostname) === normalizeHostname(hostname);
      if (sourceHostMarket || sameHost) {
        sourceContext = contextFromSearch(source.search);
        const sourceCountry = source.pathname.match(
          /^\/(?:markets|directory)\/([^/]+)\/?$/,
        );
        const pageMarket = sourceCountry
          ? getMarket(sourceCountry[1])?.id
          : undefined;
        // A known domain or country page is stronger evidence than a source query.
        const market = sourceHostMarket ?? pageMarket ?? sourceContext.market;
        sourceContext = { ...sourceContext, ...(market ? { market } : {}) };
      }
    }
  } catch {
    // Missing/malformed referrers are ordinary direct visits.
  }
  const market = explicit.market ?? currentHostMarket ?? sourceContext.market;
  const service = explicit.service ?? sourceContext.service;
  return {
    ...(market ? { market } : {}),
    ...(service ? { service } : {}),
  };
}

/** Kept for existing callers; new navigation should carry the complete context. */
export function inferDemoMarket(
  search: string,
  hostname: string,
  referrer = "",
) {
  return getMarket(inferDemoContext(search, hostname, referrer).market ?? "");
}

/** A caller may customize the return context, never the destination or URL data. */
export function demoBackHref(context: DemoContext, requestedHref?: string) {
  if (requestedHref) {
    try {
      const requested = new URL(requestedHref, "https://demo.invalid");
      if (
        requested.origin === "https://demo.invalid" &&
        requested.pathname === "/demo"
      )
        return demoContextHref("/demo", {
          ...context,
          ...contextFromSearch(requested.search),
        });
    } catch {
      // Invalid/custom external destinations fall back to the current context.
    }
  }
  return demoContextHref("/demo", context);
}
