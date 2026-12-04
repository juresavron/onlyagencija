import type { SiteConfig } from "./types";

/**
 * Netherlands — Dutch (nl-NL), EUR. Pre-live scaffold: domain not yet attached
 * in Cloudflare, roster empty. Slugs pending native sign-off; immutable after
 * launch.
 */
export const nl: SiteConfig = {
  key: "nl",
  domain: "nederlandfans.com",
  siteUrl: "https://nederlandfans.com",
  name: "NederlandFans",
  wordmark: ["Nederland", "Fans"],
  live: true,

  locale: {
    lang: "nl",
    hreflang: "nl-NL",
    ogLocale: "nl_NL",
    intl: "nl-NL",
  },
  seo: { country: "Nederland", demonym: "Nederlandse" },
  currency: "EUR",
  timezone: "Europe/Amsterdam",
  addressCountry: "NL",
  defaultCreatorLanguage: "NL",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/modellen",
    "/cities": "/steden",
    "/city": "/stad",
    "/creator": "/model",
    "/category": "/categorie",
    "/free": "/gratis",
    "/new": "/nieuw",
    "/best": "/beste",
    "/add-profile": "/profiel-toevoegen",
    "/faq": "/faq",
    "/contact": "/contact",
    "/terms": "/voorwaarden",
    "/privacy": "/privacy",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "nlf-age-verified",
};
