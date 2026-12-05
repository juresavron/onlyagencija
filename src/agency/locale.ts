import type { AgencyHost } from "./hosts";
import { getMarket } from "./markets";

/** Host identity wins over query parameters. English global/demo pages stay
 * independent; only an explicit market page or local application/legal context
 * selects a country catalog on the central Worker. */
export function agencyLocaleMarket(
  host: AgencyHost | undefined,
  pathname: string,
  search: string,
) {
  if (host?.kind === "country") return host.market;
  const marketPath = pathname.match(/^\/markets\/([^/]+)$/);
  if (marketPath) return getMarket(marketPath[1]);
  if (["/apply", "/privacy", "/terms"].includes(pathname))
    return getMarket(new URLSearchParams(search).get("market") ?? "");
  return undefined;
}
