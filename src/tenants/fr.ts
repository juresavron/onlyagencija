import type { SiteConfig } from "./types";

/**
 * France — French (fr-FR), EUR. Live on france-fans.com (hyphenated, like the
 * uk-fans / mexico-fans / deutschland-fans siblings). Slugs immutable.
 */
export const fr: SiteConfig = {
  key: "fr",
  domain: "france-fans.com",
  siteUrl: "https://france-fans.com",
  name: "FranceFans",
  wordmark: ["France", "Fans"],
  live: true,

  locale: {
    lang: "fr",
    hreflang: "fr-FR",
    ogLocale: "fr_FR",
    intl: "fr-FR",
  },
  seo: {
    country: "France",
    demonym: "françaises",
    demonymSingular: "française",
  },
  currency: "EUR",
  timezone: "Europe/Paris",
  addressCountry: "FR",
  defaultCreatorLanguage: "FR",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/creatrices",
    "/cities": "/villes",
    "/city": "/ville",
    "/creator": "/creatrice",
    "/category": "/categorie",
    "/free": "/gratuit",
    "/new": "/nouvelles",
    "/best": "/meilleures",
    "/add-profile": "/ajouter-profil",
    "/faq": "/faq",
    "/contact": "/contact",
    "/terms": "/conditions",
    "/privacy": "/confidentialite",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "frf-age-verified",
};
