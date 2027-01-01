import { jsonLd } from "@/lib/seo";
import { AGENCY_ORIGIN, type AgencyHost } from "./hosts";
import { AGENCY_HOSTNAME } from "./domains";
import { agencyPublicPageMetadata } from "./public-page-meta";
import { getAgencyLocale } from "./locales";
import { agencyMarkets, getMarket, type Market } from "./markets";
import {
  INDEXABLE_AGENCY_MARKETS,
  promotedMarkets,
  pausedDestinations,
} from "./seo-release";
import { getAgencyEditorial } from "./editorial";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { getVisualHomepageCopy } from "./visual/copy";
import { blogHref, resolveBlogPath } from "./blog/paths";
import type { PublicBlogSummary } from "./blog/contracts";
import {
  globalEditorialHref,
  resolveGlobalGuidePath,
  resolveGlobalServicePath,
} from "./editorial/global-paths";
import { EDITORIAL_SERVICE_IDS, GUIDE_IDS } from "./editorial/types";
import {
  agencyEditorialHref,
  agencyEditorialRoutes,
  resolveEditorialPath,
  type EditorialRoute,
} from "./editorial/paths";

export { INDEXABLE_AGENCY_MARKETS } from "./seo-release";

export const AGENCY_ORGANIZATION_ID = `${AGENCY_ORIGIN}/#organization`;
export const AGENCY_ROBOTS_NOINDEX = "noindex, nofollow";
export const AGENCY_ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1";

/** Only the purchased English site is released. Worker/local previews and
 * internal market, application, legal, demo and private routes stay noindexed. */
export function isPublicAgencyHost(host: AgencyHost | undefined) {
  return host?.kind === "agency" && host.canonicalHostname === AGENCY_HOSTNAME;
}

export function agencyPublicPaths(): string[] {
  return [
    "/",
    "/services",
    "/approach",
    "/markets",
    "/guides",
    ...GUIDE_IDS.map((id) => globalEditorialHref("article", id)!),
    ...EDITORIAL_SERVICE_IDS.map((id) => globalEditorialHref("service", id)!),
  ];
}

export function isPublicAgencyPage(
  host: AgencyHost | undefined,
  pathname: string,
) {
  return (
    isPublicAgencyHost(host) &&
    (agencyPublicPaths().includes(pathname) ||
      !!resolveBlogPath("global", pathname))
  );
}

export function agencyPublicRobots() {
  return `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /agency-admin\n\nSitemap: ${AGENCY_ORIGIN}/sitemap.xml\n`;
}

export function agencyPublicSitemap(
  blogPosts: readonly PublicBlogSummary[] = [],
) {
  const paths = agencyPublicPaths();
  const blog = blogPosts.filter(
    (post) =>
      post.market === "global" && Number.isFinite(Date.parse(post.updatedAt)),
  );
  if (blog.length) paths.push("/insights");
  const entries =
    paths
      .map((path) => `<url><loc>${AGENCY_ORIGIN}${path}</loc></url>`)
      .join("") +
    blog
      .map(
        (post) =>
          `<url><loc>${AGENCY_ORIGIN}${blogHref("global", post.slug)}</loc><lastmod>${new Date(post.updatedAt).toISOString()}</lastmod></url>`,
      )
      .join("");
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;
}

export function isIndexableAgencyMarket(
  market: Market | undefined,
  indexableMarkets: readonly string[] = INDEXABLE_AGENCY_MARKETS,
): market is Market & { directoryDomain: string } {
  return !!market?.directoryDomain && indexableMarkets.includes(market.id);
}

export function isCountryAgencyHome(
  host: AgencyHost | undefined,
  pathname: string,
) {
  return (
    host?.kind === "country" &&
    (pathname === "/" || pathname === `/markets/${host.market.id}`)
  );
}

/** Registry paths only: one home, two indexes, ten guides and four services.
 * No database, dates, directories, private state or guessed city pages. */
export function agencyCountryPaths(marketId: string): string[] {
  if (!getMarket(marketId)) return [];
  return [
    "/",
    "/insights",
    ...agencyEditorialRoutes(marketId)
      .map((page) => agencyEditorialHref(marketId, page.kind, page.id))
      .filter((path): path is string => !!path),
  ];
}

