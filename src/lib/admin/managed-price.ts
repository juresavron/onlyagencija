/**
 * Network-wide price for a managed creator.
 *
 * A managed creator is one `creators` row per country, and price is not a
 * per-country fact: OnlyFans bills in USD and charges the same figure whoever
 * is buying. So the twenty-five rows should carry twenty-five copies of ONE
 * number, and the admin edits that number once.
 *
 * These two helpers are the parts worth testing. The rest of the control is
 * PriceFields, which already owns the price/full/discount arithmetic.
 */

export type PricedRow = {
  price: number | string;
  price_full: number | string | null;
};

/** The network's current price, and whether the rows actually agree on it. */
export function priceSpread(rows: readonly PricedRow[]): {
  mixed: boolean;
  price: number;
  priceFull: number | null;
} {
  const first = rows[0];
  const price = Number(first?.price ?? 0);
  const priceFull =
    first?.price_full != null && first.price_full !== ""
      ? Number(first.price_full)
      : null;
  // Compare the PAIR, not the price alone: rows agreeing on 4.99 while one of
  // them still carries a stale 19.99 strike-through are not in agreement, and
  // that row is the one publishing a discount the others withdrew.
  const key = (r: PricedRow) =>
    `${Number(r.price)}|${r.price_full == null || r.price_full === "" ? "null" : Number(r.price_full)}`;
  const mixed = rows.length > 1 && new Set(rows.map(key)).size > 1;
  return { mixed, price, priceFull };
}

/**
 * The full price to STORE for a given pair, or null for "no discount".
 *
 * price_full must be strictly greater than price or it is not a discount: the
 * profile draws the strike-through only when price_full > price, and
 * data-gate.ts rejects price_full === price outright as "a discount the profile
 * cannot draw". Equal or lower values therefore collapse to null rather than
 * being stored as a promise nothing honours.
 */
export function normalizeDiscount(
  price: number,
  priceFull: number | null,
): number | null {
  if (priceFull == null) return null;
  if (!Number.isFinite(priceFull) || priceFull <= price) return null;
  return priceFull;
}

/** Whole-percent saving a stored pair represents; 0 when there is no discount. */
export function discountPct(price: number, priceFull: number | null): number {
  const full = normalizeDiscount(price, priceFull);
  return full ? Math.round((1 - price / full) * 100) : 0;
}
