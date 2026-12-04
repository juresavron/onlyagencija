import type { SiteConfig } from "./types";

/**
 * Spain — European Spanish (`es` catalog; hreflang es-ES). Slugs are
 * Latin-ASCII (añadir -> anadir) per the slug contract; pending native
 * sign-off, immutable after launch.
 */
export const es: SiteConfig = {
  key: "es",
  domain: "espanolafans.com",
  siteUrl: "https://espanolafans.com",
  name: "EspañolaFans",
  wordmark: ["Española", "Fans"],
  live: true,

  locale: {
    lang: "es",
    hreflang: "es-ES",
    ogLocale: "es_ES",
    intl: "es-ES",
  },
  seo: { country: "España", demonym: "españolas" },
  currency: "EUR",
  timezone: "Europe/Madrid",
  addressCountry: "ES",
  defaultCreatorLanguage: "ES",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/creadoras",
    "/cities": "/ciudades",
    "/city": "/ciudad",
    "/creator": "/creadora",
    "/category": "/categoria",
    "/free": "/gratis",
    "/new": "/nuevas",
    "/best": "/mejores",
    "/add-profile": "/anadir-perfil",
    "/faq": "/faq",
    "/contact": "/contacto",
    "/terms": "/terminos",
    "/privacy": "/privacidad",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "esf-age-verified",
};
