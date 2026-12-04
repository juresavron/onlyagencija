import type { SiteConfig } from "./types";

/**
 * Australia — English (en-AU), AUD. LIVE: 20 creators across Sydney,
 * Brisbane and the Gold Coast — the first tenant in the network to clear the
 * full DEPLOY.md launch bar (>=15 creators, >=3 cities) at launch time with
 * no exception and no grandfathering.
 *
 * SEO note: Australia shares a language with the gb/ie/sct/nz sites. Keep the
 * creator roster DISJOINT (an Australian creator lives here, nowhere else on
 * the network) and the content pack genuinely distinct — same-language
 * sibling sites are the network's highest doorway-classification risk.
 */
export const au: SiteConfig = {
  key: "au",
  domain: "australia-fans.com",
  siteUrl: "https://australia-fans.com",
  name: "AustraliaFans",
  wordmark: ["Australia", "Fans"],
  live: true,

  locale: {
    lang: "en",
    hreflang: "en-AU",
    ogLocale: "en_AU",
    intl: "en-AU",
  },
  seo: { country: "Australia", demonym: "Australian" },
  currency: "AUD",
  timezone: "Australia/Sydney",
  addressCountry: "AU",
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

  ageGateStorageKey: "auf-age-verified",
};
