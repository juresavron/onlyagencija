import { describe, expect, it } from "vitest";
import {
  isInternalCreatorSearch,
  selectDirectoryCreators,
  selectFreeCreators,
  selectHomeCreators,
  selectPopulatedCities,
} from "./creator-lists";

const roster = [
  {
    name: "Zara",
    handle: "zara",
    city: "Porto",
    categories: ["Fitness"],
    price: 8,
    addedAt: "2026-09-01",
  },
  {
    name: "Lena",
    handle: "lenabenakis",
    city: "Lisboa",
    categories: ["Lifestyle"],
    price: 0,
    addedAt: "2026-10-01",
  },
  {
    name: "Ana",
    handle: "ana",
    city: "Porto",
    categories: ["Fitness"],
    price: 12,
    addedAt: "2026-08-01",
  },
];

describe("visible directory selection", () => {
  it("finds one profile in a larger roster by name or handle", () => {
    expect(selectDirectoryCreators(roster, { q: " LENA " })).toEqual([
      roster[1],
    ]);
    expect(selectDirectoryCreators(roster, { q: "benakis" })).toEqual([
      roster[1],
    ]);
  });

  it("combines city, category and query filters instead of advertising the full roster", () => {
    expect(
      selectDirectoryCreators(roster, {
        city: "Porto",
        cat: "Fitness",
        q: "ana",
      }),
    ).toEqual([roster[2]]);
    expect(
      selectDirectoryCreators(roster, { city: "Lisboa", cat: "Fitness" }),
    ).toEqual([]);
    expect(selectDirectoryCreators(roster, { q: "not-a-profile" })).toEqual([]);
  });

  it("uses the selected order without mutating the source roster", () => {
    const original = [...roster];
    expect(
      selectDirectoryCreators(roster, { sort: "price-asc" }).map((c) => c.name),
    ).toEqual(["Lena", "Zara", "Ana"]);
    expect(
      selectDirectoryCreators(roster, { sort: "price-desc" }).map(
        (c) => c.name,
      ),
    ).toEqual(["Ana", "Zara", "Lena"]);
    expect(
      selectDirectoryCreators(roster, { sort: "new" }).map((c) => c.name),
    ).toEqual(["Lena", "Zara", "Ana"]);
    expect(
      selectDirectoryCreators(roster, { sort: "alpha" }).map((c) => c.name),
    ).toEqual(["Ana", "Lena", "Zara"]);
    expect(selectDirectoryCreators(roster)).toEqual(original);
    expect(roster).toEqual(original);
  });

  it("only noindexes real internal searches, preserving existing landing-page policies", () => {
    expect(isInternalCreatorSearch({ q: "Lena" })).toBe(true);
    expect(isInternalCreatorSearch({ q: " " })).toBe(false);
    expect(
      isInternalCreatorSearch({ city: "Porto", cat: "Fitness", sort: "new" }),
    ).toBe(false);
  });
});

describe("homepage cards and structured-data inventory", () => {
  it("advertises only profiles shown in the two visible sections", () => {
    const creators = Array.from({ length: 21 }, (_, index) => ({
      slug: `creator-${index}`,
      trending: index < 4,
      subscribers: String(index * 100),
    }));
    const { trending, featured, visible } = selectHomeCreators(creators);
    expect(trending).toHaveLength(4);
    expect(featured).toHaveLength(8);
    expect(visible.map((c) => c.slug)).toEqual(
      [...trending, ...featured].map((c) => c.slug),
    );
    expect(visible).toHaveLength(12);
    expect(visible).not.toContain(creators[5]);
  });

  it("does not duplicate schema entries when small rosters refill from featured profiles", () => {
    const creators = Array.from({ length: 5 }, (_, index) => ({
      slug: `small-${index}`,
      trending: true,
      subscribers: "",
    }));
    const { visible } = selectHomeCreators(creators);
    expect(visible).toHaveLength(5);
    expect(new Set(visible.map((c) => c.slug)).size).toBe(5);
  });
});

it("sorts the free/trial list identically for its head and visible cards", () => {
  const creators = [
    { id: "free", price: 0, freeTrial: false, subscribers: "2k" },
    { id: "paid", price: 8, freeTrial: false, subscribers: "9k" },
    { id: "trial", price: 12, freeTrial: true, subscribers: "5k" },
  ];
  expect(selectFreeCreators(creators).map((c) => c.id)).toEqual([
    "trial",
    "free",
  ]);
  expect(creators[0].id).toBe("free");
});

it("homepage city discovery omits empty destinations and sorts by actual inventory", () => {
  const cities = [{ slug: "empty" }, { slug: "one" }, { slug: "two" }];
  const creators = [
    { citySlug: "one" },
    { citySlug: "two" },
    { citySlug: "two" },
    { citySlug: "" },
  ];
  expect(selectPopulatedCities(cities, creators)).toEqual([
    { slug: "two", count: 2 },
    { slug: "one", count: 1 },
  ]);
  expect(selectPopulatedCities(cities, creators, 1)).toEqual([
    { slug: "two", count: 2 },
  ]);
  expect(selectPopulatedCities(cities, [])).toEqual([]);
});
