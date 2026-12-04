import type { SiteConfig } from "./types";

/**
 * Mexico — Latin-American Spanish. locale.lang is the full BCP 47 tag
 * "es-MX" (valid as <html lang>) so getMessages() resolves the Mexican
 * catalog instead of the European `es` one — the two Spanish catalogs are
 * deliberately separate voices. Slug set matches Spain's (different domains,
 * so no cross-tenant ambiguity).
 */
export const mx: SiteConfig = {
  key: "mx",
  domain: "mexico-fans.com",
  siteUrl: "https://mexico-fans.com",
  name: "MexicoFans",
  wordmark: ["Mexico", "Fans"],
  live: true,

  locale: {
    lang: "es-MX",
    hreflang: "es-MX",
    ogLocale: "es_MX",
    intl: "es-MX",
  },
  seo: { country: "México", demonym: "mexicanas" },
  currency: "MXN",
  timezone: "America/Mexico_City",
  addressCountry: "MX",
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

  ageGateStorageKey: "mxf-age-verified",
};