export function isCountryAgencyPage(
  host: AgencyHost | undefined,
  pathname: string,
) {
  return (
    host?.kind === "country" &&
    (isCountryAgencyHome(host, pathname) ||
      !!resolveEditorialPath(host.market.id, pathname) ||
      !!resolveBlogPath(host.market.id, pathname))
  );
}

function countryPageUrl(market: Market, page?: EditorialRoute) {
  if (!market.directoryDomain) return undefined;
  const path = page ? agencyEditorialHref(market.id, page.kind, page.id) : "/";
  if (!path) return undefined;
  const origin = `https://${market.directoryDomain}`;
  const url = new URL(path, origin);
  return url.origin === origin && !url.search && !url.hash
    ? url.href
    : undefined;
}

function localizedAgencyAlternates(
  indexableMarkets: readonly string[],
  page?: EditorialRoute,
) {
  return agencyMarkets
    .filter((market) => isIndexableAgencyMarket(market, indexableMarkets))
    .map((market) => ({
      rel: "alternate",
      hrefLang: getAgencyLocale(market.id).locale,
      href: countryPageUrl(market, page)!,
    }));
}

function agencyHomeAlternates(indexableMarkets: readonly string[]) {
  return [
    ...localizedAgencyAlternates(indexableMarkets),
    { rel: "alternate", hrefLang: "en", href: `${AGENCY_ORIGIN}/` },
    { rel: "alternate", hrefLang: "x-default", href: `${AGENCY_ORIGIN}/` },
  ];
}

function agencyEditorialAlternates(
  page: EditorialRoute,
  indexableMarkets: readonly string[],
) {
  const alternates = localizedAgencyAlternates(indexableMarkets, page);
  const englishPath = globalEditorialHref(page.kind, page.id);
  if (englishPath)
    alternates.push({
      rel: "alternate",
      hrefLang: "en",
      href: `${AGENCY_ORIGIN}${englishPath}`,
    });
  return alternates;
}

