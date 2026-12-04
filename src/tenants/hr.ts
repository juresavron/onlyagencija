import type { SiteConfig } from "./types";

/**
 * Croatia — HrvatskaFans, served from this network worker on hrvatskafans.com.
 *
 * Croatian feminine forms (kreatorica/kreatorice) and Croatian legal-page
 * vocabulary (uvjeti, not uslovi) deliberately differ from the rs/ba slug
 * sets.
 */
export const hr: SiteConfig = {
  key: "hr",
  domain: "hrvatskafans.com",
  siteUrl: "https://hrvatskafans.com",
  name: "HrvatskaFans",
  wordmark: ["Hrvatska", "Fans"],
  live: true,

  locale: {
    lang: "hr",
    hreflang: "hr-HR",
    ogLocale: "hr_HR",
    intl: "hr-HR",
  },
  seo: { country: "Hrvatska", demonym: "hrvatske" },
  currency: "EUR",
  timezone: "Europe/Zagreb",
  addressCountry: "HR",
  defaultCreatorLanguage: "HR",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/kreatorice",
    "/cities": "/gradovi",
    "/city": "/grad",
    "/creator": "/kreatorica",
    "/category": "/kategorija",
    "/free": "/besplatno",
    "/new": "/novo",
    "/best": "/najbolje",
    "/add-profile": "/dodaj-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/uvjeti-koristenja",
    "/privacy": "/privatnost",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "hrf-age-verified",
};
