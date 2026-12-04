import { describe, it, expect } from "vitest";
import {
  missingRequiredFields,
  missingByTab,
  type RequiredInput,
} from "./creator-required";

/** A row with everything filled in, so each test can remove exactly one thing. */
const complete = (p: Partial<RequiredInput> = {}): RequiredInput => ({
  site_id: "rs",
  name: "Lena",
  handle: "lenabenakis",
  city: "-",
  age: 20,
  profile_url: "https://onlyfans.com/lenabenakis",
  joined: "2026-07",
  image: "https://example.invalid/p.webp",
  cover: "https://example.invalid/c.webp",
  likes: "261",
  posts: 172,
  media: 24,
  categories: ["Solo"],
  bio: "Short bio.",
  description: "Description.",
  bio_long: "Long bio.",
  ...p,
});

const labels = (f: RequiredInput, isNew: boolean) =>
  missingRequiredFields(f, isNew).map((m) => m.label);

describe("missingRequiredFields", () => {
  it("passes a complete row on create and on edit", () => {
    expect(missingRequiredFields(complete(), true)).toEqual([]);
    expect(missingRequiredFields(complete(), false)).toEqual([]);
  });

  it("demands core identity on edit as well as create", () => {
    // A creator cannot meaningfully exist without these, so they are enforced
    // in both modes.
    for (const p of [
      { site_id: "" },
      { name: "  " },
      { handle: "" },
      { city: "" },
    ] as Partial<RequiredInput>[]) {
      expect(labels(complete(p), false)).toHaveLength(1);
      expect(labels(complete(p), true)).toHaveLength(1);
    }
  });

  it("does NOT demand completeness on edit", () => {
    // The point of the two tiers: a legacy row missing a long bio must still be
    // editable to flip visibility or fix a price. Requiring everything on edit
    // makes old rows uneditable without a content project, so in practice they
    // stop being edited at all.
    const legacy = complete({ bio_long: "", likes: "", image: "", posts: 0 });
    expect(missingRequiredFields(legacy, false)).toEqual([]);
    expect(labels(legacy, true).sort()).toEqual([
      "Likes",
      "Long bio",
      "Posts",
      "Profile image",
    ]);
  });

  it("treats an emptied age input as missing rather than valid", () => {
    // An emptied number input yields NaN. `age < 18` is FALSE for NaN, so the
    // naive spelling would wave a creator through with no age at all — on a
    // site whose whole premise is 18+.
    expect(labels(complete({ age: Number.NaN }), false)).toContain("Age (18+)");
    expect(labels(complete({ age: 17 }), false)).toContain("Age (18+)");
    expect(labels(complete({ age: 18 }), false)).not.toContain("Age (18+)");
  });

  it("counts whitespace as blank", () => {
    expect(labels(complete({ name: "   " }), false)).toEqual(["Name"]);
  });

  it("requires a non-zero count, not merely a present one", () => {
    expect(labels(complete({ posts: 0 }), true)).toContain("Posts");
    expect(labels(complete({ media: 0 }), true)).toContain("Media");
  });

  it("requires at least one category on create", () => {
    expect(labels(complete({ categories: [] }), true)).toContain("Categories");
  });

  it("leaves subscribers and full price alone", () => {
    // Both omissions are deliberate. Blank subscribers is a real "undisclosed"
    // state, and requiring price_full would push operators into setting it
    // equal to price — a discount the profile refuses to draw and the data gate
    // rejects.
    const row = complete() as RequiredInput & Record<string, unknown>;
    row.subscribers = "";
    row.price_full = null;
    expect(missingRequiredFields(row, true)).toEqual([]);
  });
});

describe("missingByTab", () => {
  it("counts each tab, including the ones with nothing missing", () => {
    const missing = missingRequiredFields(
      complete({ name: "", image: "", cover: "", likes: "" }),
      true,
    );
    expect(missingByTab(missing)).toEqual({
      basic: 1,
      media: 2,
      details: 1,
      seo: 0,
    });
  });

  it("is all zeroes for a complete row", () => {
    expect(missingByTab([])).toEqual({
      basic: 0,
      media: 0,
      details: 0,
      seo: 0,
    });
  });
});
