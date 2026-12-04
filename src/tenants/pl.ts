import type { SiteConfig } from "./types";

/**
 * Poland — Polish (pl-PL), PLN. Pre-live scaffold: domain not yet attached in
 * Cloudflare, roster empty. Slugs are Latin-ASCII (prywatność -> prywatnosc)
 * per the slug contract; pending native sign-off, immutable after launch.
 */
export const pl: SiteConfig = {
  key: "pl",
  domain: "polskafans.com",
  siteUrl: "https://polskafans.com",
  name: "PolskaFans",
  wordmark: ["Polska", "Fans"],
  live: true,

  locale: {
    lang: "pl",
    hreflang: "pl-PL",
    ogLocale: "pl_PL",
    intl: "pl-PL",
  },
  seo: { country: "Polska", demonym: "polskie" },
  currency: "PLN",
  timezone: "Europe/Warsaw",
  addressCountry: "PL",
  defaultCreatorLanguage: "PL",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/modelki",
    "/cities": "/miasta",
    "/city": "/miasto",
    "/creator": "/modelka",
    "/category": "/kategoria",
    "/free": "/za-darmo",
    "/new": "/nowe",
    "/best": "/najlepsze",
    "/add-profile": "/dodaj-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/regulamin",
    "/privacy": "/prywatnosc",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "plf-age-verified",
};
