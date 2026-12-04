import type { SiteConfig } from "./types";

/**
 * Belgium — French (fr-BE), EUR. LIVE: 20 creators (18 nationwide, Bruxelles
 * and Liège with one each), launched 2026-07-28 at the owner's explicit
 * decision with two populated cities — the same shape dk, gb, gr and no
 * launched with. Recorded in the data gate's debt list; the floor only
 * ratchets up from here.
 *
 * Serves Brussels and Wallonia, so it reuses the French catalog (locale.lang
 * "fr") rather than carrying its own — the catalog is country-neutral by
 * contract, and Belgian flavour belongs in the content pack. Flanders is a
 * different language market and is deliberately out of scope here.
 *
 * routeSlugs are IDENTICAL to fr.ts on purpose: same language, same words, and
 * a French speaker crossing between the two sites should not have to learn a
 * second URL vocabulary. It also keeps the fr/be hreflang cluster's alternates
 * path-for-path comparable.
 *
 * SEO note: be shares a language with fr. Keep the creator roster DISJOINT (a
 * Belgian creator lives here, nowhere else on the network) and the content pack
 * genuinely distinct — same-language sibling sites are the network's highest
 * doorway-classification risk, and "France with the name swapped" is exactly
 * the failure mode to avoid.
 */
export const be: SiteConfig = {
  key: "be",
  domain: "belgique-fans.com",
  siteUrl: "https://belgique-fans.com",
  name: "BelgiqueFans",
  wordmark: ["Belgique", "Fans"],
  live: true,

  locale: {
    lang: "fr",
    hreflang: "fr-BE",
    ogLocale: "fr_BE",
    intl: "fr-BE",
  },
  seo: { country: "Belgique", demonym: "belges", demonymSingular: "belge" },
  currency: "EUR",
  timezone: "Europe/Brussels",
  addressCountry: "BE",
  defaultCreatorLanguage: "FR",

  themeColor: "#00AFF0",
  /** Shared network accent — blue (#00AFF0 → oklch hue 234.22). */
  themeTokens: { accentHue: 234.220658, accentChroma: 0.149191 },
  socials: {},

  // Identical to fr.ts — see the note above. Immutable after launch.
  routeSlugs: {
    "/": "/",
    "/creators": "/creatrices",
    "/cities": "/villes",
    "/city": "/ville",
    "/creator": "/creatrice",
    "/category": "/categorie",
    "/free": "/gratuit",
    "/new": "/nouvelles",
    "/best": "/meilleures",
    "/add-profile": "/ajouter-profil",
    "/faq": "/faq",
    "/contact": "/contact",
    "/terms": "/conditions",
    "/privacy": "/confidentialite",
    "/dmca": "/dmca",
  },

  ageGateStorageKey: "bef-age-verified",
};
