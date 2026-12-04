// Lightweight typed i18n. Catalogs are plain TS modules (no runtime deps, no
// codegen) keyed by flat dot-path message ids. `en` is the source catalog;
// every other locale is typed as `Messages`, so a missing or extra key is a
// COMPILE error — catalog completeness is enforced by tsc, not by CI greps.
//
// Catalogs are keyed by SiteConfig.locale.lang. One catalog can serve a whole
// language cluster (de → Germany/Austria/Switzerland); where two countries
// need distinct voices in the same language, the tenant carries a full BCP 47
// tag as its lang ("es-MX") and gets its own catalog. Catalog strings are
// COUNTRY-NEUTRAL by contract (except el, which serves only Greece) — country
// flavor lives in per-tenant content packs.
//
// Interpolation is intentionally minimal: {name} placeholders via msg().
//
// LOADING: only `en` is statically imported — it is the source catalog, the
// admin-panel UI language and the never-fails fallback. The other 17 are
// loaded on demand via loadMessages(), because statically importing all of
// them put every language's full prose in the client bundle (all 16 catalogs
// plus all 20 content packs were ~73% of it — a UK visitor downloaded the
// Greek FAQ). One host serves exactly one tenant, so a single preload per
// environment is enough:
//   * server  — src/server.ts preloads the resolved tenant's catalog before
//               the handler runs, so every synchronous head()/render call
//               downstream is already warm.
//   * client  — src/client.tsx preloads it before hydrateRoot, so hydration
//               sees the same strings the server rendered.
// getMessages() stays SYNCHRONOUS (route head() functions cannot await), and
// falls back to `en` if a catalog was somehow never loaded.
import { en } from "./en";
import { shareModuleLoads } from "../lib/module-load";

export type MessageKey = keyof typeof en;
export type Messages = Record<MessageKey, string>;
export type Locale =
  | "en"
  | "el"
  | "de"
  | "es"
  | "es-MX"
  | "it"
  | "hr"
  | "sr"
  | "bs"
  | "fr"
  | "pl"
  | "nl"
  | "cs"
  | "da"
  | "fi"
  | "pt"
  | "nb"
  | "sv";

/** Lazy loaders — each becomes its own chunk, fetched only by its own tenant. */
const LOADERS: Record<Exclude<Locale, "en">, () => Promise<Messages>> = {
  el: () => import("./el").then((m) => m.el),
  de: () => import("./de").then((m) => m.de),
  es: () => import("./es").then((m) => m.es),
  "es-MX": () => import("./es-mx").then((m) => m.esMX),
  it: () => import("./it").then((m) => m.it),
  hr: () => import("./hr").then((m) => m.hr),
  sr: () => import("./sr").then((m) => m.sr),
  bs: () => import("./bs").then((m) => m.bs),
  fr: () => import("./fr").then((m) => m.fr),
  pl: () => import("./pl").then((m) => m.pl),
  nl: () => import("./nl").then((m) => m.nl),
  cs: () => import("./cs").then((m) => m.cs),
  da: () => import("./da").then((m) => m.da),
  fi: () => import("./fi").then((m) => m.fi),
  pt: () => import("./pt").then((m) => m.pt),
  nb: () => import("./nb").then((m) => m.nb),
  sv: () => import("./sv").then((m) => m.sv),
};

const CATALOGS: Partial<Record<Locale, Messages>> = { en };
const loadCatalog = shareModuleLoads<Messages>();

/**
 * Load and cache one language catalog. Idempotent and safe to call
 * concurrently. A failed load is logged and leaves `en` as the fallback
 * rather than throwing — a missing translation must never blank a page.
 */
export async function loadMessages(lang: string): Promise<void> {
  const key = lang as Locale;
  if (CATALOGS[key]) return;
  const loader = LOADERS[key as Exclude<Locale, "en">];
  if (!loader) return;
  try {
    CATALOGS[key] = await loadCatalog(key, loader);
  } catch (err) {
    console.error(`i18n: failed to load catalog "${lang}"`, err);
  }
}

/** Resolve the catalog for a tenant language; unknown languages fall back to en. */
export function getMessages(lang: string): Messages {
  return CATALOGS[lang as Locale] ?? en;
}

/**
 * Base interpolation params for a tenant — spread these into every msg()
 * call in route head() functions (useT() injects them automatically for
 * components). Structural type keeps this module dependency-free.
 */
export function tenantParams(t: {
  name: string;
  seo: { country: string; demonym: string; demonymSingular?: string };
}): Record<string, string> {
  return {
    site: t.name,
    country: t.seo.country,
    demonym: t.seo.demonym,
    demonymSingular: t.seo.demonymSingular ?? t.seo.demonym,
  };
}

/** Format a message with {placeholder} interpolation. */
export function msg(
  catalog: Messages,
  key: MessageKey,
  params?: Record<string, string | number>,
): string {
  const raw = catalog[key];
  if (!params) return raw;
  return raw.replace(/\{(\w+)\}/g, (m, p) =>
    p in params ? String(params[p]) : m,
  );
}
