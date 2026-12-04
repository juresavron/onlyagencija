import type { SiteConfig } from "./types";

/** Bosnia & Herzegovina — native "Bosna" spelling in the brand + domain
 *  (bosnafans.com). Slugs pending native sign-off; immutable after launch. */
export const ba: SiteConfig = {
  key: "ba",
  domain: "bosnafans.com",
  siteUrl: "https://bosnafans.com",
  name: "BosnaFans",
  wordmark: ["Bosna", "Fans"],
  live: true,

  locale: {
    lang: "bs",
    hreflang: "bs-BA",
    ogLocale: "bs_BA",
    intl: "bs-BA",
  },
  seo: { country: "Bosna i Hercegovina", demonym: "bosanske" },
  currency: "BAM",
  timezone: "Europe/Sarajevo",
  addressCountry: "BA",
  defaultCreatorLanguage: "BS",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/kreatorke",
    "/cities": "/gradovi",
    "/city": "/grad",
    "/creator": "/kreatorka",
    "/category": "/kategorija",
    "/free": "/besplatno",
    "/new": "/novo",
    "/best": "/najbolje",
    "/add-profile": "/dodaj-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/uslovi-koristenja",
    "/privacy": "/privatnost",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "baf-age-verified",
};
