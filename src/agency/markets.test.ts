import { describe, it, expect } from "vitest";
import { agencyMarkets, directoryMarkets, getMarket } from "./markets";
import { APPLICATION_MARKETS } from "./applications.schema";

describe("final launch markets", () => {
  const selected = [
    "argentina",
    "spain",
    "ukraine",
    "romania",
    "portugal",
    "poland",
    "greece",
    "united-kingdom",
  ];
  it("keeps localized sites separate from international application context", () => {
    expect(agencyMarkets.map((market) => market.id)).toEqual(selected);
    expect(directoryMarkets.map((market) => market.id)).toEqual(selected);
    expect([...APPLICATION_MARKETS]).toEqual([...selected, "global"]);
    expect(getMarket("global")).toBeUndefined();
  });
  it("does not silently fall back to another country for an unsupported market", () => {
    expect(getMarket("germany")).toBeUndefined();
    expect(getMarket("unknown")).toBeUndefined();
    expect(getMarket("greece")?.label).toBe("Greece");
  });
  it("has a unique stable identity and useful copy for every selected market", () => {
    expect(new Set(agencyMarkets.map((market) => market.id)).size).toBe(8);
    for (const market of agencyMarkets) {
      expect(market.intro).toContain(market.label);
      expect(market.locale).toMatch(/^[a-z]{2}-[A-Z]{2}$/);
    }
  });
  it("publishes only the five new country domains and leaves other markets internal", () => {
    const mappedMarkets = directoryMarkets.filter(
      (market) => market.directoryDomain !== null,
    );
    expect(
      Object.fromEntries(
        mappedMarkets.map((market) => [market.id, market.directoryDomain]),
      ),
    ).toEqual({
      argentina: "onlytopagencyargentina.com",
      ukraine: "onlytopagencyukraine.com",
      romania: "onlytopagencyromania.com",
      poland: "onlytopagencypolska.com",
      greece: "onlytopagencyellada.com",
    });
    expect(mappedMarkets).toHaveLength(5);
    expect(
      new Set(mappedMarkets.map((market) => market.directoryDomain)).size,
    ).toBe(5);
    expect(getMarket("united-kingdom")?.directoryDomain).toBeNull();
  });
});
