import { agencyMarkets, getMarket } from "../markets";
import { services } from "../content";

/** Carry only supported page context, never arbitrary tracking or personal data. */
export function demoContextHref(
  path: "/demo" | "/demo/apply",
  search: string,
  service?: string,
) {
  const incoming = new URLSearchParams(search);
  const query = new URLSearchParams();
  const market = getMarket(incoming.get("market") ?? "");
  if (market) query.set("market", market.id);
  const selected = service ?? incoming.get("service");
  if (services.some((item) => item.id === selected))
    query.set("service", selected!);
  return query.size ? `${path}?${query}` : path;
}

/** Page/host context is optional; the global page never guesses an applicant's country. */
export function inferDemoMarket(
  search: string,
  hostname: string,
  referrer = "",
) {
  const explicit = getMarket(new URLSearchParams(search).get("market") ?? "");
  if (explicit) return explicit;
  const fromHost = agencyMarkets.find(
    (market) => market.directoryDomain === hostname.replace(/^www\./, ""),
  );
  if (fromHost) return fromHost;
  try {
    const source = new URL(referrer);
    const sourceHost = source.hostname.replace(/^www\./, "");
    const knownHost = agencyMarkets.find(
      (market) => market.directoryDomain === sourceHost,
    );
    if (knownHost) return knownHost;
    if (source.hostname !== hostname) return undefined;
    const match = source.pathname.match(
      /^\/(?:markets|directory)\/([^/]+)\/?$/,
    );
    return match
      ? getMarket(match[1])
      : getMarket(source.searchParams.get("market") ?? "");
  } catch {
    return undefined;
  }
}