export function agencyCanonical(
  host: AgencyHost | undefined,
  pathname: string,
) {
  const pathOnly = pathname.split(/[?#]/)[0];
  if (host?.kind === "country") {
    if (isCountryAgencyHome(host, pathOnly)) return countryPageUrl(host.market);
    const blog = resolveBlogPath(host.market.id, pathOnly);
    if (blog)
      return `https://${host.canonicalHostname}${blogHref(host.market.id, blog.slug, true)}`;
    const page = resolveEditorialPath(host.market.id, pathOnly);
    return page ? countryPageUrl(host.market, page) : undefined;
  }
  // The trusted central origin cannot be replaced by a protocol-relative path,
  // query parameter, fragment or the hostname of a local preview process.
  const path =
    pathname.startsWith("/") && !pathname.startsWith("//")
      ? pathname.split(/[?#]/)[0]
      : "/";
  const canonical = new URL(path, AGENCY_ORIGIN);
  return canonical.origin === AGENCY_ORIGIN
    ? `${AGENCY_ORIGIN}${canonical.pathname}`
    : `${AGENCY_ORIGIN}/`;
}

export function agencyHreflangLinks(
  market: Market,
  indexableMarkets: readonly string[] = promotedMarkets,
  pathname = "/",
) {
  if (!isIndexableAgencyMarket(market, indexableMarkets)) return [];
  if (pathname === "/" || pathname === `/markets/${market.id}`)
    return agencyHomeAlternates(indexableMarkets);
  const page = resolveEditorialPath(market.id, pathname);
  return page ? agencyEditorialAlternates(page, indexableMarkets) : [];
}

export function agencyOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": AGENCY_ORGANIZATION_ID,
    name: "Onlytop Agency",
    url: `${AGENCY_ORIGIN}/`,
    logo: `${AGENCY_ORIGIN}/agency/mark.svg`,
  };
}

function editorialPageContent(marketId: string, page: EditorialRoute) {
  const catalog = getAgencyEditorial(marketId);
  if (page.kind === "blog") return catalog.blog;
  if (page.kind === "services") return catalog.services;
  const detail =
    page.kind === "article"
      ? catalog.guides.find((guide) => guide.id === page.id)
      : catalog.servicePages.find((service) => service.id === page.id);
  if (!detail)
    throw new Error("Registered agency editorial content is missing.");
  return detail;
}

export function countryAgencySchemas(
  market: Market,
  pathname = "/",
): Record<string, unknown>[] {
  if (!market.directoryDomain) return [];
  const locale = getAgencyLocale(market.id);
  const origin = `https://${market.directoryDomain}`;
  const page =
    pathname === "/" || pathname === `/markets/${market.id}`
      ? undefined
      : resolveEditorialPath(market.id, pathname);
  if (!page && pathname !== "/" && pathname !== `/markets/${market.id}`)
    return [];
  const canonical = countryPageUrl(market, page)!;
  const schemas: Record<string, unknown>[] = [
    agencyOrganizationSchema(),
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      name: `Onlytop Agency — ${locale.countryName}`,
      url: `${origin}/`,
      description: locale.description,
      inLanguage: locale.locale,
      publisher: { "@id": AGENCY_ORGANIZATION_ID },
    },
  ];
  if (!page)
    return [
      ...schemas,
      {
        "@context": "https://schema.org",
        "@type": "Service",
        "@id": `${origin}/#agency-support`,
        name: locale.hero.title,
        description: locale.hero.lead,
        serviceType: locale.services.items.map((service) => service.title),
        url: `${origin}/`,
        provider: { "@id": AGENCY_ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: locale.countryName },
      },
    ];
  const catalog = getAgencyEditorial(market.id);
  const content = editorialPageContent(market.id, page);
  const common = {
    "@context": "https://schema.org",
    "@id": `${canonical}#${page.kind}`,
    url: canonical,
    name: content.title,
    description: content.description,
    inLanguage: locale.locale,
    isPartOf: { "@id": `${origin}/#website` },
    publisher: { "@id": AGENCY_ORGANIZATION_ID },
  };
  if (page.kind === "article") {
    schemas.push({
      ...common,
      "@type": "Article",
      headline: content.title,
      author: { "@id": AGENCY_ORGANIZATION_ID },
      mainEntityOfPage: canonical,
    });
  } else if (page.kind === "service") {
    const service = catalog.servicePages.find((item) => item.id === page.id)!;
    schemas.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${canonical}#service`,
      name: service.title,
      description: `${service.lead} ${service.executionBoundary}`,
      serviceType: service.title,
      url: canonical,
      provider: { "@id": AGENCY_ORGANIZATION_ID },
      areaServed: { "@type": "Country", name: locale.countryName },
      serviceOutput: service.outputs.map((name) => ({
        "@type": "CreativeWork",
        name,
      })),
    });
  } else {
    schemas.push({
      ...common,
      "@type": page.kind === "blog" ? "Blog" : "CollectionPage",
    });
  }
  const breadcrumbs = [{ name: catalog.labels.home, item: `${origin}/` }];
  if (page.kind === "article" || page.kind === "service") {
    breadcrumbs.push({
      name:
        page.kind === "article" ? catalog.blog.title : catalog.services.title,
      item: countryPageUrl(market, {
        kind: page.kind === "article" ? "blog" : "services",
      })!,
    });
  }
  breadcrumbs.push({ name: content.title, item: canonical });
  schemas.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${canonical}#breadcrumbs`,
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...crumb,
    })),
  });
  return schemas;
}

export function agencyFontLinks(locale = "en") {
  const language = locale.split("-")[0];
  const inter =
    language === "uk"
      ? ["latin", "cyrillic", "cyrillic-ext"]
      : language === "el"
        ? ["latin", "greek"]
        : ["pl", "ro"].includes(language)
          ? ["latin", "latin-ext"]
          : ["latin"];
  const display = ["pl", "ro"].includes(language)
    ? ["latin", "latin-ext"]
    : ["latin"];
  return [
    ...inter.map((subset) => `/fonts/Inter-var-${subset}.woff2`),
    ...display.map((subset) => `/fonts/SpaceGrotesk-var-${subset}.woff2`),
  ].map((href) => ({
    rel: "preload",
    as: "font",
    type: "font/woff2",
    href,
    crossOrigin: "anonymous" as const,
  }));
}

