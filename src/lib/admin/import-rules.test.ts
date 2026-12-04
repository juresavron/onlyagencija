import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { MIN_SUBSCRIBERS, blockFor, runCostUsd } from "./import-rules";
import type { Candidate } from "./import-rules";

const candidate = (patch: Partial<Candidate> = {}): Candidate => ({
  id: "1",
  external_key: "someone",
  handle: "someone",
  name: "Someone",
  profile_url: "https://onlyfans.com/someone",
  avatar_url: null,
  bio: null,
  location_raw: null,
  instagram: null,
  tiktok: null,
  fansly: null,
  subscribers_raw: "500",
  likes_raw: "500",
  likes_count: 500,
  subscribers_count: 500,
  price: 9.99,
  status: "pending",
  target_site_id: "cz",
  created_at: "2026-07-26T00:00:00Z",
  collides_with_site_id: null,
  collides_with_name: null,
  ...patch,
});

describe("blockFor", () => {
  it("passes a candidate that clears the floor and collides with nobody", () => {
    expect(blockFor(candidate())).toBeNull();
  });

  it("blocks a duplicate of a creator already listed on the network", () => {
    expect(
      blockFor(
        candidate({ collides_with_site_id: "pl", collides_with_name: "Ana" }),
      ),
    ).toEqual({ kind: "collision", siteId: "pl", name: "Ana" });
  });

  it("blocks a profile under the subscriber floor", () => {
    expect(blockFor(candidate({ subscribers_count: 0 }))).toEqual({
      kind: "floor",
      subscribers: 0,
    });
    expect(
      blockFor(candidate({ subscribers_count: MIN_SUBSCRIBERS - 1 })),
    ).toEqual({ kind: "floor", subscribers: MIN_SUBSCRIBERS - 1 });
  });

  it("treats an unreported subscriber count as failing the floor", () => {
    // NULL is "the scraper said nothing", which is not evidence of an audience.
    expect(blockFor(candidate({ subscribers_count: null }))).toEqual({
      kind: "floor",
      subscribers: null,
    });
  });

  it("admits a profile exactly on the floor", () => {
    expect(
      blockFor(candidate({ subscribers_count: MIN_SUBSCRIBERS })),
    ).toBeNull();
  });

  it("names the collision when a candidate fails both rules", () => {
    // Collision is the harder rule — no threshold change makes a duplicate
    // importable — so it is the one worth showing.
    expect(
      blockFor(
        candidate({
          subscribers_count: 0,
          collides_with_site_id: "pl",
          collides_with_name: "Ana",
        }),
      ),
    ).toMatchObject({ kind: "collision" });
  });
});

describe("runCostUsd", () => {
  it("is roughly a dollar per hundred profiles", () => {
    expect(runCostUsd(100)).toBe(1);
    expect(runCostUsd(250)).toBe(2.5);
  });
});

describe("MIN_SUBSCRIBERS", () => {
  it("matches the threshold the importer actually enforces", () => {
    // The rule lives in the edge function; this constant only exists so the
    // queue can explain a row staged before the rule existed. They run in
    // different runtimes and cannot share a module, so drift is caught here
    // instead of by someone noticing the queue contradicts the importer.
    const src = readFileSync(
      new URL(
        "../../../supabase/functions/import-apify/index.ts",
        import.meta.url,
      ),
      "utf8",
    );
    const m = /const DEFAULT_MIN_SUBSCRIBERS = (\d+);/.exec(src);
    expect(
      m,
      "DEFAULT_MIN_SUBSCRIBERS not found in import-apify",
    ).not.toBeNull();
    expect(Number(m![1])).toBe(MIN_SUBSCRIBERS);
  });
});
