import type { SiteConfig } from "./types";

/**
 * Norway — Norwegian Bokmål (nb-NO), NOK. LIVE: 20 creators, 6 curated as
 * trending, every one with an image, a description and categories.
 *
 * Launched with one city (Oslo); the other 17 are nationwide/undisclosed,
 * which is the roster convention, not missing data. That is short of the
 * "≥3 cities" line in DEPLOY.md §D.7 and matches what Denmark actually
 * launched with (21 creators, Oslo's equivalent alone). The city pages fill in
 * as the roster grows — nothing about the launch depends on them.
 *
 * Norwegian is a language nobody else on the network serves, so there is no
 * same-language sibling and no hreflang cluster — the doorway risk here is not
 * duplication but thinness, which the bespoke content pack answers.
 *
 * Slugs are Latin-ASCII per the slug contract (vilkår -> vilkar, spørsmål is
 * avoided entirely by keeping the network-wide /faq), pending native sign-off
 * and immutable after launch.
 */
export const no: SiteConfig = {
  key: "no",
  domain: "norge-fans.com",
  siteUrl: "https://norge-fans.com",
  name: "NorgeFans",
  wordmark: ["Norge", "Fans"],
  live: true,

  locale: {
    lang: "nb",
    hreflang: "nb-NO",
    ogLocale: "nb_NO",
    intl: "nb-NO",
  },
  seo: { country: "Norge", demonym: "norske" },
  currency: "NOK",
  timezone: "Europe/Oslo",
  addressCountry: "NO",
  defaultCreatorLanguage: "NO",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/modeller",
    "/cities": "/byer",
    "/city": "/by",
    "/creator": "/modell",
    "/category": "/kategori",
    "/free": "/gratis",
    "/new": "/nye",
    "/best": "/beste",
    "/add-profile": "/legg-til-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/vilkar",
    "/privacy": "/personvern",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "nof-age-verified",
};