export function buildAgencyHead(
  {
    host,
    pathname,
    marketId,
    designLanguage = false,
  }: {
    host?: AgencyHost;
    pathname: string;
    marketId?: string;
    designLanguage?: boolean;
  },
  indexableMarkets: readonly string[] = INDEXABLE_AGENCY_MARKETS,
) {
  const destinations = indexableMarkets.filter(
    (id) => !pausedDestinations.includes(id),
  );
  const market =
    host?.kind === "country" ? host.market : getMarket(marketId ?? "");
  const locale = market ? getAgencyLocale(market.id) : undefined;
  const blog = resolveBlogPath(market?.id ?? "global", pathname);
  // Published blog loader data owns its complete head. Keep this root head
  // data-free so it cannot inject homepage metadata over an article.
  if (blog)
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "theme-color", content: "#ffffff" },
      ],
      links: [
        { rel: "icon", type: "image/svg+xml", href: "/agency/mark.svg" },
        {
          rel: "icon",
          type: "image/png",
          sizes: "192x192",
          href: "/agency/mark-192.png",
        },
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/agency/mark-180.png",
        },
        ...agencyFontLinks(locale?.locale ?? "en-GB"),
      ],
      scripts: [],
    };
  const globalGuide =
    host?.kind === "agency" ? resolveGlobalGuidePath(pathname) : undefined;
  const editorialPage = market
    ? resolveEditorialPath(market.id, pathname)
    : undefined;
  const editorialContent =
    market && editorialPage
      ? editorialPageContent(market.id, editorialPage)
      : globalGuide
        ? editorialPageContent("united-kingdom", globalGuide)
        : undefined;
  const publicPage =
    host?.kind === "agency" && !market
      ? agencyPublicPageMetadata(pathname)
      : undefined;
  const countryPage = isCountryAgencyPage(host, pathname);
  const indexable =
    (countryPage && isIndexableAgencyMarket(market, indexableMarkets)) ||
    (!designLanguage && isPublicAgencyPage(host, pathname));
  const canonical = agencyCanonical(host, pathname);
  const publicEnglishPage = !designLanguage && isPublicAgencyHost(host);
  const globalEditorialPage = publicEnglishPage
    ? (globalGuide ?? resolveGlobalServicePath(pathname))
    : undefined;
  const alternateLinks =
    publicEnglishPage && pathname === "/"
      ? agencyHomeAlternates(destinations)
      : globalEditorialPage
        ? agencyEditorialAlternates(globalEditorialPage, destinations)
        : countryPage && market
          ? agencyHreflangLinks(market, destinations, pathname)
          : [];
  const privatePageLabel = (
    {
      "/apply": PUBLIC_APPLICATIONS_OPEN
        ? (locale?.nav.apply ?? "Apply")
        : getVisualHomepageCopy(market?.id ?? "united-kingdom")
            .applicationStatusLabel,
      "/privacy": locale?.nav.privacy ?? "Application privacy",
      "/terms": locale?.nav.terms ?? "Website and application terms",
      "/application/withdraw": locale?.nav.privacy ?? "Application privacy",
    } as Record<string, string>
  )[pathname];
  const title = designLanguage
    ? "Onlytop Agency — Design foundations"
    : editorialContent
      ? `${editorialContent.title} | Onlytop Agency`
      : privatePageLabel
        ? `${privatePageLabel} | Onlytop Agency`
        : (publicPage?.title ??
          locale?.title ??
          "OnlyFans management for creators | Onlytop Agency");
  const description = designLanguage
    ? "The Onlytop Agency design language: creator-first identity, foundations and reusable interface components."
    : (editorialContent?.description ??
      publicPage?.description ??
      locale?.description ??
      "OnlyFans management and content planning for independent creators. Explore our services, application process and practical guides.");
  return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      {
        name: "robots",
        content: indexable ? AGENCY_ROBOTS_INDEX : AGENCY_ROBOTS_NOINDEX,
      },
      { name: "theme-color", content: "#ffffff" },
      { property: "og:site_name", content: "Onlytop Agency" },
      {
        property: "og:type",
        content:
          editorialPage?.kind === "article" || globalGuide?.kind === "article"
            ? "article"
            : "website",
      },
      {
        property: "og:locale",
        content: (locale?.locale ?? "en-GB").replace("-", "_"),
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      ...(canonical ? [{ rel: "canonical", href: canonical }] : []),
      ...alternateLinks,
      { rel: "icon", type: "image/svg+xml", href: "/agency/mark.svg" },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/agency/mark-192.png",
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/agency/mark-180.png",
      },
      ...agencyFontLinks(locale?.locale),
      // Only the global English homepage uses the condensed display face.
      // Native headings retain their script-specific Space Grotesk/Inter stack.
      ...(host?.kind === "agency" && pathname === "/" && !designLanguage
        ? [
            {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              href: "/fonts/Anton-latin.woff2",
              crossOrigin: "anonymous" as const,
            },
          ]
        : []),
    ],
    scripts:
      countryPage && market
        ? countryAgencySchemas(market, pathname).map(jsonLd)
        : publicPage && canonical
          ? [
              agencyOrganizationSchema(),
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": `${AGENCY_ORIGIN}/#website`,
                name: "Onlytop Agency",
                url: `${AGENCY_ORIGIN}/`,
                inLanguage: "en-GB",
                publisher: { "@id": AGENCY_ORGANIZATION_ID },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "@id": `${canonical}#webpage`,
                name: publicPage.name,
                description: publicPage.description,
                url: canonical,
                inLanguage: "en-GB",
                isPartOf: { "@id": `${AGENCY_ORIGIN}/#website` },
                publisher: { "@id": AGENCY_ORGANIZATION_ID },
              },
            ].map(jsonLd)
          : globalGuide && editorialContent && canonical
            ? [
                agencyOrganizationSchema(),
                {
                  "@context": "https://schema.org",
                  "@type": "WebSite",
                  "@id": `${AGENCY_ORIGIN}/#website`,
                  name: "Onlytop Agency",
                  url: `${AGENCY_ORIGIN}/`,
                  inLanguage: "en-GB",
                  publisher: { "@id": AGENCY_ORGANIZATION_ID },
                },
                {
                  "@context": "https://schema.org",
                  "@type": globalGuide.kind === "article" ? "Article" : "Blog",
                  "@id": `${canonical}#${globalGuide.kind}`,
                  name: editorialContent.title,
                  description: editorialContent.description,
                  ...(globalGuide.kind === "article"
                    ? {
                        headline: editorialContent.title,
                        author: { "@id": AGENCY_ORGANIZATION_ID },
                        mainEntityOfPage: canonical,
                      }
                    : {}),
                  url: canonical,
                  inLanguage: "en-GB",
                  isPartOf: { "@id": `${AGENCY_ORIGIN}/#website` },
                  publisher: { "@id": AGENCY_ORGANIZATION_ID },
                },
              ].map(jsonLd)
            : [],
  };
}

