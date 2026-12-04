import type { SiteConfig } from "./types";

/**
 * Denmark — Danish (da-DK), DKK. LIVE. Slugs are Latin-ASCII (vilkår ->
 * vilkar) per the slug contract; pending native sign-off, immutable after
 * launch.
 */
export const dk: SiteConfig = {
  key: "dk",
  domain: "danmarkfans.com",
  siteUrl: "https://danmarkfans.com",
  name: "DanmarkFans",
  wordmark: ["Danmark", "Fans"],
  live: true,

  locale: {
    lang: "da",
    hreflang: "da-DK",
    ogLocale: "da_DK",
    intl: "da-DK",
  },
  seo: { country: "Danmark", demonym: "danske" },
  currency: "DKK",
  timezone: "Europe/Copenhagen",
  addressCountry: "DK",
  defaultCreatorLanguage: "DA",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/modeller",
    "/cities": "/byer",
    "/city": "/by",
    "/creator": "/model",
    "/category": "/kategori",
    "/free": "/gratis",
    "/new": "/nye",
    "/best": "/bedste",
    "/add-profile": "/tilfoj-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/vilkar",
    "/privacy": "/privatliv",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "dkf-age-verified",
};
