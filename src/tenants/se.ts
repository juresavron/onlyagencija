import type { SiteConfig } from "./types";

/**
 * Sweden — Swedish (sv-SE), SEK. LIVE: 13 creators across 3 cities
 * (Stockholm, Västerås, Norrköping), 4 curated as trending, every one with an
 * image, a description and categories.
 *
 * 13 is two under the "≥15 creators" line in DEPLOY.md §D.7 — a deliberate
 * call, not an oversight. It clears the harder half of that gate (3 cities,
 * which Denmark, Greece and the UK still do not) and sits above what Spain
 * (14), Croatia (9) and Bosnia (4) launched with. Worth revisiting if the
 * roster stops growing.
 *
 * The domain is sverigefans.com, NOT sverige-fans.com. This config named the
 * hyphenated spelling, which was never registered — routing it would have
 * failed the deploy with error 10082 (no such zone in the account) and taken
 * every already-live site's deploy down with it.
 *
 * Swedish is served by no other tenant, so there is no same-language sibling
 * and no hreflang cluster. Norway sits next door but in a different language
 * with a disjoint roster — the two packs must stay editorially independent,
 * not Nordic boilerplate with the country token swapped.
 *
 * Slugs are Latin-ASCII per the slug contract (städer -> stader, bästa ->
 * basta, lägg till -> lagg-till), pending native sign-off and immutable after
 * launch.
 */
export const se: SiteConfig = {
  key: "se",
  domain: "sverigefans.com",
  siteUrl: "https://sverigefans.com",
  name: "SverigeFans",
  wordmark: ["Sverige", "Fans"],
  live: true,

  locale: {
    lang: "sv",
    hreflang: "sv-SE",
    ogLocale: "sv_SE",
    intl: "sv-SE",
  },
  seo: { country: "Sverige", demonym: "svenska" },
  currency: "SEK",
  timezone: "Europe/Stockholm",
  addressCountry: "SE",
  defaultCreatorLanguage: "SV",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  routeSlugs: {
    "/": "/",
    "/creators": "/modeller",
    "/cities": "/stader",
    "/city": "/stad",
    "/creator": "/modell",
    "/category": "/kategori",
    "/free": "/gratis",
    "/new": "/nya",
    "/best": "/basta",
    "/add-profile": "/lagg-till-profil",
    "/faq": "/faq",
    "/contact": "/kontakt",
    "/terms": "/villkor",
    "/privacy": "/integritet",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "sef-age-verified",
};
