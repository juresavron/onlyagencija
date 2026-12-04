import type { SiteConfig } from "./types";

/** Ireland — English (en-IE), EUR. */
export const ie: SiteConfig = {
  key: "ie",
  domain: "irelandfans.com",
  siteUrl: "https://irelandfans.com",
  name: "IrelandFans",
  wordmark: ["Ireland", "Fans"],
  live: true,

  locale: {
    lang: "en",
    hreflang: "en-IE",
    ogLocale: "en_IE",
    intl: "en-IE",
  },
  seo: { country: "Ireland", demonym: "Irish" },
  currency: "EUR",
  timezone: "Europe/Dublin",
  addressCountry: "IE",
  defaultCreatorLanguage: "EN",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/creators",
    "/cities": "/cities",
    "/city": "/city",
    "/creator": "/creator",
    "/category": "/category",
    "/free": "/free",
    "/new": "/new",
    "/best": "/best",
    "/add-profile": "/add-profile",
    "/faq": "/faq",
    "/contact": "/contact",
    "/terms": "/terms",
    "/privacy": "/privacy",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "ief-age-verified",
};
