import { describe, expect, it } from "vitest";
import { agencyMarkets } from "../markets";
import {
  getAgencyEditorial,
  loadAgencyEditorial,
  preloadAgencyEditorialForUrl,
} from "./index";
import { agencyEditorialHref } from "./paths";
import { GUIDE_IDS, EDITORIAL_SERVICE_IDS } from "./types";
import { getVisualHomepageCopy } from "../visual/copy";

describe("market-local editorial catalogs", () => {
  it.each(agencyMarkets)(
    "loads the complete $locale journey with valid related destinations",
    async (market) => {
      const [content, again] = await Promise.all([
        loadAgencyEditorial(market.id),
        loadAgencyEditorial(market.id),
      ]);
      expect(again).toBe(content);
      expect(getAgencyEditorial(market.id)).toBe(content);
      expect(content.marketId).toBe(market.id);
      expect(content.labels.byline).toBe("Onlytop Agency");
      expect(content.guides.map((guide) => guide.id).sort()).toEqual(
        [...GUIDE_IDS].sort(),
      );
      expect(content.servicePages.map((service) => service.id).sort()).toEqual(
        [...EDITORIAL_SERVICE_IDS].sort(),
      );
      for (const guide of content.guides) {
        expect(guide.sections.length).toBeGreaterThan(0);
        expect(guide.checklist.length).toBeGreaterThan(0);
        expect(guide.relatedServices.length).toBeGreaterThan(0);
        for (const id of guide.relatedServices)
          expect(agencyEditorialHref(market.id, "service", id)).toBeTruthy();
        for (const id of guide.relatedGuides) {
          expect(id).not.toBe(guide.id);
          expect(content.guides.some((peer) => peer.id === id)).toBe(true);
        }
        for (const source of guide.sources ?? []) {
          expect(source.label.trim()).not.toBe("");
          expect(new URL(source.url).protocol).toBe("https:");
        }
      }
      const featured = getVisualHomepageCopy(market.id).blog.guides;
      expect(featured.map((guide) => guide.id)).toEqual([
        "paid-subscribers",
        "content-pricing",
        "choose-agency",
      ]);
      for (const guide of featured)
        expect(content.guides.some((article) => article.id === guide.id)).toBe(
          true,
        );
      for (const service of content.servicePages) {
        expect(service.outputs.length).toBeGreaterThan(0);
        expect(service.creatorRole.length).toBeGreaterThan(0);
        expect(service.executionBoundary.trim()).not.toBe("");
        expect(service.relatedGuides.length).toBeGreaterThan(0);
        for (const id of service.relatedGuides)
          expect(content.guides.some((guide) => guide.id === id)).toBe(true);
      }
    },
  );

  it("never preloads a foreign host or guesses a market for an unknown URL", async () => {
    await expect(loadAgencyEditorial("germany")).rejects.toThrow(
      "Unknown agency editorial market",
    );
    await expect(loadAgencyEditorial("__proto__")).rejects.toThrow(
      "Unknown agency editorial market",
    );
    await expect(
      preloadAgencyEditorialForUrl(
        new URL("https://unrelated.test/markets/germany/guides"),
      ),
    ).resolves.toBeUndefined();
    await expect(
      preloadAgencyEditorialForUrl(
        new URL("https://onlytopspain.eu/guias/unknown"),
      ),
    ).resolves.toBeUndefined();
  });

  it("keeps concurrent country requests isolated in the shared server cache", async () => {
    await Promise.all(
      agencyMarkets.map((market) => loadAgencyEditorial(market.id)),
    );
    for (const market of agencyMarkets)
      expect(getAgencyEditorial(market.id).marketId).toBe(market.id);
  });
});
