// The launch DATA gate — the half of launch-readiness that needs a database.
//
// launch-readiness.ts has always claimed this existed: "Runtime *data*
// invariants (creator counts, no empty/duplicate slugs, taxonomy coverage,
// trending curation, code-live <-> db-is_live sync) are enforced by DB
// constraints and the data gate (checkTenantData), which needs a Supabase
// connection and runs in CI where the service key is present."
//
// It did not. `checkTenantData` existed only in that sentence, no CI step read
// a creators row, and the vitest step had no credentials to do it with. So the
// thresholds in DEPLOY.md §D.7 were never enforced by anything, and the
// network drifted below them: 13 of 21 live sites do not meet the bar.
//
// WHY THIS IS A RATCHET, NOT A CLIFF.
// Turning the documented bar on as a hard rule would fail the deploy for
// thirteen countries that are already serving traffic — it would block every
// future deploy of the whole network until rosters grew, which is worse than
// the gap it reports. Instead:
//
//   - A tenant NOT in GRANDFATHERED must meet the full bar to go live. That is
//     the case this gate actually exists for: the next country.
//   - A tenant IN GRANDFATHERED must not fall below where it stands today.
//     Numbers may only move up; each one that reaches the bar gets deleted from
//     the map, and the map is meant to empty out.
//
// GRANDFATHERED is therefore a debt list, not a config. Do not add a row to it
// to make a failing build pass. The one other legitimate entry is an EXPLICIT
// owner decision to launch below the bar, recorded with its date and rationale
// at the entry — see be.
import type { SiteConfig } from "./types";

/** DEPLOY.md §D.7. "local" is read as "visible on this site", see below. */
export const MIN_CREATORS = 15;
export const MIN_CITIES = 3;

/**
 * A tenant's live roster shape.
 *
 * `citiesWithCreators` counts DISTINCT NON-EMPTY city_slug. An empty city_slug
 * is the deliberate "nationwide / undisclosed" convention (see the
 * creators_visible_city_slug_valid migration) and most of the network uses it,
 * so it is not missing data — but it is also not a city page, which is what
 * the ≥3 line is about.
 */
export type TenantRoster = {
  visibleCreators: number;
  citiesWithCreators: number;
  /** `sites.is_live` for this tenant, or null when the row is absent. */
  isLive: boolean | null;
};

/**
 * Live tenants that predate this gate and do not meet the bar, recorded at
 * their measured values on 2026-07-28. Each entry is a floor, not a target.
 *
 * Read the second number as the honest one: thirteen countries publish a
 * "browse by city" surface backed by one or two cities.
 */
export const GRANDFATHERED: Record<
  string,
  { creators: number; cities: number }
> = {
  at: { creators: 20, cities: 2 },
  ba: { creators: 4, cities: 1 },
  // Launched 2026-07-28 at the owner's explicit decision with two populated
  // cities (bruxelles, liège) and a 20-creator roster — the same shape dk, gb,
  // gr and no launched with. A recorded exception, not pre-gate drift.
  be: { creators: 20, cities: 2 },
  cz: { creators: 21, cities: 2 },
  de: { creators: 19, cities: 2 },
  dk: { creators: 21, cities: 1 },
  es: { creators: 14, cities: 3 },
  gb: { creators: 20, cities: 1 },
  gr: { creators: 21, cities: 1 },
  hr: { creators: 9, cities: 2 },
  ie: { creators: 19, cities: 2 },
  it: { creators: 16, cities: 2 },
  mx: { creators: 17, cities: 2 },
  no: { creators: 20, cities: 1 },
  // Launched 2026-07-29 at the owner's explicit decision with two populated
  // cities (auckland, wellington) and a 20-creator roster — the same recorded
  // exception shape as be. Not pre-gate drift.
  nz: { creators: 20, cities: 2 },
};

/**
 * Data invariants for one tenant. Returns human-readable violations (empty
 * array = ready). Mirrors checkTenantConfig's shape so the two gates read the
 * same way at the call site.
 */
