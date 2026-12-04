import { describe, it, expect } from "vitest";
import {
  toggleId,
  selectRange,
  pruneSelection,
  bulkTarget,
  affectedCount,
  headerState,
  toggleAll,
} from "./selection";

const S = (...ids: string[]) => new Set(ids);
const sorted = (s: Set<string>) => [...s].sort();

describe("toggleId", () => {
  it("adds and removes without mutating the input", () => {
    const before = S("a");
    const added = toggleId(before, "b");
    expect(sorted(added)).toEqual(["a", "b"]);
    expect(sorted(before)).toEqual(["a"]);
    expect(sorted(toggleId(added, "a"))).toEqual(["b"]);
  });
});

describe("selectRange", () => {
  const ids = ["a", "b", "c", "d", "e"];

  it("selects everything between the two clicks", () => {
    expect(sorted(selectRange(S(), ids, "b", "d"))).toEqual(["b", "c", "d"]);
  });

  it("does not care which end was clicked first", () => {
    expect(sorted(selectRange(S(), ids, "d", "b"))).toEqual(["b", "c", "d"]);
  });

  it("adds to the existing selection rather than replacing it", () => {
    expect(sorted(selectRange(S("a"), ids, "c", "d"))).toEqual(["a", "c", "d"]);
  });

  it("uses the displayed order, not the id order", () => {
    // Sorted by views, say — the gesture can only mean what is on screen.
    expect(sorted(selectRange(S(), ["e", "a", "c"], "e", "c"))).toEqual([
      "a",
      "c",
      "e",
    ]);
  });

  it("falls back to a single row when the anchor has scrolled out of the list", () => {
    // Re-sorted or re-filtered between the two clicks: selecting an arbitrary
    // span would be worse than selecting the row actually clicked.
    expect(sorted(selectRange(S(), ids, "zz", "c"))).toEqual(["c"]);
  });

  it("selects nothing when neither row is in the list", () => {
    expect(sorted(selectRange(S(), ids, "zz", "yy"))).toEqual([]);
  });
});

describe("pruneSelection", () => {
  it("drops ids the operator can no longer see", () => {
    // The difference between deleting four profiles and deleting nine.
    expect(sorted(pruneSelection(S("a", "b", "c"), ["a", "c"]))).toEqual([
      "a",
      "c",
    ]);
  });

  it("empties when the list does", () => {
    expect(sorted(pruneSelection(S("a"), []))).toEqual([]);
  });
});

describe("bulkTarget", () => {
  const on = (r: { v: boolean }) => r.v;

  it("turns a mixed selection ON", () => {
    // Off would be a no-op for half of them and a surprise for the rest.
    expect(bulkTarget([{ v: true }, { v: false }], on)).toBe(true);
  });

  it("turns an all-on selection OFF", () => {
    expect(bulkTarget([{ v: true }, { v: true }], on)).toBe(false);
  });

  it("turns an all-off selection ON", () => {
    expect(bulkTarget([{ v: false }, { v: false }], on)).toBe(true);
  });

  it("defaults to ON for an empty selection", () => {
    expect(bulkTarget([], on)).toBe(true);
  });
});

describe("affectedCount", () => {
  const on = (r: { v: boolean }) => r.v;

  it("counts only the rows that actually change", () => {
    // What the confirmation is allowed to claim.
    const rows = [{ v: true }, { v: false }, { v: false }];
    expect(affectedCount(rows, on, true)).toBe(2);
    expect(affectedCount(rows, on, false)).toBe(1);
  });
});

describe("headerState", () => {
  it("reports none, some and all over the visible rows", () => {
    expect(headerState(S(), ["a", "b"])).toBe("none");
    expect(headerState(S("a"), ["a", "b"])).toBe("some");
    expect(headerState(S("a", "b"), ["a", "b"])).toBe("all");
  });

  it("ignores selected rows that are filtered out", () => {
    // "All" must mean all of what is on screen, or the box reads as checked
    // over a list where nothing looks selected.
    expect(headerState(S("a", "zz"), ["a"])).toBe("all");
  });

  it("is 'none' for an empty list rather than vacuously 'all'", () => {
    expect(headerState(S("zz"), [])).toBe("none");
  });
});

describe("toggleAll", () => {
  it("fills the gap from a partial selection instead of clearing it", () => {
    expect(sorted(toggleAll(S("a"), ["a", "b", "c"]))).toEqual(["a", "b", "c"]);
  });

  it("clears when everything visible is already selected", () => {
    expect(sorted(toggleAll(S("a", "b"), ["a", "b"]))).toEqual([]);
  });

  it("leaves rows outside the filter alone in both directions", () => {
    expect(sorted(toggleAll(S("zz"), ["a"]))).toEqual(["a", "zz"]);
    expect(sorted(toggleAll(S("zz", "a"), ["a"]))).toEqual(["zz"]);
  });
});
