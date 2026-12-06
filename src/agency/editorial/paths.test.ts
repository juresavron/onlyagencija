import { describe, expect, it } from "vitest";
import { GUIDE_IDS } from "./types";
import { agencyMarkets } from "../markets";
import { rewriteAgencyUrl } from "../hosts";
import { agencyLocaleMarket } from "../locale";
import {
  agencyEditorialHref,
  agencyEditorialRoutes,
  editorialPaths,
  resolveEditorialPath,
} from "./paths";

describe("native agency content URLs", () => {
  it.each(agencyMarkets)(
    "keeps every $locale page equivalent across its public and internal URL",
    (market) => {
      const routes = agencyEditorialRoutes(market.id);
      expect(routes).toHaveLength(16);
      const publicPaths = routes.map(
        (route) => agencyEditorialHref(market.id, route.kind, route.id)!,
      );
      expect(new Set(publicPaths).size).toBe(16);
      for (const route of routes) {
        const publicPath = agencyEditorialHref(
          market.id,
          route.kind,
          route.id,
        )!;
        const internal = agencyEditorialHref(
          market.id,
          route.kind,
          route.id,
          false,
        )!;
        expect(resolveEditorialPath(market.id, publicPath)).toEqual(route);
        expect(resolveEditorialPath(market.id, internal)).toEqual(route);
        expect(
          agencyLocaleMarket(undefined, internal, "?market=germany")?.locale,
        ).toBe(market.locale);
        if (market.directoryDomain) {
          const url = new URL(
            `https://${market.directoryDomain}${publicPath}?utm_source=test#content`,
          );
          const before = url.href;
          const rewritten = rewriteAgencyUrl(url, "input")!;
          expect(rewritten.pathname).toBe(internal);
          expect(rewriteAgencyUrl(rewritten, "output")?.href).toBe(before);
          expect(url.href).toBe(before);
        }
      }
    },
  );

  it("prioritises the new acquisition guides without removing existing topics", () => {
    expect(GUIDE_IDS).toEqual([
      "paid-subscribers",
      "content-pricing",
      "paid-vs-free",
      "top-percentile",
      "legal-basics",
      "choose-agency",
      "fees",
      "contracts",
      "account-ownership",
      "starting-out",
    ]);
  });

  it.each(agencyMarkets)(
    "preserves all five existing $locale guide URLs",
    (market) => {
      const existing = {
        argentina: [
          "elegir-agencia-onlyfans",
          "costos-agencia-onlyfans",
          "contrato-agencia-onlyfans",
          "control-cuenta-onlyfans",
          "empezar-onlyfans-sin-experiencia",
        ],
        spain: [
          "elegir-agencia-onlyfans",
          "precios-agencia-onlyfans",
          "contrato-agencia-onlyfans",
          "propiedad-cuenta-onlyfans",
          "empezar-onlyfans-sin-experiencia",
        ],
        ukraine: [
          "yak-obraty-ahentsiiu-onlyfans",
          "vartist-posluh-ahentsii-onlyfans",
          "dohovir-z-ahentsiieiu-onlyfans",
          "kontrol-akaunta-onlyfans",
          "onlyfans-bez-dosvidu",
        ],
        romania: [
          "cum-alegi-agentia-onlyfans",
          "costuri-agentie-onlyfans",
          "contract-agentie-onlyfans",
          "control-cont-onlyfans",
          "onlyfans-fara-experienta",
        ],
        portugal: [
          "escolher-agencia-onlyfans",
          "custos-agencia-onlyfans",
          "contrato-agencia-onlyfans",
          "controlo-conta-onlyfans",
          "comecar-onlyfans-sem-experiencia",
        ],
        poland: [
          "jak-wybrac-agencje-onlyfans",
          "oplaty-agencji-onlyfans",
          "umowa-z-agencja-onlyfans",
          "wlasnosc-konta-onlyfans",
          "onlyfans-bez-doswiadczenia",
        ],
        greece: [
          "epilogi-agency-onlyfans",
          "amoives-agency-onlyfans",
          "symvasi-agency-onlyfans",
          "elegchos-logariasmou-onlyfans",
          "onlyfans-choris-empeiria",
        ],
        "united-kingdom": [
          "choosing-onlyfans-agency",
          "onlyfans-agency-fees",
          "onlyfans-agency-contracts",
          "onlyfans-account-ownership",
          "starting-onlyfans-without-experience",
        ],
      };
      const ids = [
        "choose-agency",
        "fees",
        "contracts",
        "account-ownership",
        "starting-out",
      ];
      expect(
        ids.map((id) => agencyEditorialHref(market.id, "article", id)),
      ).toEqual(
        existing[market.id as keyof typeof existing].map(
          (slug) => `/${editorialPaths[market.id].blog}/${slug}`,
        ),
      );
    },
  );

  it("keeps native slugs distinct from English IDs and foreign-country pages", () => {
    expect(agencyEditorialHref("spain", "article", "fees")).toBe(
      "/guias/precios-agencia-onlyfans",
    );
    expect(agencyEditorialHref("argentina", "article", "fees")).toBe(
      "/guias/costos-agencia-onlyfans",
    );
    expect(
      resolveEditorialPath("spain", "/guias/costos-agencia-onlyfans"),
    ).toBeUndefined();
    expect(
      resolveEditorialPath("spain", "/markets/poland/guides/fees"),
    ).toBeUndefined();
    expect(resolveEditorialPath("spain", "/guias/fees")).toBeUndefined();
  });

  it("never turns an unknown slug, profile query or prototype key into a guide", () => {
    for (const path of [
      "/blog/best-girls",
      "/guias/unknown",
      "/services/unknown",
      "/guias/precios-agencia-onlyfans/more",
      "/guias/precios-agencia-onlyfans?market=spain",
      "/markets/spain/guides/__proto__",
    ])
      expect(resolveEditorialPath("spain", path)).toBeUndefined();
    for (const market of ["germany", "__proto__", "constructor", "toString"])
      expect(agencyEditorialHref(market, "blog")).toBeUndefined();
    expect(agencyEditorialHref("spain", "article", "unknown")).toBeUndefined();
    expect(agencyEditorialHref("spain", "service", "brand")).toBeUndefined();
  });

  it("uses ASCII native/transliterated slugs consistently without duplicate bases", () => {
    for (const paths of Object.values(editorialPaths)) {
      expect(paths.blog).not.toBe(paths.services);
      for (const slug of [
        paths.blog,
        paths.services,
        ...Object.values(paths.articleSlugs),
        ...Object.values(paths.serviceSlugs),
      ])
        expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });
});
