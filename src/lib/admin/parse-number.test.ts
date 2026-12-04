import { describe, it, expect } from "vitest";
import { parseLoose } from "./parse-number";

/**
 * These cases are the admin's actual population: nineteen mostly-European
 * countries typing prices. The parser this replaced ran every one of the
 * comma-decimal and grouped forms through `Number()`, got NaN, and wrote 0 —
 * so "9,99" published as free on all nineteen sites with nothing on screen to
 * say so.
 */
describe("parseLoose", () => {
  it("reads a plain decimal either way round", () => {
    expect(parseLoose("9.99")).toBe(9.99);
    expect(parseLoose("9,99")).toBe(9.99); // the comma-decimal majority
  });

  it("reads both grouped-and-decimal conventions", () => {
    expect(parseLoose("1.234,56")).toBe(1234.56); // de, es, it, pt, hr…
    expect(parseLoose("1,234.56")).toBe(1234.56); // gb, ie, sct, mx
  });

  it("treats three trailing digits as grouping, not a decimal", () => {
    expect(parseLoose("1,200")).toBe(1200);
    expect(parseLoose("1.200")).toBe(1200);
    expect(parseLoose("12,345")).toBe(12345);
    expect(parseLoose("1.234.567")).toBe(1234567);
  });

  it("strips currency symbols and space separators", () => {
    expect(parseLoose("$9.99")).toBe(9.99);
    expect(parseLoose("€ 24,90")).toBe(24.9);
    expect(parseLoose("1 200")).toBe(1200);
    // Non-breaking and narrow-no-break space, the fr/cz/fi grouping character.
    expect(parseLoose("1 200")).toBe(1200);
    expect(parseLoose("1 200")).toBe(1200);
  });

  it("returns null rather than 0 for anything without digits", () => {
    // The whole point: a cleared box must be distinguishable from a real zero,
    // or backspacing Age stamps a 0 straight back in.
    for (const s of ["", "   ", "-", ".", ",", "abc", "$", "€"]) {
      expect(parseLoose(s)).toBeNull();
    }
  });

  it("keeps negatives and bare integers intact", () => {
    expect(parseLoose("-5")).toBe(-5);
    expect(parseLoose("0")).toBe(0);
    expect(parseLoose("21")).toBe(21);
  });
});
