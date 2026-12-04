import { describe, expect, it } from "vitest";
import { pickSimilar, type SimilarInput } from "./similar-rank";

const c = (
  slug: string,
  citySlug: string,
  categories: string[],
  subscribers = "",
): SimilarInput => ({ slug, citySlug, categories, subscribers });

// Roster order matters: tier 1 keeps it, exactly like the original
// client-side selection did.
const roster: SimilarInput[] = [
  c("viewed", "athina", ["fitness"]),
  c("same-city", "athina", ["travel"]),
  c("same-category", "patra", ["fitness"]),
  c("big-unrelated", "larisa", ["cosplay"], "120k"),
  c("small-unrelated", "larisa", ["cosplay"], "1k"),
];

describe("pickSimilar", () => {
  it("keeps relevance order without managed creators", () => {
    const { similar, isFallback } = pickSimilar(roster, "viewed", new Set());
    expect(similar.map((x) => x.slug)).toEqual([
      "same-city",
      "same-category",
      "big-unrelated",
    ]);
    expect(isFallback).toBe(true);
  });

  it("uses the city heading only when all rendered suggestions share the city", () => {
    expect(pickSimilar(roster, "viewed", new Set(), 1).isFallback).toBe(false);
    expect(
      pickSimilar(roster, "viewed", new Set(["big-unrelated"]), 1).isFallback,
    ).toBe(true);
  });

  it("promotes a managed creator to slot #1", () => {
    const { similar } = pickSimilar(
      roster,
      "viewed",
      new Set(["big-unrelated"]),
    );
    expect(similar.map((x) => x.slug)).toEqual([
      "big-unrelated",
      "same-city",
      "same-category",
    ]);
  });

  it("keeps relative relevance order among several managed creators", () => {
    const { similar } = pickSimilar(
      roster,
      "viewed",
      new Set(["big-unrelated", "same-category"]),
    );
    expect(similar.map((x) => x.slug)).toEqual([
      "same-category",
      "big-unrelated",
      "same-city",
    ]);
  });

  it("never suggests the viewed profile, even when managed", () => {
    const { similar } = pickSimilar(roster, "viewed", new Set(["viewed"]));
    expect(similar.map((x) => x.slug)).not.toContain("viewed");
  });

  it("flags fallback when nothing shares a city or category", () => {
    const lone = [
      c("viewed", "athina", ["fitness"]),
      c("far", "larisa", ["cosplay"], "5k"),
      c("farther", "patra", ["gamer"], "9k"),
    ];
    const { similar, isFallback } = pickSimilar(lone, "viewed", new Set());
    // Fillers rank by disclosed size.
    expect(similar.map((x) => x.slug)).toEqual(["farther", "far"]);
    expect(isFallback).toBe(true);
  });

  it("returns empty for an unknown slug", () => {
    const { similar, isFallback } = pickSimilar(roster, "ghost", new Set());
    expect(similar).toEqual([]);
    expect(isFallback).toBe(true);
  });

  it.each(["", " "])(
    "does not treat an unknown city (%j) as shared location",
    (city) => {
      const unknown = [
        c("viewed", city, ["fitness"]),
        c("small-unknown", city, ["travel"], "1k"),
        c("large-unrelated", "paris", ["cosplay"], "20k"),
      ];
      const result = pickSimilar(unknown, "viewed", new Set(), 1);
      expect(result.similar.map((x) => x.slug)).toEqual(["large-unrelated"]);
      expect(result.isFallback).toBe(true);
    },
  );

  it("keeps category relevance with an unknown city and uses generic heading", () => {
    const unknown = [
      c("viewed", "", ["fitness"]),
      c("same-category", "", ["fitness"], "1k"),
      c("large-unrelated", "paris", ["cosplay"], "20k"),
    ];
    const result = pickSimilar(unknown, "viewed", new Set(), 1);
    expect(result.similar.map((x) => x.slug)).toEqual(["same-category"]);
    expect(result.isFallback).toBe(true);
  });

  it("respects the limit", () => {
    const { similar } = pickSimilar(roster, "viewed", new Set(), 2);
    expect(similar).toHaveLength(2);
  });

  it("rotates which managed creator is suggested first, by slot", () => {
    const managed = new Set(["big-unrelated", "same-category"]);
    const first = (slot?: number) =>
      pickSimilar(roster, "viewed", managed, 3, slot).similar.map(
        (x) => x.slug,
      );
    // Same set, same relevance — only the starting point moves.
    expect(first(0)).toEqual(["same-category", "big-unrelated", "same-city"]);
    expect(first(1)).toEqual(["big-unrelated", "same-category", "same-city"]);
    expect(first(2)).toEqual(first(0));
    // Omitted slot = the old fixed order, unchanged.
    expect(first()).toEqual(first(0));
  });

  it("leaves the unmanaged suggestions in relevance order as slots turn", () => {
    const tails = [0, 1, 2, 3].map(
      (slot) =>
        pickSimilar(roster, "viewed", new Set(["big-unrelated"]), 3, slot)
          .similar[1].slug,
    );
    // One managed creator: nothing to rotate, and the tail never moves.
    expect(tails).toEqual(["same-city", "same-city", "same-city", "same-city"]);
  });
});
