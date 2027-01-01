/** Add a market only after its domain, native content and SEO are verified.
 * Deployment checks require both approved apex/www routes for every entry. */
export const INDEXABLE_AGENCY_MARKETS: readonly string[] = [
  "argentina",
  "romania",
  "poland",
  "greece",
  "ukraine",
];

/** Keep the approved Romanian Worker, sitemap and native canonicals ready
 * for recovery. Link externally only after DNS, HTTPS and native checks pass. */
export const pausedDestinations: readonly string[] = ["romania"];
export const promotedMarkets = INDEXABLE_AGENCY_MARKETS.filter(
  (id) => !pausedDestinations.includes(id),
);
