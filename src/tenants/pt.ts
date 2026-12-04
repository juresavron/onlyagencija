import type { SiteConfig } from "./types";

/**
 * Portugal — European Portuguese (pt-PT), EUR. Pre-live scaffold: domain not
 * yet attached in Cloudflare, roster empty. Slugs pending native sign-off;
 * immutable after launch.
 */
export const pt: SiteConfig = {
  key: "pt",
  domain: "portugal-fans.com",
  siteUrl: "https://portugal-fans.com",
  name: "PortugalFans",
  wordmark: ["Portugal", "Fans"],
  live: true,

  locale: {
    lang: "pt",
    hreflang: "pt-PT",
    ogLocale: "pt_PT",
    intl: "pt-PT",
  },
  seo: {
    country: "Portugal",
    demonym: "portuguesas",
    demonymSingular: "portuguesa",
  },
  currency: "EUR",
  timezone: "Europe/Lisbon",
  addressCountry: "PT",
  defaultCreatorLanguage: "PT",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/criadoras",
    "/cities": "/cidades",
    "/city": "/cidade",
    "/creator": "/criadora",
    "/category": "/categoria",
    "/free": "/gratis",
    "/new": "/novas",
    "/best": "/melhores",
    "/add-profile": "/adicionar-perfil",
    "/faq": "/faq",
    "/contact": "/contacto",
    "/terms": "/termos",
    "/privacy": "/privacidade",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "ptf-age-verified",
};
