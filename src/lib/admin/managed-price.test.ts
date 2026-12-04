import { describe, it, expect } from "vitest";
import {
  priceSpread,
  normalizeDiscount,
  discountPct,
  type PricedRow,
} from "./managed-price";

const row = (price: number, full: number | null = null): PricedRow => ({
  price,
  price_full: full,
});

describe("priceSpread", () => {
  it("reports the shared price when every country agrees", () => {
    const s = priceSpread([row(3.3, 11), row(3.3, 11), row(3.3, 11)]);
    expect(s).toEqual({ mixed: false, price: 3.3, priceFull: 11 });
  });

  it("flags a country whose price drifted", () => {
    expect(priceSpread([row(3.3, 11), row(4.99, 11)]).mixed).toBe(true);
  });

  it("flags a stale strike-through even when the price matches", () => {
    // The case that motivates comparing the pair rather than the price: every
    // country charges 4.99, but one still advertises "was 19.99". That row is
    // publishing a discount the others withdrew, and an operator who sees only
    // "4.99 everywhere" would never know to look.
    expect(priceSpread([row(4.99), row(4.99, 19.99)]).mixed).toBe(true);
  });

  it("is never mixed for a single country", () => {
    expect(priceSpread([row(9.99, 20)]).mixed).toBe(false);
  });

  it("reads numeric strings, which is how postgres numerics arrive", () => {
    // supabase-js hands `numeric` back as a string; comparing raw would make
    // "3.30" and 3.3 look like a disagreement on every load.
    const s = priceSpread([
      { price: "3.30", price_full: "11.00" },
      { price: 3.3, price_full: 11 },
    ]);
    expect(s.mixed).toBe(false);
    expect(s.price).toBe(3.3);
  });

  it("survives an empty roster", () => {
    expect(priceSpread([])).toEqual({
      mixed: false,
      price: 0,
      priceFull: null,
    });
  });
});

describe("normalizeDiscount", () => {
  it("keeps a real discount", () => {
    expect(normalizeDiscount(3.3, 11)).toBe(11);
  });

  it("drops a full price equal to the price", () => {
    // data-gate.ts rejects price_full === price as "a discount the profile
    // cannot draw"; three such rows once reached production.
    expect(normalizeDiscount(11, 11)).toBeNull();
  });

  it("drops a full price below the price", () => {
    expect(normalizeDiscount(11, 4)).toBeNull();
  });

  it("passes null through", () => {
    expect(normalizeDiscount(9.99, null)).toBeNull();
  });

  it("rejects a non-finite full price", () => {
    expect(normalizeDiscount(5, Number.NaN)).toBeNull();
  });
});

describe("discountPct", () => {
  it("rounds to whole percent", () => {
    expect(discountPct(3.3, 11)).toBe(70);
    expect(discountPct(4.99, 19.99)).toBe(75);
  });

  it("is 0 for anything normalizeDiscount rejects", () => {
    expect(discountPct(11, 11)).toBe(0);
    expect(discountPct(9.99, null)).toBe(0);
  });
});
