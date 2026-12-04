import type { SiteConfig } from "@/tenants";
import { localizedPath, TENANTS } from "@/tenants";
import { formatLocalizedMonth } from "./localized-month";

// Tenant-driven SEO helpers. Every absolute URL, brand string, language tag
// and schema.org node derives from the resolved SiteConfig — there are
// deliberately NO module-level site constants, so nothing can leak one
// tenant's identity onto another tenant's domain.

/**
 * Canonical absolute URL for an INTERNAL route path on a tenant's domain.
 * The path is translated through the tenant's routeSlugs, so callers always
 * pass internal (English) paths: canonical(t, "/creators") ->
 * "https://greecefans.com/dimiourgoi".
 */
export const canonical = (t: SiteConfig, path: string) =>
  `${t.siteUrl}${localizedPath(t, path.startsWith("/") ? path : `/${path}`)}`;

/**
 * Robots directives, shared so leaf routes can override the root default
 * without silently weakening it (profiles previously dropped max-snippet:-1).
 */
export const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1";
export const ROBOTS_NOINDEX = "noindex, follow";

/**
 * Minimum visible creators for a /category page to be indexable AND to appear
 * in the sitemap. Cities already hold this line (city.$city.tsx) and /free
 * holds it too (free.tsx) — categories were the only listing surface in the
 * repo with no floor at all, so a one-creator category shipped the root's
 * "index, follow" with an H1, a one-line lead and a month stamp as its entire
 * unique content.
 *
 * Two, not three. A 1-creator category page is strictly a worse version of
 * the profile it links to. A 2-creator page may still be the only page in the
 * network targeting "{category} onlyfans {country}", and on a 9-creator
 * roster (hr) a floor of 3 would deindex most of the top property's category
 * tier — 60.9% of network traffic is not the place to find that out.
 */
export const MIN_CATEGORY_FOR_INDEX = 2;

/**
 * Cross-domain hreflang clusters. ONLY same-language sibling tenants are
 * alternates of each other — their route-level pages are near-identical
 * templates differing by {country}/{demonym} tokens, which is exactly the
 * multi-regional setup hreflang exists for. Different-language tenants are
 * not duplicates and deliberately emit no alternates. sct is excluded:
 * Scotland has no ISO region code and would collide with gb's en-GB.
 */
const HREFLANG_CLUSTERS: Record<
  string,
  { key: string; hreflang: string; xDefault?: boolean }[]
> = {
  en: [
    { key: "gb", hreflang: "en-GB", xDefault: true },
    { key: "ie", hreflang: "en-IE" },
    { key: "au", hreflang: "en-AU" },
    { key: "nz", hreflang: "en-NZ" },
  ],
  de: [
    { key: "de", hreflang: "de-DE", xDefault: true },
    { key: "at", hreflang: "de-AT" },
    { key: "ch", hreflang: "de-CH" },
  ],
  es: [
    { key: "es", hreflang: "es-ES", xDefault: true },
    { key: "mx", hreflang: "es-MX" },
  ],
  fr: [
    { key: "fr", hreflang: "fr-FR", xDefault: true },
    { key: "be", hreflang: "fr-BE" },
  ],
};

const CLUSTER_BY_KEY = new Map<
  string,
  { key: string; hreflang: string; xDefault?: boolean }[]
>();
for (const cluster of Object.values(HREFLANG_CLUSTERS))
  for (const m of cluster) CLUSTER_BY_KEY.set(m.key, cluster);

/**
 * Existing route-level alternate clusters. Detail-page mappings require a
 * reviewed equivalent-URL map; differing copy alone does not determine whether
 * pages are language alternatives. Do not manufacture cross-country profile
 * alternates from a shared handle or from the tenant's country.
 */
const ALTERNATE_PATHS = new Set<string>([
  "/",
  "/creators",
  "/best",
  "/cities",
  // "/free" is deliberately ABSENT. It is the only route-level page whose
  // indexability is roster-dependent: free.tsx serves it noindex when no
  // visible creator is free or on trial, and sitemap.server.ts withholds it
  // on the same basis. The hreflang layer never got that treatment, so a
  // sibling with free creators pointed an alternate at a sibling that
  // noindexes the page — es -> mx does this today. An alternate to a
  // noindexed URL is a contradictory signal; the cluster is better off not
  // claiming the equivalence at all than claiming a broken one.
  "/new",
  "/add-profile",
  "/faq",
  "/contact",
  "/terms",
  "/privacy",
  "/dmca",
]);

