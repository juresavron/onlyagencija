import type { SiteConfig } from "./types";

/**
 * Czech Republic — Czech (cs-CZ), CZK. Pre-live scaffold: domain not yet
 * attached in Cloudflare, roster empty. Slugs are Latin-ASCII (města -> mesta)
 * per the slug contract; pending native sign-off, immutable after launch.
 */
export const cz: SiteConfig = {
  key: "cz",
  domain: "ceskofans.com",
  siteUrl: "https://ceskofans.com",
  name: "ČeskoFans",
  wordmark: ["Česko", "Fans"],
  live: true,

  locale: {
    lang: "cs",
    hreflang: "cs-CZ",
    ogLocale: "cs_CZ",
    intl: "cs-CZ",
  },
  seo: { country: "Česko", demonym: "české" },
  currency: "CZK",
  timezone: "Europe/Prague",
  addressCountry: "CZ",
  defaultCreatorLanguage: "CS",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/modelky",
    "/cities": "/mesta",
    "/city": "/mesto",
    "/creator": "/modelka",
    "/category": "/kategorie",
    "/free": "/zdarma",
    "/new": "/nove",
    "/best": "/nejlepsi",
    "/add-profile": "/pridat-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/podminky",
    "/privacy": "/soukromi",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "czf-age-verified",
};
