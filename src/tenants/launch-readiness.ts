// Executable launch-readiness invariants for every tenant.
//
// DEPLOY.md describes the launch preconditions in prose. This module turns the
// machine-checkable *config* ones into code, so a misconfigured country cannot
// ship. Two invariant classes are already enforced elsewhere and are NOT
// re-checked here:
//   - i18n catalog completeness — a compile error (Messages type), see i18n.
//   - routeSlugs *completeness* — a compile error (Record<InternalRouteKey>).
// This module covers the config invariants the type system cannot express
// (ASCII/unique slugs, brand↔URL consistency, naming conventions, theme
// bounds, content-pack presence) plus cross-tenant uniqueness.
//
// Runtime *data* invariants (creator counts, no empty/duplicate slugs,
// taxonomy coverage, code-live ↔ db-is_live sync) are enforced by DB
// constraints and by the data gate in ./data-gate.ts, which needs a Supabase
// connection: its test skips without SUPABASE_SERVICE_ROLE_KEY, so it is inert
// locally and real in CI, where the deploy workflow passes the secret in.
//
// That module is new. This comment previously described it as already existing
// and enforcing these thresholds in CI — it did not exist at all, no workflow
// step read a creators row, and the vitest step had no credentials. The
// thresholds went unchecked long enough for 13 of 21 live sites to fall below
// them, which is why data-gate.ts starts life with a grandfathered debt list.
//
// Run locally with `npm test`; wired into the deploy workflow so a broken
// tenant fails CI before the worker is built.

import type { SiteConfig } from "./types";
import { hasContent } from "./content";

// Localized public slug: a single leading "/" then Latin-ASCII path chars only.
// Non-Latin scripts must be transliterated (immutable after launch), so a Greek
// or Cyrillic slug is a launch bug, not a valid value.
const ASCII_SLUG_RE = /^\/[a-z0-9\-/]*$/;

/**
 * Config invariants for one tenant. Returns human-readable violation strings
 * (empty array = ready). `mapKey` is the key this tenant is registered under in
 * the TENANTS map, checked against the tenant's own `key`.
 */
export function checkTenantConfig(t: SiteConfig, mapKey: string): string[] {
  const errs: string[] = [];
  const fail = (m: string) => errs.push(`[${t.key || mapKey}] ${m}`);

  // ---- Identity / brand ↔ URL consistency -------------------------------
  if (t.key !== mapKey)
    fail(`key "${t.key}" does not match its TENANTS map key "${mapKey}"`);
  if (!t.domain) fail("domain is empty");
  if (t.siteUrl !== `https://${t.domain}`)
    fail(`siteUrl "${t.siteUrl}" must be "https://${t.domain}"`);
  if (!t.name) fail("name is empty");
  if (!t.wordmark?.[0] || !t.wordmark?.[1])
    fail("wordmark must be [prefix, accent] with both parts non-empty");

  // ---- Locale + SEO tokens ---------------------------------------------
  for (const k of ["lang", "hreflang", "ogLocale", "intl"] as const)
    if (!t.locale?.[k]) fail(`locale.${k} is empty`);
  if (!t.seo?.country) fail("seo.country is empty");
  if (!t.seo?.demonym) fail("seo.demonym is empty");
  for (const k of [
    "currency",
    "timezone",
    "addressCountry",
    "defaultCreatorLanguage",
  ] as const)
    if (!t[k]) fail(`${k} is empty`);

  // ---- routeSlugs: Latin-ASCII, root-anchored, unique -------------------
  const counts = new Map<string, number>();
  for (const [key, slug] of Object.entries(t.routeSlugs)) {
    if (!slug.startsWith("/"))
      fail(`routeSlug for "${key}" ("${slug}") must start with "/"`);
    if (!ASCII_SLUG_RE.test(slug))
      fail(
        `routeSlug for "${key}" ("${slug}") must be Latin-ASCII — transliterate non-Latin scripts`,
      );
    counts.set(slug, (counts.get(slug) ?? 0) + 1);
  }
  for (const [slug, n] of counts)
    if (n > 1) fail(`routeSlug "${slug}" is used ${n}× — slugs must be unique`);

  // ---- Age-gate key convention -----------------------------------------
  // "<key>f-age-verified" — per-tenant so a shared device never leaks the 18+
  // confirmation across countries.
  const expectedAgeKey = `${t.key}f-age-verified`;
  if (t.ageGateStorageKey !== expectedAgeKey)
    fail(
      `ageGateStorageKey "${t.ageGateStorageKey}" must be "${expectedAgeKey}" (convention)`,
    );

  // ---- Theme tokens (design-system contract) ---------------------------
  const hue = t.themeTokens?.accentHue;
  const chroma = t.themeTokens?.accentChroma;
  if (typeof hue !== "number" || hue < 0 || hue > 360)
    fail(`themeTokens.accentHue ${hue} must be 0–360`);
  if (typeof chroma !== "number" || chroma < 0.09 || chroma > 0.16)
    fail(`themeTokens.accentChroma ${chroma} must be within 0.09–0.16`);

  // ---- Content pack presence -------------------------------------------
  // A tenant in TENANTS with no registered pack is a build-out bug that must
  // fail loudly rather than silently render another country's prose. This
  // checks REGISTRATION, not loaded state — packs load on demand per tenant.
  if (!hasContent(t.key)) fail(`content pack missing for tenant "${t.key}"`);

  return errs;
}

/**
 * Validate every tenant plus cross-tenant uniqueness (domain, age-gate key).
 * Returns all violations across the network (empty = every tenant is
 * config-ready).
 */
export function checkAllTenants(tenants: Record<string, SiteConfig>): string[] {
  const errs: string[] = [];
  const domainOwner = new Map<string, string>();
  const ageKeyOwner = new Map<string, string>();
  for (const [mapKey, t] of Object.entries(tenants)) {
    errs.push(...checkTenantConfig(t, mapKey));
    const dupDomain = domainOwner.get(t.domain);
    if (dupDomain)
      errs.push(`[${t.key}] domain "${t.domain}" also used by "${dupDomain}"`);
    else domainOwner.set(t.domain, t.key);
    const dupAge = ageKeyOwner.get(t.ageGateStorageKey);
    if (dupAge)
      errs.push(
        `[${t.key}] ageGateStorageKey "${t.ageGateStorageKey}" also used by "${dupAge}"`,
      );
    else ageKeyOwner.set(t.ageGateStorageKey, t.key);
  }
  return errs;
}