export function countryAgencyRobots(
  market: Market,
  indexableMarkets: readonly string[] = INDEXABLE_AGENCY_MARKETS,
) {
  // Crawlers must be able to fetch the page and observe its noindex until
  // release. robots.txt is not the indexability or application-access gate.
  return (
    "User-agent: *\nAllow: /\nDisallow: /api/\n" +
    (isIndexableAgencyMarket(market, indexableMarkets)
      ? `\nSitemap: https://${market.directoryDomain}/sitemap.xml\n`
      : "")
  );
}

export function countryAgencySitemap(
  market: Market,
  indexableMarkets: readonly string[] = INDEXABLE_AGENCY_MARKETS,
  blogPosts: readonly PublicBlogSummary[] = [],
) {
  const published = blogPosts.filter(
    (post) =>
      post.market === market.id &&
      !!blogHref(post.market, post.slug, true) &&
      Number.isFinite(Date.parse(post.updatedAt)),
  );
  const entries = isIndexableAgencyMarket(market, indexableMarkets)
    ? agencyCountryPaths(market.id)
        // Keep the collection routable, but do not advertise a noindexed empty
        // index (or a CMS-unavailable index) as a canonical search destination.
        .filter((path) => path !== "/insights" || published.length > 0)
        .map(
          (path) =>
            `<url><loc>https://${market.directoryDomain}${path}</loc></url>`,
        )
        .join("") +
      published
        .map(
          (post) =>
            `<url><loc>https://${market.directoryDomain}${blogHref(post.market, post.slug, true)}</loc><lastmod>${new Date(post.updatedAt).toISOString()}</lastmod></url>`,
        )
        .join("")
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;
}