export function checkTenantData(t: SiteConfig, r: TenantRoster): string[] {
  const errs: string[] = [];
  const fail = (m: string) => errs.push(`[${t.key}] ${m}`);

  // ---- code `live` <-> db `is_live` --------------------------------------
  // A half-flipped country either serves the 503 gate while the admin believes
  // it is live, or accepts analytics for a site the edge is still gating.
  if (r.isLive === null) {
    fail("has no row in `sites` — the admin site switcher cannot select it");
  } else if (r.isLive !== t.live) {
    fail(
      `live mismatch: code says live:${t.live}, sites.is_live is ${r.isLive}`,
    );
  }

  // Everything below is about what a VISITOR sees, so it only applies once the
  // country is actually serving. A pre-live tenant is allowed an empty roster —
  // that is the whole point of staging behind the 503 gate.
  if (!t.live) return errs;

  const floor = GRANDFATHERED[t.key];
  if (!floor) {
    if (r.visibleCreators < MIN_CREATORS)
      fail(
        `${r.visibleCreators} visible creators, needs ${MIN_CREATORS} (DEPLOY.md §D.7)`,
      );
    if (r.citiesWithCreators < MIN_CITIES)
      fail(
        `creators in ${r.citiesWithCreators} cities, needs ${MIN_CITIES} (DEPLOY.md §D.7)`,
      );
    return errs;
  }

  // Grandfathered: may only improve.
  if (r.visibleCreators < floor.creators)
    fail(
      `visible creators fell from ${floor.creators} to ${r.visibleCreators} — ` +
        `this tenant is below the launch bar already and must not regress`,
    );
  if (r.citiesWithCreators < floor.cities)
    fail(
      `cities with creators fell from ${floor.cities} to ${r.citiesWithCreators} — ` +
        `this tenant is below the launch bar already and must not regress`,
    );
  // Nudge the debt list toward empty: once a tenant clears the bar its entry is
  // dead weight, and leaving it there silently lowers the standard again.
  if (r.visibleCreators >= MIN_CREATORS && r.citiesWithCreators >= MIN_CITIES)
    fail(
      `now meets the launch bar (${r.visibleCreators} creators, ` +
        `${r.citiesWithCreators} cities) — remove it from GRANDFATHERED in ` +
        `src/tenants/data-gate.ts so the full bar applies from here on`,
    );
  return errs;
}

/**
 * One creator row, in the shape the row-level checks need.
 *
 * These are display-integrity rules, not schema rules — the DB will happily
 * store every one of them, and each was found live: a fractional "8.8" like
 * count printed beside siblings reading "2.1K", six lowercase "k" suffixes
 * rendered verbatim on the card, and four rows asserting a discount the profile
 * then refuses to draw because the strike-through needs price_full > price.
 */
export type CreatorRow = {
  site_id: string;
  slug: string;
  likes: string | null;
  subscribers: string | null;
  price: number | null;
  price_full: number | null;
};

const FRACTIONAL = /^[0-9]+\.[0-9]+$/;
const LOWER_SUFFIX = /[0-9][km]$/;

/** Display-integrity violations across all creator rows. */
export function checkCreatorRows(rows: CreatorRow[]): string[] {
  const errs: string[] = [];
  for (const r of rows) {
    const at = `[${r.site_id}/${r.slug}]`;
    for (const [field, v] of [
      ["likes", r.likes],
      ["subscribers", r.subscribers],
    ] as const) {
      if (!v) continue;
      if (FRACTIONAL.test(v))
        errs.push(
          `${at} ${field} "${v}" is a bare decimal — it renders literally next ` +
            `to values like "2.1K". Use a suffix, or blank it to hide the stat.`,
        );
      if (LOWER_SUFFIX.test(v))
        errs.push(
          `${at} ${field} "${v}" uses a lowercase suffix — the card prints it ` +
            `verbatim, so it reads inconsistently beside "12K".`,
        );
    }
    if (r.price_full !== null && r.price !== null && r.price_full === r.price)
      errs.push(
        `${at} price_full equals price (${r.price}) — this claims a discount ` +
          `the profile cannot draw. Use NULL for "no discount".`,
      );
  }
  return errs;
}

/** Validate every tenant's data. Returns all violations across the network. */
export function checkAllTenantData(
  tenants: Record<string, SiteConfig>,
  rosters: Record<string, TenantRoster>,
): string[] {
  const errs: string[] = [];
  for (const [key, t] of Object.entries(tenants)) {
    errs.push(
      ...checkTenantData(
        t,
        rosters[key] ?? {
          visibleCreators: 0,
          citiesWithCreators: 0,
          isLive: null,
        },
      ),
    );
  }
  return errs;
}
