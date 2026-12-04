// Per-tenant long-form content packs. Everything too long (or too
// tenant-specific) for the message catalogs lives here: the homepage SEO
// intro, FAQ Q&A, legal body prose and per-city scene copy. One pack per
// tenant, keyed by SiteConfig.key — adding a country means adding one pack.
//
// Practical guidance is translated consistently across sites. A country's
// value comes from its actual roster and disclosed locations, not invented
// market narratives or cosmetic rewrites of the same paragraph. City prose
// receives facts from the displayed list; it must not invent coverage,
// typical prices, creator behaviour or a weekly review history.
//
// LOADING: packs are loaded on demand, one chunk per tenant. Importing all 25
// statically shipped every country's prose to every visitor (catalogs +
// packs were ~73% of the client bundle). One host serves exactly one tenant,
// so a single preload per environment is enough — src/server.ts warms the
// resolved tenant before the handler runs, src/client.tsx before hydration.
// getContent() stays SYNCHRONOUS because route head() functions cannot await.
import type { ComponentType } from "react";
import type { CitySceneFacts } from "./city-facts";
import { shareModuleLoads } from "../../lib/module-load";

export type FaqItem = { q: string; a: string };

export type CityScene = {
  /** Heading for the per-city "scene in {city}" section. */
  title: (city: string) => string;
  /** Body paragraph; city names interpolate in nominative (case-safe). */
  body: (city: string, siteName: string, facts?: CitySceneFacts) => string;
};

export type ContentPack = {
  /** Homepage long-form SEO intro — bare <p> elements, wrapped by the caller. */
  homeIntro: ComponentType;
  /** FAQ Q&A as plain strings — feeds both the accordion and FAQPage JSON-LD. */
  faq: FaqItem[];
  /** Terms-of-use body prose (includes its own section layout). */
  termsBody: ComponentType;
  /** Privacy-policy body prose (includes its own section layout). */
  privacyBody: ComponentType;
  /** DMCA / content-report body prose. */
  dmcaBody: ComponentType;
  /** Per-city long-form prose for city detail pages. */
  cityScene: CityScene;
  /**
   * When the legal prose was last materially edited, as an ISO month
   * ("2026-07"). Editorial, not mechanical: bump it when the content
   * actually changes — it must never be derived from the clock.
   */
  lastUpdated: string;
};

const scene = (m: {
  cityShortSceneTitle: (city: string) => string;
  cityShortSceneBody: (
    city: string,
    siteName: string,
    facts?: CitySceneFacts,
  ) => string;
}): CityScene => ({ title: m.cityShortSceneTitle, body: m.cityShortSceneBody });

