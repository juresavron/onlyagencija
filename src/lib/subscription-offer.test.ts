import { describe, expect, it } from "vitest";
import { TENANTS } from "@/tenants";
import { personSchema, subscriptionOffer } from "./seo";

/**
 * The profile Offer is the markup behind the "Product snippets" appearance.
 *
 * Search Console showed those snippets on eleven of the network's sites and
 * on none of the other fourteen, while no site emitted a single Offer node —
 * so every one of them was Google guessing a product out of the rendered
 * price block. These tests pin the three things that make the stated version
 * trustworthy instead of guessed: it matches the price the page prints, it
 * only claims a discount the page actually draws, and it says nothing at all
 * when there is no price to state.
 */

const t = TENANTS.hr;
const URL = "https://hrvatskafans.com/kreatorica/lara";

const specs = (o: ReturnType<typeof subscriptionOffer>) => o.priceSpecification;

describe("subscriptionOffer", () => {
  it("quotes the current price in USD per month", () => {
    const o = subscriptionOffer("Lara", URL, { price: 9.99 });
    expect(o["@type"]).toBe("Offer");
    expect(o.price).toBe("9.99");
    expect(o.priceCurrency).toBe("USD");
    expect(o.url).toBe(URL);
    expect(specs(o)).toHaveLength(1);
    expect(specs(o)[0]).toMatchObject({
      price: "9.99",
      priceCurrency: "USD",
      referenceQuantity: { value: 1, unitCode: "MON" },
    });
  });

  /**
   * The tenant's `currency` is the market's (EUR here), but OnlyFans bills
   * every subscription in USD and formatPrice renders USD — markup that
   * contradicted the visible price is exactly what loses a rich result.
   */
  it("stays USD even on a tenant whose market currency is not USD", () => {
    expect(t.currency).not.toBe("USD");
    expect(subscriptionOffer("Lara", URL, { price: 12 }).priceCurrency).toBe(
      "USD",
    );
  });

  it("prices a free trial or a zero-price row at 0, as the page prints it", () => {
    for (const offer of [
      { price: 9.99, free: true },
      { price: 0 },
      { price: -1 },
    ]) {
      const o = subscriptionOffer("Lara", URL, {
        ...offer,
        free: offer.free ?? offer.price <= 0,
      });
      expect(o.price).toBe("0.00");
      expect(specs(o)).toHaveLength(1);
    }
  });

  it("states a discount as sale + list price, never a bare 'sale'", () => {
    const o = subscriptionOffer("Lara", URL, { price: 9.99, priceFull: 14.99 });
    expect(specs(o)).toHaveLength(2);
    expect(specs(o)[0]).toMatchObject({
      price: "9.99",
      priceType: "https://schema.org/SalePrice",
    });
    expect(specs(o)[1]).toMatchObject({
      price: "14.99",
      priceType: "https://schema.org/ListPrice",
    });
  });

  /**
   * price_full is nullable and the card only strikes through when it exceeds
   * price — an equal or lower value asserts a discount the profile refuses to
   * draw, which the data gate already rejects at the row level.
   */
  it("claims no discount when priceFull does not beat price", () => {
    for (const priceFull of [null, undefined, 9.99, 4.99]) {
      const o = subscriptionOffer("Lara", URL, { price: 9.99, priceFull });
      expect(specs(o)).toHaveLength(1);
      expect(specs(o)[0]).not.toHaveProperty("priceType");
    }
  });

  it("offers a Service — recurring access, not a retail product", () => {
    const o = subscriptionOffer("Lara", URL, { price: 9.99 });
    expect(o.itemOffered).toMatchObject({
      "@type": "Service",
      name: "Lara — OnlyFans subscription",
    });
  });
});

describe("personSchema makesOffer", () => {
  it("attaches the offer to the Person when one is passed", () => {
    const p = personSchema(t, {
      name: "Lara",
      url: URL,
      offer: { price: 9.99, priceFull: 14.99 },
    }) as { makesOffer?: { price: string } };
    expect(p.makesOffer).toMatchObject({ "@type": "Offer", price: "9.99" });
  });

  /** No price on the row → no Offer node. An Offer is a claim about a sale. */
  it("emits no makesOffer key when there is no offer", () => {
    const p = personSchema(t, { name: "Lara", url: URL });
    expect(p).not.toHaveProperty("makesOffer");
  });
});
