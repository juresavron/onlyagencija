import type { SiteConfig } from "./types";

/**
 * Austria — German cluster (shares the `de` catalog with de/ch; hreflang
 * de-AT). Slug set mirrors the German tenant so the cluster stays coherent.
 *
 * SEO note: Austria shares its language with
 * deutschland-fans.com/schweizfans.com. Keep the creator rosters DISJOINT and
 * the content packs genuinely distinct — same-language sibling sites are the
 * network's highest doorway-classification risk.
 */
export const at: SiteConfig = {
  key: "at",
  domain: "osterreichfans.com",
  siteUrl: "https://osterreichfans.com",
  name: "ÖsterreichFans",
  wordmark: ["Österreich", "Fans"],
  live: true,

  locale: {
    lang: "de",
    hreflang: "de-AT",
    ogLocale: "de_AT",
    intl: "de-AT",
  },
  seo: { country: "Österreich", demonym: "österreichische" },
  currency: "EUR",
  timezone: "Europe/Vienna",
  addressCountry: "AT",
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

  ageGateStorageKey: "atf-age-verified",
};
