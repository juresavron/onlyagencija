import { describe, expect, it, vi } from "vitest";
import { AGENCY_ORIGIN, resolveAgencyHost } from "./hosts";
import { agencyMarkets, getMarket } from "./markets";
import * as catalogs from "./locales";
import {
  AGENCY_COUNTRY_PATHS,
  AGENCY_ORGANIZATION_ID,
  INDEXABLE_AGENCY_MARKETS,
  agencyCanonical,
  agencyFontLinks,
  agencyHreflangLinks,
  buildAgencyHead,
  countryAgencySchemas,
  countryAgencySitemap,
  isIndexableAgencyMarket,
} from "./seo";

const countries = agencyMarkets.filter((market) => market.directoryDomain);
const metaValue = (head: ReturnType<typeof buildAgencyHead>, key: string) =>
  head.meta.find((tag) => tag.name === key || tag.property === key)?.content;

describe("agency locale metadata and release registry", () => {
  it("releases only the six verified countries and the real homepage", () => {
    expect(INDEXABLE_AGENCY_MARKETS).toEqual([
      "argentina",
      "spain",
      "romania",
      "portugal",
      "poland",
      "greece",
    ]);
    expect(AGENCY_COUNTRY_PATHS).toEqual(["/"]);
    for (const market of agencyMarkets)
      expect(isIndexableAgencyMarket(market)).toBe(
        !["ukraine", "united-kingdom"].includes(market.id),
      );
  });

  it.each(countries)(
    "uses native $locale metadata and a query-free apex canonical for $label",
    (market) => {
      const host = resolveAgencyHost(`www.${market.directoryDomain}`);
      const locale = catalogs.getAgencyLocale(market.id);
      const head = buildAgencyHead({
        host,
        pathname: `/markets/${market.id}`,
        marketId: market.id === "spain" ? "greece" : "spain",
      });
      expect(head.meta.find((tag) => tag.title)?.title).toBe(locale.title);
      expect(metaValue(head, "description")).toBe(locale.description);
      expect(metaValue(head, "og:title")).toBe(locale.title);
      expect(metaValue(head, "og:description")).toBe(locale.description);
      expect(metaValue(head, "og:locale")).toBe(
        locale.locale.replace("-", "_"),
      );
      expect(metaValue(head, "og:url")).toBe(
        `https://${market.directoryDomain}/`,
      );
      expect(metaValue(head, "robots")).toMatch(
        isIndexableAgencyMarket(market)
          ? /^index, follow/
          : /^noindex, nofollow/,
      );
      expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
        `https://${market.directoryDomain}/`,
      );
      expect(head.links.filter((link) => link.rel === "alternate")).toEqual(
        agencyHreflangLinks(market),
      );
    },
  );

  it("does not let query/fragment or hostile path syntax replace the canonical origin", () => {
    const host = resolveAgencyHost("onlytopspain.eu");
    expect(
      agencyCanonical(
        host,
        "/?market=greece&email=private@example.invalid#review",
      ),
    ).toBe("https://onlytopspain.eu/");
    expect(
      agencyCanonical(
        resolveAgencyHost("localhost"),
        "/apply?market=spain#review",
      ),
    ).toBe(`${AGENCY_ORIGIN}/apply`);
    for (const path of [
      "//attacker.example/",
      "/\\attacker.example/",
      "/\n/attacker.example/",
      "https://attacker.example/",
    ]) {
      expect(agencyCanonical(undefined, path)).toBe(`${AGENCY_ORIGIN}/`);
    }
  });

  it("only makes active country homepage metadata indexable", () => {
    const active = ["spain"];
    const host = resolveAgencyHost("onlytopspain.eu");
    expect(
      metaValue(buildAgencyHead({ host, pathname: "/" }, active), "robots"),
    ).toMatch(/^index, follow/);
    expect(
      metaValue(
        buildAgencyHead({ host, pathname: "/apply" }, active),
        "robots",
      ),
    ).toBe("noindex, nofollow");
    expect(
      metaValue(
        buildAgencyHead(
          {
            host: resolveAgencyHost("localhost"),
            pathname: "/markets/spain",
            marketId: "spain",
          },
          active,
        ),
        "robots",
      ),
    ).toBe("noindex, nofollow");
    expect(
      metaValue(
        buildAgencyHead(
          { host: resolveAgencyHost("localhost"), pathname: "/demo" },
          active,
        ),
        "robots",
      ),
    ).toBe("noindex, nofollow");
  });

  it.each(agencyMarkets)(
    "selects native $locale metadata for central application/legal pages without indexing them",
    (market) => {
      const host = resolveAgencyHost("localhost");
      const locale = catalogs.getAgencyLocale(market.id);
      for (const pathname of ["/apply", "/privacy", "/terms"]) {
        const head = buildAgencyHead({ host, pathname, marketId: market.id }, [
          market.id,
        ]);
        expect(metaValue(head, "og:locale")).toBe(
          locale.locale.replace("-", "_"),
        );
        const label =
          pathname === "/apply"
            ? locale.nav.apply
            : pathname === "/privacy"
              ? locale.nav.privacy
              : locale.nav.terms;
        expect(head.meta.find((tag) => tag.title)?.title).toBe(
          `${label} | Onlytop Agency`,
        );
        expect(metaValue(head, "og:title")).toBe(`${label} | Onlytop Agency`);
        expect(metaValue(head, "robots")).toBe("noindex, nofollow");
        expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
          `${AGENCY_ORIGIN}${pathname}`,
        );
        expect(head.scripts).toEqual([]);
      }
    },
  );

  it("keeps global application and legal tab titles specific when no market is selected", () => {
    const host = resolveAgencyHost("localhost");
    for (const [pathname, label] of [
      ["/apply", "Apply"],
      ["/privacy", "Application privacy"],
      ["/terms", "Website and application terms"],
    ]) {
      const head = buildAgencyHead({ host, pathname });
      expect(head.meta.find((tag) => tag.title)?.title).toBe(
        `${label} | Onlytop Agency`,
      );
    }
  });

  it("preloads the glyph subsets required by Ukrainian, Greek, Polish and Romanian", () => {
    for (const subset of ["cyrillic", "cyrillic-ext"])
      expect(
        agencyFontLinks("uk-UA").some(
          (link) => link.href === `/fonts/Inter-var-${subset}.woff2`,
        ),
      ).toBe(true);
    expect(
      agencyFontLinks("el-GR").some(
        (link) => link.href === "/fonts/Inter-var-greek.woff2",
      ),
    ).toBe(true);
    for (const locale of ["pl-PL", "ro-RO"]) {
      expect(
        agencyFontLinks(locale).some(
          (link) => link.href === "/fonts/Inter-var-latin-ext.woff2",
        ),
      ).toBe(true);
      expect(
        agencyFontLinks(locale).some(
          (link) => link.href === "/fonts/SpaceGrotesk-var-latin-ext.woff2",
        ),
      ).toBe(true);
    }
  });
});

