import type { SiteConfig } from "./types";

/**
 * Switzerland (German-speaking) — German cluster (shares the `de` catalog
 * with de/at; hreflang de-CH). CHF pricing. Slug set mirrors the German
 * tenant so the cluster stays coherent.
 *
 * SEO note: same-language sibling of deutschland-fans.com/osterreichfans.com
 * — keep rosters disjoint and content packs distinct (doorway-classification
 * risk).
 */
export const ch: SiteConfig = {
  key: "ch",
  domain: "schweizfans.com",
  siteUrl: "https://schweizfans.com",
  name: "SchweizFans",
  wordmark: ["Schweiz", "Fans"],
  live: true,

  locale: {
    lang: "de",
    hreflang: "de-CH",
    ogLocale: "de_CH",
    intl: "de-CH",
  },
  seo: { country: "Schweiz", demonym: "Schweizer" },
  currency: "CHF",
  timezone: "Europe/Zurich",
  addressCountry: "CH",
  defaultCreatorLanguage: "DE",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/models",
    "/cities": "/staedte",
    "/city": "/stadt",
    "/creator": "/model",
    "/category": "/kategorie",
    "/free": "/kostenlos",
    "/new": "/neu",
    "/best": "/beste",
    "/add-profile": "/profil-hinzufuegen",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/nutzungsbedingungen",
    "/privacy": "/datenschutz",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "chf-age-verified",
};
