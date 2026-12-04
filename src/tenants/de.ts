import type { SiteConfig } from "./types";

/**
 * Germany — German-cluster lead tenant (shares the `de` catalog with at/ch).
 * Slugs use real German nouns; "Model/Models" are proper German words, which
 * keeps the creator pair unambiguous. Slugs pending native sign-off.
 */
export const de: SiteConfig = {
  key: "de",
  domain: "deutschland-fans.com",
  siteUrl: "https://deutschland-fans.com",
  name: "DeutschlandFans",
  wordmark: ["Deutschland", "Fans"],
  live: true,

  locale: {
    lang: "de",
    hreflang: "de-DE",
    ogLocale: "de_DE",
    intl: "de-DE",
  },
  seo: { country: "Deutschland", demonym: "deutsche" },
  currency: "EUR",
  timezone: "Europe/Berlin",
  addressCountry: "DE",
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

  ageGateStorageKey: "def-age-verified",
};
