import type { SiteConfig } from "./types";

/**
 * Italy. Note the cities/city pair: Italian "città" is invariant
 * (singular = plural), so the index uses "/le-citta" to keep the slug map
 * unambiguous while city detail pages keep the SEO-primary "/citta/$city".
 */
export const it: SiteConfig = {
  key: "it",
  domain: "italiafans.com",
  siteUrl: "https://italiafans.com",
  name: "ItaliaFans",
  wordmark: ["Italia", "Fans"],
  live: true,

  locale: {
    lang: "it",
    hreflang: "it-IT",
    ogLocale: "it_IT",
    intl: "it-IT",
  },
  seo: { country: "Italia", demonym: "italiane", demonymSingular: "italiana" },
  currency: "EUR",
  timezone: "Europe/Rome",
  addressCountry: "IT",
  defaultCreatorLanguage: "IT",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/creatrici",
    "/cities": "/le-citta",
    "/city": "/citta",
    "/creator": "/creatrice",
    "/category": "/categoria",
    "/free": "/gratis",
    "/new": "/nuove",
    "/best": "/migliori",
    "/add-profile": "/aggiungi-profilo",
    "/faq": "/faq",
    "/contact": "/contatti",
    "/terms": "/termini",
    "/privacy": "/privacy",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "itf-age-verified",
};