describe("real translated homepage equivalents", () => {
  const active = ["argentina", "spain", "united-kingdom", "unknown"];

  it("builds reciprocal, self-included alternates only for active real country domains", () => {
    const argentina = agencyHreflangLinks(getMarket("argentina")!, active);
    const spain = agencyHreflangLinks(getMarket("spain")!, active);
    expect(argentina).toEqual(spain);
    expect(spain).toEqual([
      {
        rel: "alternate",
        hrefLang: "es-AR",
        href: "https://onlytopargentina.eu/",
      },
      { rel: "alternate", hrefLang: "es-ES", href: "https://onlytopspain.eu/" },
    ]);
    expect(agencyHreflangLinks(getMarket("poland")!, active)).toEqual([]);
    expect(agencyHreflangLinks(getMarket("united-kingdom")!, active)).toEqual(
      [],
    );
  });

  it("retains a self alternate when only one real country is active", () => {
    expect(agencyHreflangLinks(getMarket("spain")!, ["spain"])).toEqual([
      { rel: "alternate", hrefLang: "es-ES", href: "https://onlytopspain.eu/" },
    ]);
  });

  it("never invents a UK destination, even if its ID is accidentally allowlisted", () => {
    const uk = getMarket("united-kingdom")!;
    expect(isIndexableAgencyMarket(uk, active)).toBe(false);
    expect(countryAgencySitemap(uk, active)).not.toContain("<loc>");
    expect(countryAgencySchemas(uk)).toEqual([]);
  });
});

describe("agency entity identity and safe structured data", () => {
  it.each(countries)(
    "uses one common operator and truthful local service area for $label",
    (market) => {
      const locale = catalogs.getAgencyLocale(market.id);
      const [organization, website, service] = countryAgencySchemas(market);
      expect(organization).toMatchObject({
        "@type": "Organization",
        "@id": AGENCY_ORGANIZATION_ID,
        name: "Onlytop Agency",
        url: `${AGENCY_ORIGIN}/`,
      });
      expect(website).toMatchObject({
        "@type": "WebSite",
        "@id": `https://${market.directoryDomain}/#website`,
        inLanguage: locale.locale,
        publisher: { "@id": AGENCY_ORGANIZATION_ID },
      });
      expect(service).toMatchObject({
        "@type": "Service",
        description: locale.hero.lead,
        provider: { "@id": AGENCY_ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: locale.countryName },
      });
      const prohibited = new Set([
        "address",
        "location",
        "department",
        "founder",
        "employee",
        "review",
        "aggregateRating",
        "offers",
        "sameAs",
      ]);
      for (const entity of [organization, website, service]) {
        expect(
          Object.keys(entity).filter((key) => prohibited.has(key)),
        ).toEqual([]);
      }
      expect(JSON.stringify([organization, website, service])).not.toMatch(
        /greecefans|Onlyworld|SearchAction|LocalBusiness|PostalAddress/,
      );
    },
  );

  it("uses the safe serializer for authored content that could close a script tag", () => {
    const locale = catalogs.getAgencyLocale("spain");
    const countryName = "España</script><script>alert(1)</script>&\u2028\u2029";
    const spy = vi
      .spyOn(catalogs, "getAgencyLocale")
      .mockReturnValue({ ...locale, countryName });
    try {
      const head = buildAgencyHead({
        host: resolveAgencyHost("onlytopspain.eu"),
        pathname: "/",
      });
      for (const script of head.scripts)
        expect(script.children).not.toMatch(/[<>&\u2028\u2029]/);
      const website = head.scripts
        .map((script) => JSON.parse(script.children))
        .find((entity) => entity["@type"] === "WebSite");
      expect(website.name).toBe(`Onlytop Agency — ${countryName}`);
    } finally {
      spy.mockRestore();
    }
  });
});
