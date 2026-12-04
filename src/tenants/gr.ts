import type { SiteConfig } from "./types";

/**
 * Greece — GreeceFans, the launch/pilot tenant, served from this network
 * worker on greecefans.com. Slugs are Latin-ASCII transliterations of the
 * Greek terms (δημιουργοί -> dimiourgoi) and are immutable now that the site
 * is live.
 */
export const gr: SiteConfig = {
  key: "gr",
  domain: "greecefans.com",
  siteUrl: "https://greecefans.com",
  name: "GreeceFans",
  wordmark: ["Greece", "Fans"],
  live: true,

  locale: {
    lang: "el",
    hreflang: "el-GR",
    ogLocale: "el_GR",
    intl: "el-GR",
  },
  seo: { country: "Ελλάδα", demonym: "Ελληνίδες" },
  currency: "EUR",
  timezone: "Europe/Athens",
  addressCountry: "GR",
  defaultCreatorLanguage: "EL",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/dimiourgoi",
    "/cities": "/poleis",
    "/city": "/poli",
    "/creator": "/dimiourgos",
    "/category": "/katigoria",
    "/free": "/dorean",
    "/new": "/nees",
    "/best": "/kalyteres",
    "/add-profile": "/prosthiki-profil",
    "/faq": "/faq",
    "/contact": "/epikoinonia",
    "/terms": "/oroi-chrisis",
    "/privacy": "/aporrito",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "grf-age-verified",
};
