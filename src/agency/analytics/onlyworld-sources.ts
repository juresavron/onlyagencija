/**
 * Exact public Onlyworld hostnames, reviewed against its 25-market registry.
 * Keep this small snapshot separate from the inherited tenant/content bundles.
 * Only the aggregate category is sent; referrer URLs never leave the browser.
 */
export const ONLYWORLD_REFERRAL_DOMAINS = [
  "greecefans.com",
  "bosnafans.com",
  "srbijafans.com",
  "hrvatskafans.com",
  "italiafans.com",
  "uk-fans.com",
  "irelandfans.com",
  "scotlandfans.com",
  "deutschland-fans.com",
  "osterreichfans.com",
  "schweizfans.com",
  "espanolafans.com",
  "mexico-fans.com",
  "france-fans.com",
  "polskafans.com",
  "nederlandfans.com",
  "ceskofans.com",
  "danmarkfans.com",
  "suomi-fans.com",
  "portugal-fans.com",
  "australia-fans.com",
  "newzealandfans.com",
  "norge-fans.com",
  "sverigefans.com",
  "belgique-fans.com",
] as const;

const domains = new Set<string>(ONLYWORLD_REFERRAL_DOMAINS);

export function isOnlyworldReferrerHost(hostname: string): boolean {
  return domains.has(hostname.toLowerCase().replace(/^www\./, ""));
}