/**
 * Page-level hreflang alternates for a tenant + internal path. Every emitted
 * set is complete and reciprocal (includes self); members are skipped while
 * pre-live so alternates never point at a 503 domain.
 */
export function hreflangLinks(t: SiteConfig, path: string) {
  if (!ALTERNATE_PATHS.has(path)) return [];
  const cluster = CLUSTER_BY_KEY.get(t.key);
  if (!cluster) return [];
  const links: { rel: "alternate"; hrefLang: string; href: string }[] = [];
  for (const m of cluster) {
    const sib = TENANTS[m.key];
    if (!sib || (!sib.live && sib.key !== t.key)) continue;
    links.push({
      rel: "alternate",
      hrefLang: m.hreflang,
      href: canonical(sib, path),
    });
    if (m.xDefault && sib.live)
      links.push({
        rel: "alternate",
        hrefLang: "x-default",
        href: canonical(sib, path),
      });
  }
  // A one-member "cluster" (siblings all pre-live) is just self-noise.
  return links.filter((l) => l.hrefLang !== "x-default").length > 1
    ? links
    : [];
}

export const jsonLd = (data: unknown) => ({
  type: "application/ld+json",
  // Escape characters that could otherwise break out of the <script> element
  // (a stored "</script>" in a creator name/bio) or trip the JS parser. The
  // data is admin-authored, but this is cheap, standard defence-in-depth.
  children: JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029"),
});

/** Format an actual recorded review date in the tenant's locale. */
export const monthStamp = (t: SiteConfig, checkedAt: Date) =>
  formatLocalizedMonth(checkedAt, t.locale.intl, t.timezone);

/** A request date or database write is not proof of an editorial review. */
const reviewDate = (checkedAt?: string | Date): Date | null => {
  if (!checkedAt) return null;
  const date = checkedAt instanceof Date ? checkedAt : new Date(checkedAt);
  return Number.isFinite(date.getTime()) && date.getTime() <= Date.now()
    ? date
    : null;
};

export const onPageMonthStamp = (t: SiteConfig, checkedAt?: string | Date) => {
  const date = reviewDate(checkedAt);
  return date ? monthStamp(t, date) : null;
};

const stampedTitle = (t: SiteConfig, title: string, checkedAt: Date) => {
  const stamp = monthStamp(t, checkedAt);
  const i = title.lastIndexOf(" | ");
  return i === -1
    ? `${title} — ${stamp}`
    : `${title.slice(0, i)} — ${stamp}${title.slice(i)}`;
};

/**
 * Standard per-page head() meta + canonical link block. `path` is the
 * internal route path; the canonical/og:url are localized per tenant.
 *
 * `dated` opts into a title stamp only when `reviewedAt` records an actual
 * editorial check of the page. Rendering a live roster does not establish
 * that its facts were checked. Descriptions never receive a date stamp.
 */
export const buildMeta = (
  t: SiteConfig,
  {
    title,
    description,
    path,
    dated = false,
    reviewedAt,
  }: {
    title: string;
    description: string;
    path: string;
    dated?: boolean;
    reviewedAt?: string | Date;
  },
) => {
  const url = canonical(t, path);
  const checkedAt = dated ? reviewDate(reviewedAt) : null;
  const finalTitle = checkedAt ? stampedTitle(t, title, checkedAt) : title;
  return {
    meta: [
      { title: finalTitle },
      { name: "description", content: description },
      { property: "og:title", content: finalTitle },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { name: "twitter:title", content: finalTitle },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      // Same-language sibling alternates (gb/ie/au/nz, de/at/ch, es/mx,
      // fr/be) on route-level pages only — see hreflangLinks.
      ...hreflangLinks(t, path),
    ],
  };
};

// Stable @id anchors so the 13 near-identical sibling sites each resolve to
// their own unambiguous WebSite/Organization entity instead of being folded
// into one network entity.
const websiteId = (t: SiteConfig) => `${t.siteUrl}/#website`;
const organizationId = (t: SiteConfig) => `${t.siteUrl}/#organization`;

