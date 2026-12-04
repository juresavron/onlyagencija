import { describe, it, expect } from "vitest";
import {
  filledFields,
  duplicateIndex,
  duplicatesFor,
  copyChanged,
  copySources,
  type AuditRow,
  type CopyRow,
} from "./managed-copy";

const copy = (p: Partial<CopyRow> = {}): CopyRow => ({
  description: "",
  bio: "",
  bio_long: "",
  ...p,
});

describe("filledFields", () => {
  it("reports the fields carrying real text, in writing order", () => {
    expect(
      filledFields(copy({ bio_long: "long", description: "desc" })),
    ).toEqual(["description", "bio_long"]);
  });

  it("does not count whitespace as written", () => {
    expect(filledFields(copy({ description: "   ", bio: "\n" }))).toEqual([]);
  });
});

describe("duplicateIndex / duplicatesFor", () => {
  const audit: AuditRow[] = [
    { handle: "lenabenakis", field: "bio", sites: ["at", "ch", "de"] },
    { handle: "lenabenakis", field: "description", sites: ["at", "ch"] },
    { handle: "larabub", field: "bio_long", sites: ["ba", "hr"] },
  ];
  const idx = duplicateIndex(audit);

  it("puts the flag on every site the audit named", () => {
    expect(duplicatesFor(idx, "lenabenakis", "at")).toEqual([
      "description",
      "bio",
    ]);
    expect(duplicatesFor(idx, "lenabenakis", "de")).toEqual(["bio"]);
    expect(duplicatesFor(idx, "larabub", "hr")).toEqual(["bio_long"]);
  });

  it("leaves clean rows clean", () => {
    expect(duplicatesFor(idx, "lenabenakis", "gb")).toEqual([]);
    expect(duplicatesFor(idx, "nobody", "at")).toEqual([]);
  });

  it("matches handles case-insensitively, as the rest of the page does", () => {
    expect(duplicatesFor(idx, "LenaBenakis", "at")).toHaveLength(2);
  });

  it("ignores audit rows for fields this editor does not own", () => {
    // managed_copy_audit could grow a field the inline editor has no input for;
    // flagging a row for something it cannot fix would be a dead end.
    const i2 = duplicateIndex([
      { handle: "x", field: "name", sites: ["gb"] } as AuditRow,
    ]);
    expect(duplicatesFor(i2, "x", "gb")).toEqual([]);
  });
});

describe("copyChanged", () => {
  it("is false when nothing meaningful moved", () => {
    expect(copyChanged(copy({ bio: "a" }), copy({ bio: "a" }))).toBe(false);
  });

  it("ignores pure whitespace edits", () => {
    // "" and "  " are identical to the publish gate, the data gate and the
    // audit; saving one over the other bumps updated_at for nothing.
    expect(copyChanged(copy({ bio: "a" }), copy({ bio: "  a  " }))).toBe(false);
    expect(copyChanged(copy(), copy({ description: "   " }))).toBe(false);
  });

  it("is true for a real edit, including a deletion", () => {
    expect(copyChanged(copy({ bio: "a" }), copy({ bio: "b" }))).toBe(true);
    expect(copyChanged(copy({ bio: "a" }), copy())).toBe(true);
  });
});

describe("copySources", () => {
  const rows = [
    { site_id: "gb", ...copy({ description: "d", bio: "b", bio_long: "l" }) },
    { site_id: "ie", ...copy({ description: "d" }) },
    { site_id: "at", ...copy() },
    { site_id: "rs", ...copy({ description: "d", bio: "b" }) },
  ];

  it("offers the fullest rows first, as the best drafts", () => {
    expect(copySources(rows, "at").map((r) => r.site_id)).toEqual([
      "gb",
      "rs",
      "ie",
    ]);
  });

  it("never offers the row being edited, or an empty one", () => {
    const out = copySources(rows, "gb").map((r) => r.site_id);
    expect(out).not.toContain("gb");
    expect(out).not.toContain("at");
  });

  it("returns nothing when there is no written copy to start from", () => {
    expect(copySources([{ site_id: "gb", ...copy() }], "ie")).toEqual([]);
  });
});
