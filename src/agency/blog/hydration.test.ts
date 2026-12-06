import { describe, expect, it, vi } from "vitest";
import { GUIDE_IDS } from "../editorial/types";
describe("article source-guide bridges before hydration", () => {
  it.each([
    [
      "https://onlytopagencyargentina.com/insights/weekly-content-plan",
      "argentina",
    ],
    [
      "https://onlytopagencyromania.com/insights/weekly-content-plan",
      "romania",
    ],
    ["https://onlytopagencypolska.com/insights/weekly-content-plan", "poland"],
    ["https://onlytopagencyellada.com/insights/weekly-content-plan", "greece"],
    [
      "https://onlytopagencyukraine.com/insights/weekly-content-plan",
      "ukraine",
    ],
    [
      "https://onlytopagency.com/markets/spain/insights/weekly-content-plan",
      "spain",
    ],
    [
      "https://onlytopagency.com/markets/portugal/insights/weekly-content-plan",
      "portugal",
    ],
    [
      "https://onlytopagency.com/insights/weekly-content-plan",
      "united-kingdom",
    ],
    [
      "https://onlytop-agency.worldfans.workers.dev/markets/ukraine/insights/weekly-content-plan",
      "ukraine",
    ],
    [
      "https://onlytop-agency.worldfans.workers.dev/insights/weekly-content-plan",
      "united-kingdom",
    ],
  ])(
    "preloads the correct guide pack before rendering %s",
    async (url, market) => {
      vi.resetModules();
      const { preloadAgencyEditorialForUrl, getAgencyEditorial } =
        await import("../editorial");
      expect(() => getAgencyEditorial(market)).toThrow("not loaded");
      await preloadAgencyEditorialForUrl(new URL(url));
      expect(getAgencyEditorial(market).marketId).toBe(market);
      expect(
        getAgencyEditorial(market)
          .guides.map((guide) => guide.id)
          .sort(),
      ).toEqual([...GUIDE_IDS].sort());
    },
  );
});
