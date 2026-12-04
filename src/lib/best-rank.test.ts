import { describe, it, expect } from "vitest";
import {
  byRank,
  ROTATION_MS,
  rotate,
  rotateLeaders,
  rotationSlot,
  sortByRank,
  type RankInput,
} from "./best-rank";

/**
 * The /best ranking.
 *
 * Worth testing because it encodes a commercial placement — managed creators
 * lead the ranked page — inside a function that otherwise reads like a plain
 * popularity sort. A refactor that "tidied" the first key away would quietly
 * demote them on nineteen sites with nothing failing.
 */

const rank = (p: Partial<RankInput> = {}): RankInput => ({
  managed: false,
  subscribers: "",
  likes: "",
  trending: false,
  verified: false,
  joined: "2026-01",
  ...p,
});

const order = (items: Array<{ id: string } & Partial<RankInput>>) =>
  sortByRank(items, (i) => rank(i)).map((i) => i.id);

describe("byRank", () => {
  it("puts a managed creator ahead of a much larger unmanaged one", () => {
    expect(
      order([
        { id: "huge", likes: "5M" },
        { id: "managed", managed: true },
      ]),
    ).toEqual(["managed", "huge"]);
  });

  it("still ranks unmanaged creators among themselves by audience", () => {
    expect(
      order([
        { id: "small", likes: "2k" },
        { id: "big", likes: "50k" },
      ]),
    ).toEqual(["big", "small"]);
  });

  it("ranks on likes, not on whether a creator discloses subscribers", () => {
    // The inversion this guards: 335/336 creators disclose likes and only 25
    // disclose subscribers, so a subscribers-first sort put the 25 disclosers
    // on top of every /best page regardless of actual size.
    expect(
      order([
        { id: "discloser", subscribers: "50k", likes: "1k" },
        { id: "bigger", subscribers: "", likes: "900k" },
      ]),
    ).toEqual(["bigger", "discloser"]);
  });

  it("uses subscribers as a tiebreak only when both sides disclose them", () => {
    expect(
      order([
        { id: "undisclosed", likes: "10k", subscribers: "" },
        { id: "disclosed", likes: "10k", subscribers: "80k" },
      ]),
    ).toEqual(["undisclosed", "disclosed"]);
    expect(
      order([
        { id: "fewer", likes: "10k", subscribers: "5k" },
        { id: "more", likes: "10k", subscribers: "80k" },
      ]),
    ).toEqual(["more", "fewer"]);
  });

  it("does not rank on `verified`", () => {
    // It records that an operator checked the link resolves — not that a
    // creator belongs above another one.
    expect(
      order([
        { id: "unverified", likes: "10k", verified: false },
        { id: "verified", likes: "10k", verified: true },
      ]),
    ).toEqual(["unverified", "verified"]);
  });

  it("orders two managed creators by the normal keys, not by chance", () => {
    expect(
      order([
        { id: "a", managed: true, likes: "10k" },
        { id: "b", managed: true, likes: "80k" },
      ]),
    ).toEqual(["b", "a"]);
  });

  it("prefers trending, then the newest join date", () => {
    expect(order([{ id: "plain" }, { id: "hot", trending: true }])).toEqual([
      "hot",
      "plain",
    ]);
    expect(
      order([
        { id: "old", joined: "2024-03" },
        { id: "new", joined: "2026-05" },
      ]),
    ).toEqual(["new", "old"]);
  });

  it("is a comparator, so it also works with a bare .sort()", () => {
    expect([rank(), rank({ managed: true })].sort(byRank)[0].managed).toBe(
      true,
    );
  });
});

describe("sortByRank", () => {
  it("does not mutate the input array", () => {
    const items = [{ id: "a" }, { id: "b", managed: true }];
    const before = items.map((i) => i.id);
    sortByRank(items, (i) => rank(i));
    expect(items.map((i) => i.id)).toEqual(before);
  });

  it("keeps the frozen merit order when no slot is given", () => {
    const roster = [
      { id: "small", managed: true, likes: "1k" },
      { id: "big", managed: true, likes: "9k" },
      { id: "plain", likes: "500k" },
    ];
    expect(sortByRank(roster, (i) => rank(i)).map((i) => i.id)).toEqual([
      "big",
      "small",
      "plain",
    ]);
  });
});

