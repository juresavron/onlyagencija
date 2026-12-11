import { beforeAll, describe, expect, it, vi } from "vitest";
import { AGENCY_ORIGIN, resolveAgencyHost } from "../hosts";
import { agencyLocaleMarket } from "../locale";
import { serveAgencyRequest } from "../production.server";
import { buildAgencyHead } from "../seo";
import {
  getAgencyEditorial,
  loadAgencyEditorial,
  preloadAgencyEditorialForUrl,
} from "./index";
import { globalEditorialHref, resolveGlobalGuidePath } from "./global-paths";
import { GUIDE_IDS } from "./types";

describe("global guides preserve an unknown visitor market", () => {
  beforeAll(async () => {
    await loadAgencyEditorial("united-kingdom");
  });

  it("keeps every global guide and related service out of country URLs", () => {
    expect(globalEditorialHref("blog")).toBe("/guides");
    const expected = {
      "paid-subscribers": "how-to-get-paying-onlyfans-subscribers",
      "content-pricing": "how-to-price-onlyfans-content",
      "paid-vs-free": "paid-vs-free-onlyfans-account",
      "top-percentile": "onlyfans-top-0-01-percent",
      "legal-basics": "onlyfans-legal-basics",
      "choose-agency": "choose-agency",
      fees: "fees",
      contracts: "contracts",
      "account-ownership": "account-ownership",
      "starting-out": "starting-out",
    };
    for (const id of GUIDE_IDS) {
      const path = `/guides/${expected[id]}`;
      expect(globalEditorialHref("article", id)).toBe(path);
      expect(resolveGlobalGuidePath(path)).toEqual({ kind: "article", id });
    }
    expect(
      new Set(GUIDE_IDS.map((id) => globalEditorialHref("article", id))).size,
    ).toBe(10);
    for (const id of GUIDE_IDS.slice(0, 5))
      expect(resolveGlobalGuidePath(`/guides/${id}`)).toBeUndefined();
    expect(globalEditorialHref("service", "content")).toBe("/services/content");
    expect(globalEditorialHref("article", "unknown")).toBeUndefined();
    expect(resolveGlobalGuidePath("/guides/unknown")).toBeUndefined();
    expect(
      resolveGlobalGuidePath("/markets/united-kingdom/guides/fees"),
    ).toBeUndefined();
  });

  it.each(GUIDE_IDS)(
    "preloads %s English content without assigning UK or accepting an unrelated market query",
    async (id) => {
      const path = globalEditorialHref("article", id)!;
      const url = new URL(`${AGENCY_ORIGIN}${path}?market=spain`);
      await preloadAgencyEditorialForUrl(url);
      expect(
        agencyLocaleMarket(
          resolveAgencyHost(url.hostname),
          url.pathname,
          url.search,
        ),
      ).toBeUndefined();
      const head = buildAgencyHead({
        host: resolveAgencyHost(url.hostname),
        pathname: url.pathname,
      });
      expect(head.meta.find((meta) => "title" in meta)?.title).toBe(
        `${getAgencyEditorial("united-kingdom").guides.find((guide) => guide.id === id)!.title} | Onlytop Agency`,
      );
      expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
        `${AGENCY_ORIGIN}${path}`,
      );
      const alternates = head.links.filter((link) => link.rel === "alternate");
      expect(alternates).toContainEqual({
        rel: "alternate",
        hrefLang: "en",
        href: `${AGENCY_ORIGIN}${path}`,
      });
      expect(alternates).not.toContainEqual(
        expect.objectContaining({ hrefLang: "en-GB" }),
      );
      expect(
        head.meta.find((meta) => "name" in meta && meta.name === "robots")
          ?.content,
      ).toContain("index, follow");
      const entities = head.scripts.map((script) =>
        JSON.parse(script.children),
      );
      expect(entities.some((entity) => entity["@type"] === "Article")).toBe(
        true,
      );
      expect(entities.some((entity) => entity.areaServed)).toBe(false);
    },
  );

  it("does not expose neutral central routes on a country's own host", async () => {
    const render = vi.fn();
    const response = await serveAgencyRequest(
      new Request("https://onlytopagencyargentina.com/guides/fees"),
      render,
    );
    expect(response.status).toBe(404);
    expect(render).not.toHaveBeenCalled();
  });
});
