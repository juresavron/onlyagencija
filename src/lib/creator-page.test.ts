import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Tables } from "@/integrations/supabase/types";
import { pickSimilar } from "./similar-rank";
import { rotationSlot, sortByRank } from "./best-rank";

const state = vi.hoisted(() => ({
  rows: [] as unknown[],
  error: null as Error | null,
  queries: vi.fn(),
  filters: vi.fn(),
}));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => {
    let validate = (value: unknown) => value;
    const builder = {
      inputValidator: (fn: typeof validate) => {
        validate = fn;
        return builder;
      },
      handler:
        (fn: (input: { data: unknown }) => unknown) =>
        (input: { data: unknown }) =>
          fn({ data: validate(input.data) }),
    };
    return builder;
  },
}));
vi.mock("@/lib/demo-fixtures.server", () => ({
  demoFixturesEnabled: () => false,
}));
vi.mock("@/integrations/supabase/client-anon.server", () => ({
  supabasePublic: {
    from: () => {
      state.queries();
      const builder = {
        select: () => builder,
        eq: (key: string, value: unknown) => {
          state.filters(key, value);
          return builder;
        },
        order: async () => ({ data: state.rows, error: state.error }),
      };
      return builder;
    },
  },
}));
import { getCreatorPage, mapCreatorRow } from "./creators.functions";

type Row = Tables<"creators">;
function row(slug: string, managed = false, likes = "100"): Row {
  return {
    slug,
    name: "Lena",
    handle: slug,
    site_id: "gr",
    city: "Athens",
    city_slug: "athens",
    bio: "Public biography",
    bio_long: "",
    description: "",
    categories: ["Fitness"],
    image: "",
    cover: "",
    subscribers: "",
    likes,
    posts: 1,
    media: 1,
    price: 9,
    price_full: null,
    free_trial: true,
    verified: true,
    trending: false,
    languages: ["EL"],
    response_time: "private unverified",
    fact_evidence: {},
    is_managed: managed,
    is_visible: true,
    joined: "2026-01-01",
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-10-30T00:00:00Z",
    profile_url: `https://onlyfans.com/${slug}`,
    instagram: "",
    tiktok: "",
    telegram: "",
  } as Row;
}
beforeEach(() => {
  state.rows = [
    row("a"),
    row("b", true, "200"),
    row("c", false, "300"),
    row("d"),
  ];
  state.error = null;
  state.queries.mockClear();
  state.filters.mockClear();
});
describe("combined public profile payload", () => {
  it("uses one visible tenant query and preserves ranking, suggestions and metadata privacy", async () => {
    const result = await getCreatorPage({ data: { siteId: "gr", slug: "a" } });
    expect(state.queries).toHaveBeenCalledOnce();
    expect(state.filters.mock.calls).toEqual([
      ["site_id", "gr"],
      ["is_visible", true],
    ]);
    const raw = state.rows as Row[];
    const expected = sortByRank(
      raw,
      (r) => ({
        managed: r.is_managed ?? false,
        subscribers: r.subscribers,
        likes: r.likes,
        trending: r.trending,
        verified: r.verified,
        joined: r.joined,
      }),
      rotationSlot(),
    ).map(mapCreatorRow);
    expect(result.creators).toEqual(expected);
    expect(result.similar).toEqual(
      pickSimilar(
        raw.map(mapCreatorRow),
        "a",
        new Set(["b"]),
        3,
        rotationSlot(),
      ),
    );
    expect(result.meta).toMatchObject({
      slug: "a",
      handle: "a",
      verified: false,
      free_trial: false,
    });
    const serialized = JSON.stringify(result);
    expect(serialized).not.toContain("is_managed");
    expect(serialized).not.toContain("fact_evidence");
    expect(serialized).not.toContain("private unverified");
  });
  it("keeps an absent or hidden profile absent while providing the legacy-redirect roster", async () => {
    const result = await getCreatorPage({
      data: { siteId: "gr", slug: "not-visible" },
    });
    expect(result.meta).toBeNull();
    expect(result.creators).toHaveLength(4);
  });
  it("throws data failures instead of returning a false missing-profile result", async () => {
    state.error = new Error("database unavailable");
    await expect(
      getCreatorPage({ data: { siteId: "gr", slug: "a" } }),
    ).rejects.toThrow("database unavailable");
  });
});
