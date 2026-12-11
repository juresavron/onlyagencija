import { beforeAll, describe, expect, it, vi } from "vitest";
import { getVisualHomepageCopy } from "./visual/copy";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { AGENCY_ORIGIN, resolveAgencyHost } from "./hosts";
import { agencyMarkets, getMarket } from "./markets";
import * as catalogs from "./locales";
import {
  agencyCountryPaths,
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
import * as editorialCatalogs from "./editorial";
import { globalEditorialHref } from "./editorial/global-paths";
import {
  agencyEditorialHref,
  agencyEditorialRoutes,
  resolveEditorialPath,
} from "./editorial/paths";

const countries = agencyMarkets.filter((market) => market.directoryDomain);
const metaValue = (head: ReturnType<typeof buildAgencyHead>, key: string) =>
  head.meta.find((tag) => tag.name === key || tag.property === key)?.content;

describe("agency locale metadata and release registry", () => {
  it("advertises only the purchased country domains and keeps the remaining market content staged", () => {
    expect(new Set(INDEXABLE_AGENCY_MARKETS).size).toBe(
      INDEXABLE_AGENCY_MARKETS.length,
    );
    expect(INDEXABLE_AGENCY_MARKETS).toEqual(
      expect.arrayContaining(["argentina", "romania", "poland", "greece"]),
    );
    for (const id of INDEXABLE_AGENCY_MARKETS) {
      expect(["argentina", "ukraine", "romania", "poland", "greece"]).toContain(
        id,
      );
      expect(getMarket(id)?.directoryDomain).toMatch(
        /^onlytopagency[a-z]+\.com$/,
      );
    }
    for (const id of ["spain", "portugal", "united-kingdom"]) {
      expect(getMarket(id)?.directoryDomain).toBeNull();
      expect(isIndexableAgencyMarket(getMarket(id))).toBe(false);
    }
    for (const market of agencyMarkets) {
      const paths = agencyCountryPaths(market.id);
      expect(paths).toHaveLength(18);
      expect(new Set(paths).size).toBe(18);
      expect(paths[0]).toBe("/");
      for (const path of paths.slice(1)) {
        if (path === "/insights") continue;
        expect(resolveEditorialPath(market.id, path)).toBeDefined();
      }
      expect(paths).toContain("/insights");
    }
    expect(agencyCountryPaths("unknown")).toEqual([]);
  });

  it.each(countries)(
    "uses native $locale metadata and a query-free apex canonical for $label",
    (market) => {
      const host = resolveAgencyHost(`www.${market.directoryDomain}`);
      const locale = catalogs.getAgencyLocale(market.id);
      const head = buildAgencyHead({
        host,
        pathname: `/markets/${market.id}`,
        marketId: market.id === "argentina" ? "greece" : "argentina",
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
    const host = resolveAgencyHost("onlytopagencyargentina.com");
    expect(
      agencyCanonical(
        host,
        "/?market=greece&email=private@example.invalid#review",
      ),
    ).toBe("https://onlytopagencyargentina.com/");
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
    const active = ["argentina"];
    const host = resolveAgencyHost("onlytopagencyargentina.com");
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
            pathname: "/markets/argentina",
            marketId: "argentina",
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
            ? PUBLIC_APPLICATIONS_OPEN
              ? locale.nav.apply
              : getVisualHomepageCopy(market.id).applicationStatusLabel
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
      ["/apply", PUBLIC_APPLICATIONS_OPEN ? "Apply" : "Application status"],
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

describe("native guide and service SEO", () => {
  beforeAll(async () => {
    await Promise.all(
      agencyMarkets.map((market) =>
        editorialCatalogs.loadAgencyEditorial(market.id),
      ),
    );
  });

  it.each(countries)(
    "gives every $label editorial page its own native canonical and metadata",
    (market) => {
      const host = resolveAgencyHost(market.directoryDomain!);
      const catalog = editorialCatalogs.getAgencyEditorial(market.id);
      for (const page of agencyEditorialRoutes(market.id)) {
        const nativePath = agencyEditorialHref(market.id, page.kind, page.id)!;
        const internalPath = agencyEditorialHref(
          market.id,
          page.kind,
          page.id,
          false,
        )!;
        const content =
          page.kind === "blog"
            ? catalog.blog
            : page.kind === "services"
              ? catalog.services
              : page.kind === "article"
                ? catalog.guides.find((guide) => guide.id === page.id)!
                : catalog.servicePages.find(
                    (service) => service.id === page.id,
                  )!;
        const canonical = `https://${market.directoryDomain}${nativePath}`;
        expect(
          agencyCanonical(
            host,
            `${internalPath}?market=spain&private=value#review`,
          ),
        ).toBe(canonical);
        expect(agencyCanonical(host, nativePath)).toBe(canonical);
        expect(canonical).not.toBe(`https://${market.directoryDomain}/`);
        const head = buildAgencyHead({ host, pathname: internalPath });
        expect(head.meta.find((tag) => tag.title)?.title).toBe(
          `${content.title} | Onlytop Agency`,
        );
        expect(metaValue(head, "description")).toBe(content.description);
        expect(metaValue(head, "og:url")).toBe(canonical);
        expect(metaValue(head, "og:type")).toBe(
          page.kind === "article" ? "article" : "website",
        );
        expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
          canonical,
        );
        expect(metaValue(head, "robots")).toMatch(
          isIndexableAgencyMarket(market)
            ? /^index, follow/
            : /^noindex, nofollow/,
        );
      }
    },
  );

  it.each(agencyMarkets)(
    "keeps $locale editorial previews on the central Worker private and self-canonical",
    (market) => {
      const catalog = editorialCatalogs.getAgencyEditorial(market.id);
      for (const guide of catalog.guides) {
        const pathname = agencyEditorialHref(
          market.id,
          "article",
          guide.id,
          false,
        )!;
        const head = buildAgencyHead({
          host: resolveAgencyHost("localhost"),
          pathname,
          marketId: market.id,
        });
        expect(head.meta.find((tag) => tag.title)?.title).toBe(
          `${guide.title} | Onlytop Agency`,
        );
        expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
          `${AGENCY_ORIGIN}${pathname}`,
        );
        expect(head.links.filter((link) => link.rel === "alternate")).toEqual(
          [],
        );
        expect(metaValue(head, "robots")).toBe("noindex, nofollow");
        expect(head.scripts).toEqual([]);
      }
    },
  );

  it("does not assign a home canonical or language alternates to unknown, private or foreign country paths", () => {
    const host = resolveAgencyHost("onlytopagencyargentina.com");
    for (const pathname of [
      "/guias/not-a-guide",
      "/servicios/not-a-service",
      "/markets/poland/guides/fees",
      "/apply",
      "/privacy",
      "/terms",
      "/does-not-exist",
    ]) {
      expect(agencyCanonical(host, pathname)).toBeUndefined();
      const head = buildAgencyHead({ host, pathname });
      expect(
        head.links.filter((link) =>
          ["canonical", "alternate"].includes(link.rel),
        ),
      ).toEqual([]);
      expect(metaValue(head, "og:url")).toBeUndefined();
      expect(metaValue(head, "robots")).toBe("noindex, nofollow");
      expect(head.scripts).toEqual([]);
    }
  });

  it("links reciprocal guide and service equivalents across the released local and English domains", () => {
    const source = getMarket("argentina")!;
    for (const page of agencyEditorialRoutes("argentina")) {
      const path = agencyEditorialHref("argentina", page.kind, page.id)!;
      const alternates = agencyHreflangLinks(
        source,
        INDEXABLE_AGENCY_MARKETS,
        path,
      );
      expect(alternates).toHaveLength(INDEXABLE_AGENCY_MARKETS.length + 1);
      expect(
        alternates.some(
          (link) => link.href === `https://onlytopagencyargentina.com${path}`,
        ),
      ).toBe(true);
      const englishPath = globalEditorialHref(page.kind, page.id)!;
      expect(alternates.find((link) => link.hrefLang === "en")?.href).toBe(
        `${AGENCY_ORIGIN}${englishPath}`,
      );
      const englishHead = buildAgencyHead({
        host: resolveAgencyHost("onlytopagency.com"),
        pathname: englishPath,
      });
      expect(
        englishHead.links.filter((link) => link.rel === "alternate"),
      ).toEqual(alternates);
      for (const link of alternates.filter((item) => item.hrefLang !== "en")) {
        const url = new URL(link.href);
        const peer = countries.find(
          (market) => market.directoryDomain === url.hostname,
        )!;
        expect(peer).toBeDefined();
        expect(peer.id).not.toMatch(/spain|portugal|united-kingdom/);
        expect(resolveEditorialPath(peer.id, url.pathname)).toEqual(page);
        expect(
          agencyHreflangLinks(peer, INDEXABLE_AGENCY_MARKETS, url.pathname),
        ).toEqual(alternates);
      }
    }
    const fees = agencyHreflangLinks(
      source,
      INDEXABLE_AGENCY_MARKETS,
      "/guias/costos-agencia-onlyfans",
    );
    expect(fees.find((link) => link.hrefLang === "es-AR")?.href).toBe(
      "https://onlytopagencyargentina.com/guias/costos-agencia-onlyfans",
    );
    expect(fees.every((link) => new URL(link.href).pathname !== "/")).toBe(
      true,
    );
    expect(
      agencyHreflangLinks(source, INDEXABLE_AGENCY_MARKETS, "/guias/unknown"),
    ).toEqual([]);
  });

  it.each(countries)(
    "lists seventeen indexable source URLs for active $label without an empty blog collection",
    (market) => {
      const xml = countryAgencySitemap(market);
      const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
        (match) => match[1],
      );
      expect(locations).toEqual(
        isIndexableAgencyMarket(market)
          ? agencyCountryPaths(market.id)
              .filter((path) => path !== "/insights")
              .map((path) => `https://${market.directoryDomain}${path}`)
          : [],
      );
      expect(xml).not.toMatch(
        /lastmod|\/apply|\/privacy|\/terms|\/directory|workers\.dev|greecefans/,
      );
      for (const location of locations) {
        expect(new URL(location).search).toBe("");
        expect(new URL(location).hash).toBe("");
      }
    },
  );

  it("advertises a country blog collection only with a valid published article in that market", () => {
    const market = getMarket("ukraine")!;
    const post = {
      market: "ukraine" as const,
      slug: "content-calendar",
      title: "A practical content calendar",
      description: "An original published planning example for creators.",
      excerpt: "An original published planning example for creators.",
      translationKey: null,
      publishedAt: "2026-12-01T10:00:00.000Z",
      updatedAt: "2026-12-02T10:00:00.000Z",
    };
    const empty = countryAgencySitemap(market);
    expect(empty.match(/<loc>/g)).toHaveLength(17);
    expect(empty).not.toContain("/insights");
    const published = countryAgencySitemap(market, INDEXABLE_AGENCY_MARKETS, [
      post,
    ]);
    expect(published.match(/<loc>/g)).toHaveLength(19);
    expect(published).toContain(
      `<loc>https://${market.directoryDomain}/insights</loc>`,
    );
    expect(published).toContain(
      `<loc>https://${market.directoryDomain}/insights/${post.slug}</loc>`,
    );
    expect(
      countryAgencySitemap(market, INDEXABLE_AGENCY_MARKETS, [
        { ...post, market: "poland" as const },
      ]),
    ).not.toContain("/insights");
    expect(
      countryAgencySitemap(market, INDEXABLE_AGENCY_MARKETS, [
        { ...post, updatedAt: "invalid" },
      ]),
    ).not.toContain("/insights");
    // Routing remains available even when search discovery omits the empty index.
    expect(agencyCountryPaths(market.id)).toContain("/insights");
  });

  it("models article authorship and breadcrumbs without inventing people, dates, offices or ratings", () => {
    const market = getMarket("argentina")!;
    const catalog = editorialCatalogs.getAgencyEditorial("argentina");
    const path = agencyEditorialHref("argentina", "article", "fees")!;
    const schemas = countryAgencySchemas(market, path);
    const article = schemas.find((entity) => entity["@type"] === "Article")!;
    const website = schemas.find((entity) => entity["@type"] === "WebSite")!;
    const organization = schemas.find(
      (entity) => entity["@type"] === "Organization",
    )!;
    expect(article).toMatchObject({
      url: `https://onlytopagencyargentina.com${path}`,
      headline: catalog.guides.find((guide) => guide.id === "fees")!.title,
      author: { "@id": AGENCY_ORGANIZATION_ID },
      publisher: { "@id": AGENCY_ORGANIZATION_ID },
      isPartOf: { "@id": website["@id"] },
    });
    expect(organization["@id"]).toBe(AGENCY_ORGANIZATION_ID);
    const breadcrumbs = schemas.find(
      (entity) => entity["@type"] === "BreadcrumbList",
    )!;
    expect(breadcrumbs.itemListElement).toEqual([
      {
        "@type": "ListItem",
        position: 1,
        name: catalog.labels.home,
        item: "https://onlytopagencyargentina.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: catalog.blog.title,
        item: "https://onlytopagencyargentina.com/guias",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: catalog.guides.find((guide) => guide.id === "fees")!.title,
        item: `https://onlytopagencyargentina.com${path}`,
      },
    ]);
    expect(JSON.stringify(schemas)).not.toMatch(
      /"(?:datePublished|dateModified|reviewedBy|review|aggregateRating|address|offers)"|"@type":"Person"/,
    );
  });

  it("describes only the actual planning outputs and execution boundary on service detail pages", () => {
    const market = getMarket("argentina")!;
    const catalog = editorialCatalogs.getAgencyEditorial("argentina");
    for (const content of catalog.servicePages) {
      const path = agencyEditorialHref("argentina", "service", content.id)!;
      const schemas = countryAgencySchemas(market, path);
      const service = schemas.find((entity) => entity["@type"] === "Service")!;
      expect(service).toMatchObject({
        name: content.title,
        description: `${content.lead} ${content.executionBoundary}`,
        url: `https://onlytopagencyargentina.com${path}`,
        provider: { "@id": AGENCY_ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "Argentina" },
        serviceOutput: content.outputs.map((name) => ({
          "@type": "CreativeWork",
          name,
        })),
      });
      expect(JSON.stringify(schemas)).not.toMatch(
        /"(?:price|offers|review|aggregateRating|address|datePublished)"/,
      );
    }
  });

  it("safely serializes authored editorial text that could close a script element", () => {
    const catalog = editorialCatalogs.getAgencyEditorial("argentina");
    const headline = "Guía </script><script>alert(1)</script>&\u2028\u2029";
    const spy = vi
      .spyOn(editorialCatalogs, "getAgencyEditorial")
      .mockReturnValue({
        ...catalog,
        guides: catalog.guides.map((guide) =>
          guide.id === "fees" ? { ...guide, title: headline } : guide,
        ),
      });
    try {
      const head = buildAgencyHead({
        host: resolveAgencyHost("onlytopagencyargentina.com"),
        pathname: "/markets/argentina/guides/fees",
      });
      for (const script of head.scripts)
        expect(script.children).not.toMatch(/[<>&\u2028\u2029]/);
      expect(
        head.scripts
          .map((script) => JSON.parse(script.children))
          .find((entity) => entity["@type"] === "Article").headline,
      ).toBe(headline);
    } finally {
      spy.mockRestore();
    }
  });
});

describe("real translated homepage equivalents", () => {
  const active = [
    "argentina",
    "romania",
    "spain",
    "portugal",
    "united-kingdom",
    "unknown",
  ];

  it("builds reciprocal homepage alternates for the released countries and global English", () => {
    const argentina = agencyHreflangLinks(getMarket("argentina")!, active);
    const romania = agencyHreflangLinks(getMarket("romania")!, active);
    expect(argentina).toEqual(romania);
    expect(romania).toEqual([
      {
        rel: "alternate",
        hrefLang: "es-AR",
        href: "https://onlytopagencyargentina.com/",
      },
      {
        rel: "alternate",
        hrefLang: "ro-RO",
        href: "https://onlytopagencyromania.com/",
      },
      { rel: "alternate", hrefLang: "en", href: "https://onlytopagency.com/" },
      {
        rel: "alternate",
        hrefLang: "x-default",
        href: "https://onlytopagency.com/",
      },
    ]);
    expect(agencyHreflangLinks(getMarket("poland")!, active)).toEqual([]);
    for (const id of ["spain", "portugal", "united-kingdom"])
      expect(agencyHreflangLinks(getMarket(id)!, active)).toEqual([]);
  });

  it("retains the country self alternate when only one country is active", () => {
    expect(agencyHreflangLinks(getMarket("romania")!, ["romania"])).toEqual([
      {
        rel: "alternate",
        hrefLang: "ro-RO",
        href: "https://onlytopagencyromania.com/",
      },
      { rel: "alternate", hrefLang: "en", href: "https://onlytopagency.com/" },
      {
        rel: "alternate",
        hrefLang: "x-default",
        href: "https://onlytopagency.com/",
      },
    ]);
  });

  it("never invents destinations for markets without domains, even if their IDs are allowlisted", () => {
    for (const id of ["spain", "portugal", "united-kingdom"]) {
      const market = getMarket(id)!;
      expect(isIndexableAgencyMarket(market, active)).toBe(false);
      expect(countryAgencySitemap(market, active)).not.toContain("<loc>");
      expect(countryAgencySchemas(market)).toEqual([]);
    }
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
    const locale = catalogs.getAgencyLocale("argentina");
    const countryName = "España</script><script>alert(1)</script>&\u2028\u2029";
    const spy = vi
      .spyOn(catalogs, "getAgencyLocale")
      .mockReturnValue({ ...locale, countryName });
    try {
      const head = buildAgencyHead({
        host: resolveAgencyHost("onlytopagencyargentina.com"),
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

describe("purchased English website release", () => {
  beforeAll(async () => {
    await editorialCatalogs.loadAgencyEditorial("united-kingdom");
  });

  it("indexes the real English homepage and source resources with central canonicals", () => {
    const host = resolveAgencyHost("onlytopagency.com");
    for (const pathname of [
      "/",
      "/services",
      "/services/content",
      "/approach",
      "/markets",
      "/guides",
      "/guides/fees",
    ]) {
      const head = buildAgencyHead({ host, pathname });
      expect(metaValue(head, "robots"), pathname).toMatch(/^index, follow/);
      expect(metaValue(head, "og:locale"), pathname).toBe("en_GB");
      expect(head.links.find((link) => link.rel === "canonical")?.href).toBe(
        `https://onlytopagency.com${pathname}`,
      );
      const alternates = head.links.filter((link) => link.rel === "alternate");
      if (pathname === "/")
        expect(alternates).toEqual(
          agencyHreflangLinks(getMarket("argentina")!),
        );
      if (pathname === "/approach" || pathname === "/markets")
        expect(alternates).toEqual([]);
      expect(JSON.stringify(head)).not.toMatch(/onlytop[a-z-]*\.eu/);
    }
  });

  it("keeps Worker previews, private flows and internal market content noindexed", () => {
    const publicHost = resolveAgencyHost("onlytopagency.com");
    for (const pathname of [
      "/apply",
      "/privacy",
      "/terms",
      "/application/withdraw",
      "/agency-admin",
      "/demo",
      "/markets/spain",
      "/markets/portugal",
      "/markets/united-kingdom",
      "/markets/spain/guides/fees",
      "/does-not-exist",
    ]) {
      expect(
        metaValue(buildAgencyHead({ host: publicHost, pathname }), "robots"),
        pathname,
      ).toBe("noindex, nofollow");
    }
    const preview = resolveAgencyHost("onlytop-agency.worldfans.workers.dev");
    expect(
      metaValue(buildAgencyHead({ host: preview, pathname: "/" }), "robots"),
    ).toBe("noindex, nofollow");
    expect(
      buildAgencyHead({ host: preview, pathname: "/" }).links.find(
        (link) => link.rel === "canonical",
      )?.href,
    ).toBe("https://onlytopagency.com/");
  });
});
