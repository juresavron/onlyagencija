import { describe, it, expect } from "vitest";
import {
  showRestRow,
  hiddenRowCount,
  shareOfTotal,
  COLLAPSED_ROWS,
} from "./analytics-bars";

describe("showRestRow", () => {
  const args = (p: Partial<Parameters<typeof showRestRow>[0]> = {}) => ({
    restCount: 5,
    totalRows: 3,
    showAll: false,
    ...p,
  });

  it("hides the row while the toggle is hiding countries of its own", () => {
    // The case the rule exists for. 46 rows, 10 shown: an "Other" line under
    // them reads as "the 36 you cannot see", but restCount means "beyond the
    // fetch limit of 100" — a different, much smaller set. Showing both invites
    // double-counting the 36.
    expect(showRestRow(args({ totalRows: 46, showAll: false }))).toBe(false);
  });

  it("shows it once the list is expanded", () => {
    expect(showRestRow(args({ totalRows: 46, showAll: true }))).toBe(true);
  });

  it("shows it when the list is short enough to have no toggle", () => {
    // Nothing is hidden, so there is nothing to confuse it with.
    expect(showRestRow(args({ totalRows: 3, showAll: false }))).toBe(true);
    expect(
      showRestRow(args({ totalRows: COLLAPSED_ROWS, showAll: false })),
    ).toBe(true);
  });

  it("never shows an empty remainder", () => {
    expect(showRestRow(args({ restCount: 0, showAll: true }))).toBe(false);
    expect(showRestRow(args({ restCount: 0, totalRows: 3 }))).toBe(false);
  });
});

describe("hiddenRowCount", () => {
  it("is zero when nothing is collapsed away", () => {
    expect(hiddenRowCount(3)).toBe(0);
    expect(hiddenRowCount(COLLAPSED_ROWS)).toBe(0);
  });

  it("counts the overflow", () => {
    expect(hiddenRowCount(46)).toBe(36);
  });

  it("never goes negative", () => {
    // A negative would render "Show all -7 countries".
    expect(hiddenRowCount(0)).toBe(0);
  });
});

describe("shareOfTotal", () => {
  it("rounds to whole percent", () => {
    expect(shareOfTotal(664, 2352)).toBe(28);
  });

  it("returns null rather than NaN or a confident zero", () => {
    // Rendering "0%" for "we have no denominator" is a lie the operator cannot
    // distinguish from a real zero.
    expect(shareOfTotal(5, 0)).toBeNull();
    expect(shareOfTotal(5, Number.NaN)).toBeNull();
    expect(shareOfTotal(5, -1)).toBeNull();
  });
});
