import type { SiteConfig } from "./types";

/** United Kingdom — English, identity slug map. */
export const gb: SiteConfig = {
  key: "gb",
  domain: "uk-fans.com",
  siteUrl: "https://uk-fans.com",
  name: "UKFans",
  wordmark: ["UK", "Fans"],
  live: true,

  locale: {
    lang: "en",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    intl: "en-GB",
  },
  seo: { country: "UK", demonym: "British" },
  currency: "GBP",
  timezone: "Europe/London",
  addressCountry: "GB",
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

  ageGateStorageKey: "gbf-age-verified",
};
