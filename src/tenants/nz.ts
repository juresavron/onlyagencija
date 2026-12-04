import type { SiteConfig } from "./types";

/**
 * New Zealand — English (en-NZ), NZD. LIVE: 20 creators, Auckland and
 * Wellington populated (both with bespoke pack prose), launched 2026-07-29 at
 * the owner's explicit decision with two cities — the same recorded-exception
 * shape as Belgium; the data-gate floor only ratchets up from here. The zone
 * went Active once the registrar's nameservers were switched to Cloudflare's.
 *
 * The domain is newzealandfans.com, NOT newzealand-fans.com. This config named
 * the hyphenated spelling, which was never registered — routing it would have
 * failed the deploy with error 10082 (no such zone in the account) and taken
 * every already-live site's deploy down with it.
 *
 * SEO note: New Zealand shares a language with the gb/ie/sct/au sites. Keep
 * the creator roster DISJOINT (a Kiwi creator lives here, nowhere else on the
 * network) and the content pack genuinely distinct — same-language sibling
 * sites are the network's highest doorway-classification risk.
 */
export const nz: SiteConfig = {
  key: "nz",
  domain: "newzealandfans.com",
  siteUrl: "https://newzealandfans.com",
  name: "NewZealandFans",
  wordmark: ["NewZealand", "Fans"],
  live: true,

  locale: {
    lang: "en",
    hreflang: "en-NZ",
    ogLocale: "en_NZ",
    intl: "en-NZ",
  },
  seo: { country: "New Zealand", demonym: "Kiwi" },
  currency: "NZD",
  timezone: "Pacific/Auckland",
  addressCountry: "NZ",
  defaultCreatorLanguage: "EN",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/creators",
    "/cities": "/cities",
    "/city": "/city",
    "/creator": "/creator",
    "/category": "/category",
    "/free": "/free",
    "/new": "/new",
    "/best": "/best",
    "/add-profile": "/add-profile",
    "/faq": "/faq",
    "/contact": "/contact",
    "/terms": "/terms",
    "/privacy": "/privacy",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "nzf-age-verified",
};
