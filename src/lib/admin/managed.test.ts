import { describe, it, expect } from "vitest";
import {
  groupByPerson,
  rosterStatus,
  rosterSummary,
  rosterMeter,
  rosterFilters,
  rowsInState,
  type ManagedRow,
} from "./managed";

const row = (p: Partial<ManagedRow> & { site_id: string }): ManagedRow => ({
  id: `${p.site_id}-1`,
  handle: "lenabenakis",
  name: "Lena",
  description: "Some copy.",
  is_visible: true,
  ...p,
});

describe("groupByPerson", () => {
  it("collects one woman's country rows under one handle", () => {
    const people = groupByPerson([
      row({ site_id: "gb" }),
      row({ site_id: "ie" }),
      row({ site_id: "at" }),
    ]);
    expect(people).toHaveLength(1);
    expect(people[0].rows.map((r) => r.site_id)).toEqual(["gb", "ie", "at"]);
  });

  it("treats casing and stray whitespace as the same person", () => {
    // Handles are typed by hand per country in the wizard. Splitting her in two
    // would show two half-rosters and offer to add her where she already is.
    const people = groupByPerson([
      row({ site_id: "gb", handle: "LenaB" }),
      row({ site_id: "ie", handle: " lenab " }),
    ]);
    expect(people).toHaveLength(1);
    expect(people[0].handle).toBe("lenab");
  });

  it("keeps different people apart", () => {
    expect(
      groupByPerson([
        row({ site_id: "hr", handle: "larabub" }),
        row({ site_id: "gb", handle: "lenabenakis" }),
      ]),
    ).toHaveLength(2);
  });

  it("counts only the visible rows", () => {
    const [p] = groupByPerson([
      row({ site_id: "gb", is_visible: true }),
      row({ site_id: "ie", is_visible: false }),
    ]);
    expect(p.visibleCount).toBe(1);
  });
});

const LIVE = ["gb", "ie", "at", "de", "rs"];

describe("rosterStatus", () => {
  it("separates published, ready, blank and missing", () => {
    const s = rosterStatus(
      [
        row({ site_id: "gb", is_visible: true }),
        row({ site_id: "ie", is_visible: false, description: "Written." }),
        row({ site_id: "at", is_visible: false, description: "" }),
      ],
      LIVE,
    );
    expect(s.published.map((r) => r.site_id)).toEqual(["gb"]);
    expect(s.readyToPublish.map((r) => r.site_id)).toEqual(["ie"]);
    expect(s.needsCopy.map((r) => r.site_id)).toEqual(["at"]);
    expect(s.missingSites).toEqual(["de", "rs"]);
  });

  it("does not count whitespace as written copy", () => {
    // The publish gate keys off a real description; "   " would otherwise land
    // a row in the bulk-publish set and put a blank card on a live site.
    const s = rosterStatus(
      [row({ site_id: "gb", is_visible: false, description: "   " })],
      ["gb"],
    );
    expect(s.readyToPublish).toEqual([]);
    expect(s.needsCopy.map((r) => r.site_id)).toEqual(["gb"]);
  });

  it("reports every live country as missing for an empty roster", () => {
    expect(rosterStatus([], LIVE).missingSites).toEqual(LIVE);
  });

  it("ignores a row on a site that is no longer live", () => {
    // A country can be un-launched. Its row should not appear as missing, and
    // must not crash the split either.
    const s = rosterStatus([row({ site_id: "zz", is_visible: true })], LIVE);
    expect(s.published).toHaveLength(1);
    expect(s.missingSites).toEqual(LIVE);
  });
});

