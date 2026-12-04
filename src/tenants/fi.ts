import type { SiteConfig } from "./types";

/**
 * Finland — Finnish (fi-FI), EUR. Pre-live scaffold: domain not yet attached in
 * Cloudflare, roster empty. Slugs are Latin-ASCII (lisää -> lisaa) per the slug
 * contract; pending native sign-off, immutable after launch.
 */
export const fi: SiteConfig = {
  key: "fi",
  domain: "suomi-fans.com",
  siteUrl: "https://suomi-fans.com",
  name: "SuomiFans",
  wordmark: ["Suomi", "Fans"],
  live: true,

  locale: {
    lang: "fi",
    hreflang: "fi-FI",
    ogLocale: "fi_FI",
    intl: "fi-FI",
  },
  seo: { country: "Suomi", demonym: "suomalaiset" },
  currency: "EUR",
  timezone: "Europe/Helsinki",
  addressCountry: "FI",
  defaultCreatorLanguage: "FI",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/mallit",
    "/cities": "/kaupungit",
    "/city": "/kaupunki",
    "/creator": "/malli",
    "/category": "/kategoria",
    "/free": "/ilmainen",
    "/new": "/uudet",
    "/best": "/parhaat",
    "/add-profile": "/lisaa-profiili",
    "/faq": "/faq",
    "/contact": "/yhteystiedot",
    "/terms": "/ehdot",
    "/privacy": "/tietosuoja",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "fif-age-verified",
};
