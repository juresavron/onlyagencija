import { jsonLd } from "@/lib/seo";
import { AGENCY_ORIGIN, type AgencyHost } from "./hosts";
import { getAgencyLocale } from "./locales";
import { agencyMarkets, getMarket, type Market } from "./markets";
import { INDEXABLE_AGENCY_MARKETS } from "./seo-release";

export { INDEXABLE_AGENCY_MARKETS } from "./seo-release";

/** Only actual translated pages belong here. No directories, placeholders,
 * application states or guessed service/city pages enter the sitemap. */
export const AGENCY_COUNTRY_PATHS = ["/"] as const;
export const AGENCY_ORGANIZATION_ID = `${AGENCY_ORIGIN}/#organization`;
export const AGENCY_ROBOTS_NOINDEX = "noindex, nofollow";
export const AGENCY_ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1";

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

export function agencyCanonical(
  host: AgencyHost | undefined,
  pathname: string,
) {
  if (host?.kind === "country") return `https://${host.canonicalHostname}/`;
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
  indexableMarkets: readonly string[] = INDEXABLE_AGENCY_MARKETS,
) {
  if (!isIndexableAgencyMarket(market, indexableMarkets)) return [];
  return agencyMarkets
    .filter((peer) => isIndexableAgencyMarket(peer, indexableMarkets))
    .map((peer) => ({
      rel: "alternate",
      hrefLang: getAgencyLocale(peer.id).locale,
      href: `https://${peer.directoryDomain}/`,
    }));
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

export function countryAgencySchemas(market: Market) {
  if (!market.directoryDomain) return [];
  const locale = getAgencyLocale(market.id);
  const origin = `https://${market.directoryDomain}`;
  return [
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
  const market =
    host?.kind === "country" ? host.market : getMarket(marketId ?? "");
  const locale = market ? getAgencyLocale(market.id) : undefined;
  const countryHome = isCountryAgencyHome(host, pathname);
  const indexable =
    countryHome && isIndexableAgencyMarket(market, indexableMarkets);
  const canonical = agencyCanonical(host, pathname);
  const privatePageLabel = (
    {
      "/apply": locale?.nav.apply ?? "Apply",
      "/privacy": locale?.nav.privacy ?? "Application privacy",
      "/terms": locale?.nav.terms ?? "Website and application terms",
    } as Record<string, string>
  )[pathname];
  const title = designLanguage
    ? "Onlytop Agency — Design foundations"
    : privatePageLabel
      ? `${privatePageLabel} | Onlytop Agency`
      : (locale?.title ??
        "Onlytop Agency — Creator management built around you.");
  const description = designLanguage
    ? "The Onlytop Agency design language: creator-first identity, foundations and reusable interface components."
    : (locale?.description ??
      "Creator management built around you. Explore brand strategy, content direction and practical support across Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom.");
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
      { property: "og:type", content: "website" },
      {
        property: "og:locale",
        content: (locale?.locale ?? "en-GB").replace("-", "_"),
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: canonical },
      ...(countryHome && market
        ? agencyHreflangLinks(market, indexableMarkets)
        : []),
      { rel: "icon", type: "image/svg+xml", href: "/agency/mark.svg" },
      ...agencyFontLinks(locale?.locale),
    ],
    scripts:
      countryHome && market ? countryAgencySchemas(market).map(jsonLd) : [],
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
) {
  const entries = isIndexableAgencyMarket(market, indexableMarkets)
    ? AGENCY_COUNTRY_PATHS.map(
        (path) =>
          `<url><loc>https://${market.directoryDomain}${path}</loc></url>`,
      ).join("")
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;
}