export const websiteSchema = (t: SiteConfig, description?: string) => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": websiteId(t),
  name: t.name,
  alternateName: `OnlyFans ${t.seo.country}`,
  url: t.siteUrl,
  inLanguage: t.locale.hreflang,
  // A machine-readable self-definition in the tenant's own language. Without
  // it the node was a bare name+url shell, which gives an AI assistant
  // nothing quotable about what this site actually is.
  ...(description ? { description } : {}),
  // Machine-readable adult self-label, mirroring the `rating: adult` meta.
  isFamilyFriendly: false,
  publisher: { "@id": organizationId(t) },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${canonical(t, "/creators")}?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
});

export const organizationSchema = (t: SiteConfig, description?: string) => {
  const sameAs = [
    t.socials.x ? `https://x.com/${t.socials.x}` : null,
    t.socials.telegram ? `https://t.me/${t.socials.telegram}` : null,
    t.socials.instagram
      ? `https://www.instagram.com/${t.socials.instagram}/`
      : null,
  ].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": organizationId(t),
    name: t.name,
    url: t.siteUrl,
    // Per-tenant mark (generated with the favicons) — never a sibling's.
    logo: `${t.siteUrl}/icons/${t.key}-192.png`,
    ...(description ? { description } : {}),
    // The market this tenant serves, so the 20 sibling brands resolve as
    // distinct country entities rather than one ambiguous network.
    areaServed: {
      "@type": "Country",
      name: t.seo.country,
      identifier: t.addressCountry,
    },
    knowsLanguage: t.locale.hreflang,
    ...(sameAs.length ? { sameAs } : {}),
  };
};

export const breadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: it.url,
  })),
});

const itemList = (items: { name: string; url: string; image?: string }[]) => ({
  "@type": "ItemList",
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: items.length,
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: it.url,
    name: it.name,
    ...(it.image ? { image: it.image } : {}),
  })),
});

/**
 * CollectionPage with its list nested as mainEntity. numberOfItems is an
 * ItemList property, not a WebPage one — modelling the list inside the page
 * keeps both nodes schema-valid and ties the count to the list it counts.
 */
export const collectionPageSchema = (
  t: SiteConfig,
  params: {
    url: string;
    name: string;
    description: string;
    items?: { name: string; url: string; image?: string }[];
    /** ISO date of the newest content in the collection — never the clock. */
    dateModified?: string;
  },
) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  url: params.url,
  name: params.name,
  description: params.description,
  inLanguage: t.locale.hreflang,
  isFamilyFriendly: false,
  ...(params.dateModified ? { dateModified: params.dateModified } : {}),
  isPartOf: { "@id": websiteId(t) },
  ...(params.items?.length ? { mainEntity: itemList(params.items) } : {}),
});

export const itemListSchema = (
  items: { name: string; url: string; image?: string }[],
) => ({
  "@context": "https://schema.org",
  ...itemList(items),
});

/**
 * The subscription a creator profile renders, in the shape the page shows it.
 *
 * `price` is the CURRENT monthly price and `priceFull` the pre-discount one
 * when the profile draws a strike-through (price_full > price, the same
 * predicate the card uses). `free` covers both free-trial rows and a 0 price,
 * which the page prints as "Free" rather than "$0.00".
 */
export type SubscriptionOffer = {
  price: number;
  priceFull?: number | null;
  free?: boolean;
};

/**
 * schema.org Offer for a creator's OnlyFans subscription.
 *
 * WHY THIS EXISTS. Search Console shows "Product snippets" earning
 * above-average CTR on the profiles of eleven sites — and no site emits any
 * Offer/Product markup, so every one of those was Google INFERRING a product
 * from the rendered price block. Inference is why the other fourteen live
 * sites get none: it is not a signal we control. This states the offer the
 * page already displays, so the snippet is earned by markup on all of them.
 *
 * Always USD, never the tenant's `currency`: OnlyFans denominates and bills
 * every subscription in USD and the profile renders formatPrice() in USD, so
 * a EUR/GBP figure here would contradict the visible price — the one thing
 * that reliably disqualifies a rich result.
 *
 * The offered thing is a Service, not a Product: it is recurring access to a
 * creator's feed, and typing it honestly is what keeps this markup defensible
 * rather than retail cosplay. The price is modelled as a UnitPriceSpecification
 * billed per month (UN/CEFACT "MON") so the /month the page prints is machine
 * readable too, and a discount is expressed as the Offer's own price against
 * that reference — never as an invented percentage.
 */
