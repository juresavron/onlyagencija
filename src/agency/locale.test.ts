import { describe, expect, it } from "vitest";
import { agencyLocaleMarket } from "./locale";
import { resolveAgencyHost } from "./hosts";
import { getAgencyLocale } from "./locales";
import { agencyMarkets } from "./markets";

describe("agency language context", () => {
  it("keeps host identity above a mismatched URL market", () => {
    expect(
      agencyLocaleMarket(
        resolveAgencyHost("onlytopagencyukraine.com"),
        "/apply",
        "?market=spain",
      )?.locale,
    ).toBe("uk-UA");
  });

  it("keeps the language when a country application opens on the central Worker", () => {
    const host = resolveAgencyHost("onlytop-agency.worldfans.workers.dev");
    for (const page of ["/apply", "/privacy", "/terms"])
      expect(agencyLocaleMarket(host, page, "?market=romania")?.locale).toBe(
        "ro-RO",
      );
  });

  it("gives an internal market page its own language without changing global/demo pages", () => {
    const host = resolveAgencyHost("localhost");
    expect(
      agencyLocaleMarket(host, "/markets/poland", "?market=greece")?.locale,
    ).toBe("pl-PL");
    for (const page of ["/", "/demo", "/demo/apply", "/services"])
      expect(agencyLocaleMarket(host, page, "?market=spain")).toBeUndefined();
  });

  it("never turns an unknown market into another country's language", () => {
    const host = resolveAgencyHost("localhost");
    expect(agencyLocaleMarket(host, "/markets/germany", "")).toBeUndefined();
    expect(
      agencyLocaleMarket(host, "/apply", "?market=unknown"),
    ).toBeUndefined();
    expect(() => getAgencyLocale("germany")).toThrow("Unknown agency locale");
  });

  it.each(agencyMarkets)(
    "uses the $locale catalog for $label without template identity",
    (market) => {
      const catalog = getAgencyLocale(market.id);
      expect(catalog.marketId).toBe(market.id);
      expect(catalog.locale).toBe(market.locale);
      expect(catalog.title).toContain("Onlytop Agency");
      expect(catalog.hero.title).toContain("OnlyFans");
      expect(JSON.stringify(catalog)).not.toMatch(
        /greecefans|Onlyworld|fans-network/i,
      );
    },
  );
});
