// Legacy city-slug aliases: OLD slug -> curated registry slug.
//
// Creator rows were originally entered with ENGLISH city names and slugs
// ("Athens"/athens, "Cologne"/cologne, "Rome"/rome) while the curated
// registry in cities.ts uses the LOCAL form ("Αθήνα"/athina, "Köln"/koln,
// "Roma"/roma). Because useCities() merges the two sets keyed by SLUG, the
// mismatch never collided — every affected tenant listed the same city
// twice, once per spelling, splitting its creators away from the indexable
// registry page (GreeceFans showed both "Athens" and "Αθήνα").
//
// The rows are migrated to the registry form, so these old slugs no longer
// resolve from data. They stayed live long enough to be crawled and shared,
// so the city route 301s them to the canonical slug rather than 404ing.
//
// This map is INTENTIONALLY the only place the English spellings survive.
// Do not add new entries for newly-entered cities — the admin city picker
// writes registry slugs directly.

/** old slug -> canonical registry slug, per tenant key. */
export const CITY_SLUG_ALIASES: Record<string, Record<string, string>> = {
  gr: { athens: "athina" },
  de: { cologne: "koln" },
  at: { vienna: "wien" },
  cz: { prague: "praha" },
  it: { rome: "roma", milan: "milano" },
  pl: { warsaw: "warszawa" },
  mx: { "mexico-city": "ciudad-de-mexico" },
};

/**
 * Canonical slug for a possibly-legacy city slug, or null when the slug is
 * already canonical (or unknown to the alias map).
 */
export function canonicalCitySlug(
  tenantKey: string,
  slug: string,
): string | null {
  return CITY_SLUG_ALIASES[tenantKey]?.[slug] ?? null;
}
