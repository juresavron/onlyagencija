import { describe, it, expect } from "vitest";
import { parseCount } from "../../../supabase/functions/_shared/counts";

/**
 * `parseCount` runs in the import-apify edge function (Deno) and is imported
 * here by path so vitest can cover it.
 *
 * Every case below decides whether a scraped profile is staged or discarded.
 * Reading "1.2K" as 1.2 does not fail loudly — it silently drops exactly the
 * creators the minimum-likes floor exists to keep, and the only symptom is an
 * import that looks like it found nothing.
 */

describe("parseCount", () => {
  it("reads plain integers", () => {
    expect(parseCount("0")).toBe(0);
    expect(parseCount("1234")).toBe(1234);
    expect(parseCount(4567)).toBe(4567);
  });

  it("expands K/M/B suffixes", () => {
    expect(parseCount("1.2K")).toBe(1200);
    expect(parseCount("12.5k")).toBe(12500);
    expect(parseCount("3.4M")).toBe(3400000);
    expect(parseCount("2B")).toBe(2000000000);
  });

  it("reads a decimal comma as a decimal point", () => {
    // "1,2K" is 1200 across most of the markets this network runs in.
    expect(parseCount("1,2K")).toBe(1200);
  });

  it("strips group separators in either convention", () => {
    expect(parseCount("1,234")).toBe(1234);
    expect(parseCount("1,234,567")).toBe(1234567);
    expect(parseCount("1.234.567")).toBe(1234567);
    expect(parseCount("12.500")).toBe(12500);
  });

  it("does not mistake a one-digit decimal for a group separator", () => {
    // The bug this guards: "1.2K" -> 12000 if the "." were stripped as a
    // thousands mark. Only three trailing digits make it a separator.
    expect(parseCount("1.2")).toBe(1);
    expect(parseCount("1.2K")).toBe(1200);
  });

  it("ignores surrounding whitespace", () => {
    expect(parseCount("  12 500 ")).toBe(12500);
  });

  it("returns null when there is no number to read", () => {
    // null is not zero: it means the scraper reported nothing. Callers treat
    // it as failing the floor, but the distinction is visible in the row.
    expect(parseCount("")).toBeNull();
    expect(parseCount("   ")).toBeNull();
    expect(parseCount("n/a")).toBeNull();
    expect(parseCount("lots")).toBeNull();
    expect(parseCount(null)).toBeNull();
    expect(parseCount(undefined)).toBeNull();
    expect(parseCount({})).toBeNull();
    expect(parseCount(Number.NaN)).toBeNull();
  });

  it("never returns a negative count", () => {
    expect(parseCount(-5)).toBe(0);
    expect(parseCount("-5")).toBeNull();
  });
});
