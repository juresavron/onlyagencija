import type { SiteConfig } from "./types";

/**
 * Scotland — English (en-GB), GBP. No ISO country code of its own; key uses
 * the GB-SCT subdivision code and addressCountry stays GB for schema.org.
 *
 * SEO note: Scotland overlaps the UK site's market and language. Keep the
 * creator rosters DISJOINT (a Scottish creator lives here, not on ukfans)
 * and the content packs genuinely distinct — same-language sibling sites are
 * the network's highest doorway-classification risk.
 */
export const sct: SiteConfig = {
  key: "sct",
  domain: "scotlandfans.com",
  siteUrl: "https://scotlandfans.com",
  name: "ScotlandFans",
  wordmark: ["Scotland", "Fans"],
  live: true,

  locale: {
    lang: "en",
    hreflang: "en-GB",
    ogLocale: "en_GB",
    intl: "en-GB",
  },
  seo: { country: "Scotland", demonym: "Scottish" },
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

  ageGateStorageKey: "sctf-age-verified",
};
