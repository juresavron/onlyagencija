import { describe, expect, it, vi } from "vitest";
import { GUIDE_IDS } from "../editorial/types";
describe("article source-guide bridges before hydration", () => {
  it.each([
    ["https://onlytopspain.eu/insights/weekly-content-plan", "spain"],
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