const LOADERS: Record<string, () => Promise<ContentPack>> = {
  gr: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./gr/home-intro"),
      import("./gr/faq"),
      import("./gr/terms"),
      import("./gr/privacy"),
      import("./gr/dmca"),
      import("./gr/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroGr,
      faq: faq.faqGr,
      termsBody: terms.TermsBodyGr,
      privacyBody: privacy.PrivacyBodyGr,
      dmcaBody: dmca.DmcaBodyGr,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  ba: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./ba/home-intro"),
      import("./ba/faq"),
      import("./ba/terms"),
      import("./ba/privacy"),
      import("./ba/dmca"),
      import("./ba/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroBa,
      faq: faq.faqBa,
      termsBody: terms.TermsBodyBa,
      privacyBody: privacy.PrivacyBodyBa,
      dmcaBody: dmca.DmcaBodyBa,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  rs: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./rs/home-intro"),
      import("./rs/faq"),
      import("./rs/terms"),
      import("./rs/privacy"),
      import("./rs/dmca"),
      import("./rs/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroRs,
      faq: faq.faqRs,
      termsBody: terms.TermsBodyRs,
      privacyBody: privacy.PrivacyBodyRs,
      dmcaBody: dmca.DmcaBodyRs,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  hr: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./hr/home-intro"),
      import("./hr/faq"),
      import("./hr/terms"),
      import("./hr/privacy"),
      import("./hr/dmca"),
      import("./hr/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroHr,
      faq: faq.faqHr,
      termsBody: terms.TermsBodyHr,
      privacyBody: privacy.PrivacyBodyHr,
      dmcaBody: dmca.DmcaBodyHr,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  it: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./it/home-intro"),
      import("./it/faq"),
      import("./it/terms"),
      import("./it/privacy"),
      import("./it/dmca"),
      import("./it/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroIt,
      faq: faq.faqIt,
      termsBody: terms.TermsBodyIt,
      privacyBody: privacy.PrivacyBodyIt,
      dmcaBody: dmca.DmcaBodyIt,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  gb: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./gb/home-intro"),
      import("./gb/faq"),
      import("./gb/terms"),
      import("./gb/privacy"),
      import("./gb/dmca"),
      import("./gb/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroGb,
      faq: faq.faqGb,
      termsBody: terms.TermsBodyGb,
      privacyBody: privacy.PrivacyBodyGb,
      dmcaBody: dmca.DmcaBodyGb,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  ie: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./ie/home-intro"),
      import("./ie/faq"),
      import("./ie/terms"),
      import("./ie/privacy"),
      import("./ie/dmca"),
      import("./ie/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroIe,
      faq: faq.faqIe,
      termsBody: terms.TermsBodyIe,
      privacyBody: privacy.PrivacyBodyIe,
      dmcaBody: dmca.DmcaBodyIe,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  sct: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./sct/home-intro"),
      import("./sct/faq"),
      import("./sct/terms"),
      import("./sct/privacy"),
      import("./sct/dmca"),
      import("./sct/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroSct,
      faq: faq.faqSct,
      termsBody: terms.TermsBodySct,
      privacyBody: privacy.PrivacyBodySct,
      dmcaBody: dmca.DmcaBodySct,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  de: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./de/home-intro"),
      import("./de/faq"),
      import("./de/terms"),
      import("./de/privacy"),
      import("./de/dmca"),
      import("./de/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroDe,
      faq: faq.faqDe,
      termsBody: terms.TermsBodyDe,
      privacyBody: privacy.PrivacyBodyDe,
      dmcaBody: dmca.DmcaBodyDe,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  at: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./at/home-intro"),
      import("./at/faq"),
      import("./at/terms"),
      import("./at/privacy"),
      import("./at/dmca"),
      import("./at/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroAt,
      faq: faq.faqAt,
      termsBody: terms.TermsBodyAt,
      privacyBody: privacy.PrivacyBodyAt,
      dmcaBody: dmca.DmcaBodyAt,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  ch: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./ch/home-intro"),
      import("./ch/faq"),
      import("./ch/terms"),
      import("./ch/privacy"),
      import("./ch/dmca"),
      import("./ch/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroCh,
      faq: faq.faqCh,
      termsBody: terms.TermsBodyCh,
      privacyBody: privacy.PrivacyBodyCh,
      dmcaBody: dmca.DmcaBodyCh,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  es: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./es/home-intro"),
      import("./es/faq"),
      import("./es/terms"),
      import("./es/privacy"),
      import("./es/dmca"),
      import("./es/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroEs,
      faq: faq.faqEs,
      termsBody: terms.TermsBodyEs,
      privacyBody: privacy.PrivacyBodyEs,
      dmcaBody: dmca.DmcaBodyEs,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  mx: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./mx/home-intro"),
      import("./mx/faq"),
      import("./mx/terms"),
      import("./mx/privacy"),
      import("./mx/dmca"),
      import("./mx/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroMx,
      faq: faq.faqMx,
      termsBody: terms.TermsBodyMx,
      privacyBody: privacy.PrivacyBodyMx,
      dmcaBody: dmca.DmcaBodyMx,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  fr: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./fr/home-intro"),
      import("./fr/faq"),
      import("./fr/terms"),
      import("./fr/privacy"),
      import("./fr/dmca"),
      import("./fr/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroFr,
      faq: faq.faqFr,
      termsBody: terms.TermsBodyFr,
      privacyBody: privacy.PrivacyBodyFr,
      dmcaBody: dmca.DmcaBodyFr,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  pl: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./pl/home-intro"),
      import("./pl/faq"),
      import("./pl/terms"),
      import("./pl/privacy"),
      import("./pl/dmca"),
      import("./pl/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroPl,
      faq: faq.faqPl,
      termsBody: terms.TermsBodyPl,
      privacyBody: privacy.PrivacyBodyPl,
      dmcaBody: dmca.DmcaBodyPl,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  nl: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./nl/home-intro"),
      import("./nl/faq"),
      import("./nl/terms"),
      import("./nl/privacy"),
      import("./nl/dmca"),
      import("./nl/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroNl,
      faq: faq.faqNl,
      termsBody: terms.TermsBodyNl,
      privacyBody: privacy.PrivacyBodyNl,
      dmcaBody: dmca.DmcaBodyNl,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  cz: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./cz/home-intro"),
      import("./cz/faq"),
      import("./cz/terms"),
      import("./cz/privacy"),
      import("./cz/dmca"),
      import("./cz/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroCz,
      faq: faq.faqCz,
      termsBody: terms.TermsBodyCz,
      privacyBody: privacy.PrivacyBodyCz,
      dmcaBody: dmca.DmcaBodyCz,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  dk: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./dk/home-intro"),
      import("./dk/faq"),
      import("./dk/terms"),
      import("./dk/privacy"),
      import("./dk/dmca"),
      import("./dk/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroDk,
      faq: faq.faqDk,
      termsBody: terms.TermsBodyDk,
      privacyBody: privacy.PrivacyBodyDk,
      dmcaBody: dmca.DmcaBodyDk,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  fi: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./fi/home-intro"),
      import("./fi/faq"),
      import("./fi/terms"),
      import("./fi/privacy"),
      import("./fi/dmca"),
      import("./fi/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroFi,
      faq: faq.faqFi,
      termsBody: terms.TermsBodyFi,
      privacyBody: privacy.PrivacyBodyFi,
      dmcaBody: dmca.DmcaBodyFi,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  pt: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./pt/home-intro"),
      import("./pt/faq"),
      import("./pt/terms"),
      import("./pt/privacy"),
      import("./pt/dmca"),
      import("./pt/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroPt,
      faq: faq.faqPt,
      termsBody: terms.TermsBodyPt,
      privacyBody: privacy.PrivacyBodyPt,
      dmcaBody: dmca.DmcaBodyPt,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  au: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./au/home-intro"),
      import("./au/faq"),
      import("./au/terms"),
      import("./au/privacy"),
      import("./au/dmca"),
      import("./au/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroAu,
      faq: faq.faqAu,
      termsBody: terms.TermsBodyAu,
      privacyBody: privacy.PrivacyBodyAu,
      dmcaBody: dmca.DmcaBodyAu,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  nz: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./nz/home-intro"),
      import("./nz/faq"),
      import("./nz/terms"),
      import("./nz/privacy"),
      import("./nz/dmca"),
      import("./nz/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroNz,
      faq: faq.faqNz,
      termsBody: terms.TermsBodyNz,
      privacyBody: privacy.PrivacyBodyNz,
      dmcaBody: dmca.DmcaBodyNz,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  no: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./no/home-intro"),
      import("./no/faq"),
      import("./no/terms"),
      import("./no/privacy"),
      import("./no/dmca"),
      import("./no/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroNo,
      faq: faq.faqNo,
      termsBody: terms.TermsBodyNo,
      privacyBody: privacy.PrivacyBodyNo,
      dmcaBody: dmca.DmcaBodyNo,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  se: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./se/home-intro"),
      import("./se/faq"),
      import("./se/terms"),
      import("./se/privacy"),
      import("./se/dmca"),
      import("./se/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroSe,
      faq: faq.faqSe,
      termsBody: terms.TermsBodySe,
      privacyBody: privacy.PrivacyBodySe,
      dmcaBody: dmca.DmcaBodySe,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
  be: async () => {
    const [home, faq, terms, privacy, dmca, city] = await Promise.all([
      import("./be/home-intro"),
      import("./be/faq"),
      import("./be/terms"),
      import("./be/privacy"),
      import("./be/dmca"),
      import("./be/city-copy"),
    ]);
    return {
      homeIntro: home.HomeIntroBe,
      faq: faq.faqBe,
      termsBody: terms.TermsBodyBe,
      privacyBody: privacy.PrivacyBodyBe,
      dmcaBody: dmca.DmcaBodyBe,
      cityScene: scene(city),
      lastUpdated: "2026-07",
    };
  },
};

const PACKS: Record<string, ContentPack> = {};
const loadPack = shareModuleLoads<ContentPack>();

/**
 * Load and cache one tenant's content pack. Idempotent; safe to call
 * concurrently. Unlike getContent this is async — call it once per
 * environment for the resolved tenant (server.ts / client.tsx).
 */
export async function loadContent(tenantKey: string): Promise<void> {
  if (PACKS[tenantKey]) return;
  const loader = LOADERS[tenantKey];
  if (!loader) throw new Error(`No content pack for tenant "${tenantKey}"`);
  PACKS[tenantKey] = await loadPack(tenantKey, loader);
}

/** Whether a tenant key has a registered pack (no loading required). */
export function hasContent(tenantKey: string): boolean {
  return tenantKey in LOADERS;
}

/**
 * The content pack for a tenant key. Throws for unknown keys — a tenant in
 * TENANTS without a content pack is a build-out bug that must fail loudly,
 * never silently render another country's prose. Also throws if the pack was
 * never preloaded, which is a wiring bug in the entry that should surface
 * immediately rather than render a blank section.
 */
export function getContent(tenantKey: string): ContentPack {
  const pack = PACKS[tenantKey];
  if (!pack) {
    if (!LOADERS[tenantKey])
      throw new Error(`No content pack for tenant "${tenantKey}"`);
    throw new Error(
      `Content pack for "${tenantKey}" was not preloaded — call loadContent() in the entry`,
    );
  }
  return pack;
}
