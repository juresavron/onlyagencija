// Parsing humanised audience counts ("1.2K", "3,4M", "12 500") into integers.
//
// Runtime-agnostic and dependency-free so vitest can cover it directly
// (src/lib/admin/counts.test.ts). It runs in Deno inside import-apify.
//
// This is worth testing rather than eyeballing: the number it returns decides
// whether a scraped profile is staged or dropped. Getting "1.2K" wrong by a
// factor of a thousand does not fail loudly - it silently throws away exactly
// the creators the threshold was meant to keep.

const SUFFIX: Record<string, number> = { k: 1e3, m: 1e6, b: 1e9 };

/**
 * Integer count, or null when the input carries no number at all.
 *
 * null means "the scraper reported nothing", which callers treat the same as
 * zero for thresholds - an unknown audience is not evidence of an audience.
 */
export function parseCount(v: unknown): number | null {
  if (typeof v === "number")
    return Number.isFinite(v) ? Math.max(0, Math.round(v)) : null;
  if (typeof v !== "string") return null;

  let s = v.trim().toLowerCase().replace(/\s/g, "");
  if (!s) return null;

  let mult = 1;
  const last = s.slice(-1);
  if (SUFFIX[last] !== undefined) {
    mult = SUFFIX[last];
    s = s.slice(0, -1);
  }

  // Group separators, in either convention: a "." or "," followed by exactly
  // three digits that finish the number. "1,234,567" and "1.234.567" are both
  // 1234567; "1.2" keeps its separator because only one digit follows.
  s = s.replace(/[.,](?=\d{3}(?:\D|$))/g, "");
  // Whatever separator survives is a decimal point - "1,2K" is 1200 across
  // most of Europe, "1.2K" everywhere else, and both mean the same thing.
  s = s.replace(",", ".");

  if (!/^\d+(?:\.\d+)?$/.test(s)) return null;
  const n = Number.parseFloat(s);
  if (!Number.isFinite(n)) return null;
  return Math.round(n * mult);
}