describe("rosterSummary", () => {
  const status = (rows: ManagedRow[]) => rosterStatus(rows, LIVE);

  it("leads with the honest state when nothing is live", () => {
    expect(
      rosterSummary(
        status([row({ site_id: "gb", is_visible: false, description: "" })]),
      ),
    ).toBe("not published anywhere · 1 need copy · 4 not added");
  });

  it("names each actionable group", () => {
    expect(
      rosterSummary(
        status([
          row({ site_id: "gb", is_visible: true }),
          row({ site_id: "ie", is_visible: false, description: "x" }),
          row({ site_id: "at", is_visible: false, description: "" }),
        ]),
      ),
    ).toBe("1 published · 1 ready · 1 need copy · 2 not added");
  });

  it("says only the useful thing once a roster is complete", () => {
    // A finished creator should not read as a list of zeroes.
    expect(rosterSummary(status(LIVE.map((site_id) => row({ site_id }))))).toBe(
      "5 published",
    );
  });
});

describe("rosterMeter", () => {
  const status = (rows: ManagedRow[]) => rosterStatus(rows, LIVE);

  it("measures each state against the whole network, not the rows that exist", () => {
    // Three of five markets, all live, is 60% done — a meter reading 100%
    // would tell the operator the opposite of the truth.
    const m = rosterMeter(
      status(["gb", "ie", "at"].map((site_id) => row({ site_id }))),
    );
    expect(m).toEqual([
      { key: "published", count: 3, pct: 60 },
      { key: "notAdded", count: 2, pct: 40 },
    ]);
  });

  it("drops empty states rather than drawing zero-width segments", () => {
    const m = rosterMeter(status(LIVE.map((site_id) => row({ site_id }))));
    expect(m).toEqual([{ key: "published", count: 5, pct: 100 }]);
  });

  it("keeps the states in working order whatever order the rows arrive in", () => {
    const m = rosterMeter(
      status([
        row({ site_id: "at", is_visible: false, description: "" }),
        row({ site_id: "gb", is_visible: true }),
        row({ site_id: "ie", is_visible: false, description: "x" }),
      ]),
    );
    expect(m.map((s) => s.key)).toEqual([
      "published",
      "ready",
      "needsCopy",
      "notAdded",
    ]);
    expect(m.reduce((n, s) => n + s.pct, 0)).toBeCloseTo(100);
  });

  it("draws nothing rather than dividing by zero", () => {
    expect(rosterMeter(rosterStatus([], []))).toEqual([]);
  });
});

describe("rosterFilters", () => {
  const status = (rows: ManagedRow[]) => rosterStatus(rows, LIVE);

  it("offers nothing when every row is in the same state", () => {
    // A finished roster should get a clean list, not a filter bar whose one
    // button shows the list already on screen.
    expect(
      rosterFilters(status(LIVE.map((site_id) => row({ site_id })))),
    ).toEqual([]);
  });

  it("offers the states that actually hold rows, in working order", () => {
    expect(
      rosterFilters(
        status([
          row({ site_id: "at", is_visible: false, description: "" }),
          row({ site_id: "gb", is_visible: true }),
        ]),
      ),
    ).toEqual(["published", "needsCopy"]);
  });

  it("never offers 'not added' — those are country codes, not rows", () => {
    // Filtering to them would empty the list; "Add country" is the action.
    const f = rosterFilters(
      status([
        row({ site_id: "gb", is_visible: true }),
        row({ site_id: "ie", is_visible: false, description: "x" }),
      ]),
    );
    expect(f).not.toContain("notAdded");
  });
});

describe("rowsInState", () => {
  const s = rosterStatus(
    [
      row({ site_id: "gb", is_visible: true }),
      row({ site_id: "ie", is_visible: false, description: "x" }),
      row({ site_id: "at", is_visible: false, description: "" }),
    ],
    LIVE,
  );

  it("returns the rows behind each chip", () => {
    expect(rowsInState(s, "published").map((r) => r.site_id)).toEqual(["gb"]);
    expect(rowsInState(s, "ready").map((r) => r.site_id)).toEqual(["ie"]);
    expect(rowsInState(s, "needsCopy").map((r) => r.site_id)).toEqual(["at"]);
  });

  it("has no rows for 'not added'", () => {
    expect(rowsInState(s, "notAdded")).toEqual([]);
  });
});
