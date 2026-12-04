import type { SiteConfig } from "./types";

/**
 * Serbia — Latin-script Serbian.
 *
 * The domain is srbijafans.com, NOT serbiafans.com. This config named the
 * anglicised spelling, which was never registered — the purchase came in as
 * the Serbian one ("Srbija"). Routing the unregistered name would have failed
 * `wrangler deploy` with error 10082 (no such zone in the account) and taken
 * every already-live site's deploy down with it, the same landmine se/nz
 * carried before 7a0e677. The brand follows the domain, as it does for every
 * native-spelled sibling (HrvatskaFans, ČeskoFans, SverigeFans).
 */
export const rs: SiteConfig = {
  key: "rs",
  domain: "srbijafans.com",
  siteUrl: "https://srbijafans.com",
  name: "SrbijaFans",
  wordmark: ["Srbija", "Fans"],
  live: true,

  locale: {
    lang: "sr",
    hreflang: "sr-RS",
    ogLocale: "sr_RS",
    intl: "sr-Latn-RS",
  },
  seo: { country: "Srbija", demonym: "srpske" },
  currency: "RSD",
  timezone: "Europe/Belgrade",
  addressCountry: "RS",
  defaultCreatorLanguage: "SR",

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
    "/terms": "/uslovi-koriscenja",
    "/privacy": "/privatnost",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "rsf-age-verified",
};