describe("rotate", () => {
  it("cycles by whole positions and wraps", () => {
    const abc = ["a", "b", "c"];
    expect(rotate(abc, 0)).toEqual(["a", "b", "c"]);
    expect(rotate(abc, 1)).toEqual(["b", "c", "a"]);
    expect(rotate(abc, 2)).toEqual(["c", "a", "b"]);
    expect(rotate(abc, 3)).toEqual(["a", "b", "c"]);
    expect(rotate(abc, 3001)).toEqual(["b", "c", "a"]);
  });

  it("survives negative and nonsense shifts rather than emptying the list", () => {
    // rotationSlot() is always positive, but a caller passing a stale or
    // computed value must never silently produce a shorter roster.
    expect(rotate(["a", "b", "c"], -1)).toEqual(["c", "a", "b"]);
    expect(rotate(["a", "b", "c"], NaN)).toEqual(["a", "b", "c"]);
    expect(rotate(["a", "b", "c"], Infinity)).toEqual(["a", "b", "c"]);
  });

  it("is a no-op below two items, and never mutates its input", () => {
    const one = ["a"];
    expect(rotate(one, 5)).toEqual(["a"]);
    expect(rotate([], 5)).toEqual([]);
    const two = ["a", "b"];
    rotate(two, 1);
    expect(two).toEqual(["a", "b"]);
  });
});

describe("rotateLeaders", () => {
  const managed = (id: string) => id !== "plain" && id !== "other";

  it("turns the managed block over each slot and leaves everyone else put", () => {
    const roster = ["big", "small", "plain", "other"];
    expect(rotateLeaders(roster, managed, 0)).toEqual([
      "big",
      "small",
      "plain",
      "other",
    ]);
    expect(rotateLeaders(roster, managed, 1)).toEqual([
      "small",
      "big",
      "plain",
      "other",
    ]);
    // Back round next slot: two creators means a straight swap each hour.
    expect(rotateLeaders(roster, managed, 2)).toEqual(roster);
  });

  it("gives each managed creator the lead an equal share of slots", () => {
    const roster = ["a", "b", "c", "plain"];
    const leaders = [0, 1, 2, 3, 4, 5].map(
      (slot) => rotateLeaders(roster, managed, slot)[0],
    );
    expect(leaders).toEqual(["a", "b", "c", "a", "b", "c"]);
  });

  it("stops at the first unmanaged row — merit ranking is not ours to shuffle", () => {
    // Only ONE leading managed creator, so nothing rotates, even though a
    // managed creator also appears further down (which cannot happen with the
    // real comparator, but must not scramble the tail if it ever did).
    const roster = ["managed", "plain", "other"];
    expect(rotateLeaders(roster, (id) => id === "managed", 7)).toEqual(roster);
  });

  it("does nothing to a roster with no managed creators at all", () => {
    const roster = ["plain", "other"];
    expect(rotateLeaders(roster, () => false, 9)).toEqual(roster);
  });

  it("rotates through sortByRank, without disturbing the ranked tail", () => {
    const roster = [
      { id: "small", managed: true, likes: "1k" },
      { id: "big", managed: true, likes: "9k" },
      { id: "huge", likes: "5M" },
      { id: "tiny", likes: "2k" },
    ];
    expect(sortByRank(roster, (i) => rank(i), 0).map((i) => i.id)).toEqual([
      "big",
      "small",
      "huge",
      "tiny",
    ]);
    expect(sortByRank(roster, (i) => rank(i), 1).map((i) => i.id)).toEqual([
      "small",
      "big",
      "huge",
      "tiny",
    ]);
  });
});

describe("rotationSlot", () => {
  it("holds steady within the hour and turns over on it", () => {
    const h = Date.UTC(2026, 7, 12, 14, 0, 0);
    expect(rotationSlot(h)).toBe(
      rotationSlot(Date.UTC(2026, 7, 12, 14, 59, 59)),
    );
    expect(rotationSlot(Date.UTC(2026, 7, 12, 15, 0, 1))).toBe(
      rotationSlot(h) + 1,
    );
  });

  it("advances by exactly one per period, so the rota never skips a creator", () => {
    const s0 = rotationSlot(Date.UTC(2026, 0, 1, 0, 0, 0));
    expect(rotationSlot(Date.UTC(2026, 0, 1, 3, 0, 0)) - s0).toBe(3);
    // Two creators alternate, so each one leads half of every day.
    const leads = Array.from({ length: 24 }, (_, hour) =>
      rotationSlot(Date.UTC(2026, 0, 1, hour)),
    ).map((slot) => rotateLeaders(["a", "b"], () => true, slot)[0]);
    expect(leads.filter((x) => x === "a")).toHaveLength(12);
    expect(leads.filter((x) => x === "b")).toHaveLength(12);
  });

  it("stays well clear of the edge cache, or cache timing would decide the order", () => {
    // LISTING_TTL in server.ts: s-maxage=60, stale-while-revalidate=600. The
    // rotation must outlast the whole stale window by a wide margin — if a
    // slot were shorter than the cache could go without revalidating, some
    // slots would never be served to anyone.
    const staleWindowMs = (60 + 600) * 1000;
    expect(ROTATION_MS).toBeGreaterThan(staleWindowMs * 5);
  });
});
