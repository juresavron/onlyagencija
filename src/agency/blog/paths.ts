import { agencyMarkets } from "../markets";
import { INDEXABLE_AGENCY_MARKETS } from "../seo-release";
import { blogMarketSchema, blogSlugSchema, type BlogMarket } from "./contracts";
const central = "https://onlytop-agency.worldfans.workers.dev";
export function blogHref(
  market: string,
  slug?: string,
  countryHost = false,
): string {
  if (
    !blogMarketSchema.safeParse(market).success ||
    (slug && !blogSlugSchema.safeParse(slug).success)
  )
    throw new Error("Unknown blog route.");
  return `${market === "global" || countryHost ? "" : `/markets/${market}`}/insights${slug ? `/${slug}` : ""}`;
}
export function blogCanonical(
  market: string,
  slug?: string,
  countryHost = market !== "global" &&
    INDEXABLE_AGENCY_MARKETS.includes(market),
) {
  const country = agencyMarkets.find((item) => item.id === market);
  const native =
    countryHost &&
    country?.directoryDomain &&
    INDEXABLE_AGENCY_MARKETS.includes(market);
  const origin = native ? `https://${country.directoryDomain}` : central;
  return origin + blogHref(market, slug, !!native);
}
export function resolveBlogPath(
  marketId: string,
  pathname: string,
): { market: BlogMarket; slug?: string } | undefined {
  const parsed = blogMarketSchema.safeParse(marketId);
  if (!parsed.success) return undefined;
  const market = parsed.data;
  for (const country of [false, true]) {
    const root = blogHref(market, undefined, country);
    if (pathname === root) return { market };
    if (pathname.startsWith(root + "/")) {
      const slug = pathname.slice(root!.length + 1);
      if (blogSlugSchema.safeParse(slug).success) return { market, slug };
    }
  }
  return undefined;
}