export const subscriptionOffer = (
  name: string,
  url: string,
  { price, priceFull, free }: SubscriptionOffer,
) => {
  const amount = free ? 0 : price;
  const discounted =
    !free && typeof priceFull === "number" && priceFull > price;
  return {
    "@type": "Offer",
    url,
    price: amount.toFixed(2),
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    category: "subscription",
    // An array, because a discount is only meaningful as two figures: the
    // sale price and the list price it is struck through against. Undiscounted
    // rows emit the single spec and no priceType — an unqualified price is
    // simply the price, and claiming a "sale" without a "was" is the sort of
    // unsupported markup that gets rich results withdrawn.
    priceSpecification: [
      {
        "@type": "UnitPriceSpecification",
        price: amount.toFixed(2),
        priceCurrency: "USD",
        ...(discounted ? { priceType: "https://schema.org/SalePrice" } : {}),
        // The unit the price is quoted in — one month of access.
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: 1,
          unitCode: "MON",
        },
      },
      ...(discounted
        ? [
            {
              "@type": "UnitPriceSpecification",
              price: priceFull!.toFixed(2),
              priceCurrency: "USD",
              priceType: "https://schema.org/ListPrice",
              referenceQuantity: {
                "@type": "QuantitativeValue",
                value: 1,
                unitCode: "MON",
              },
            },
          ]
        : []),
    ],
    itemOffered: {
      "@type": "Service",
      name: `${name} — OnlyFans subscription`,
      serviceType: "OnlyFans subscription",
    },
  };
};

export const personSchema = (
  t: SiteConfig,
  params: {
    name: string;
    url: string;
    /** OnlyFans handle, without the @ — mapped to alternateName/identifier. */
    handle?: string;
    image?: string;
    description?: string;
    city?: string;
    sameAs?: string[];
    /** e.g. followers/likes → InteractionCounter entries. */
    interactionStatistic?: {
      interactionType: string;
      userInteractionCount: number;
    }[];
    /** The subscription the profile renders — see subscriptionOffer. */
    offer?: SubscriptionOffer;
  },
) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: params.name,
  url: params.url,
  ...(params.handle
    ? { alternateName: `@${params.handle}`, identifier: params.handle }
    : {}),
  ...(params.image ? { image: params.image } : {}),
  ...(params.description ? { description: params.description } : {}),
  ...(params.city
    ? {
        address: {
          "@type": "PostalAddress",
          addressLocality: params.city,
          addressCountry: t.addressCountry,
        },
      }
    : {}),
  ...(params.sameAs && params.sameAs.length ? { sameAs: params.sameAs } : {}),
  ...(params.interactionStatistic?.length
    ? {
        interactionStatistic: params.interactionStatistic.map((s) => ({
          "@type": "InteractionCounter",
          interactionType: { "@type": s.interactionType },
          userInteractionCount: s.userInteractionCount,
        })),
      }
    : {}),
  ...(params.offer
    ? { makesOffer: subscriptionOffer(params.name, params.url, params.offer) }
    : {}),
});

/**
 * ProfilePage wrapper around a Person node — Google's dedicated type for a
 * page that IS a profile. dateCreated/dateModified use the creator row's
 * timestamps when available.
 */
export const profilePageSchema = (
  t: SiteConfig,
  params: {
    url: string;
    dateCreated?: string;
    dateModified?: string;
    person: Parameters<typeof personSchema>[1];
  },
) => {
  const person = personSchema(t, params.person);
  // The Person is nested as mainEntity — drop its redundant top-level @context.
  delete (person as { "@context"?: string })["@context"];
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: params.url,
    inLanguage: t.locale.hreflang,
    isPartOf: { "@id": `${t.siteUrl}/#website` },
    ...(params.dateCreated ? { dateCreated: params.dateCreated } : {}),
    ...(params.dateModified ? { dateModified: params.dateModified } : {}),
    mainEntity: person,
  };
};

/** Map creators into schema.org ItemList entries on the tenant's domain. */
export const creatorListItems = (
  t: SiteConfig,
  creators: { name: string; slug: string; image?: string }[],
  limit = 30,
) =>
  creators.slice(0, limit).map((c) => ({
    name: c.name,
    url: canonical(t, `/creator/${c.slug}`),
    image: c.image,
  }));
