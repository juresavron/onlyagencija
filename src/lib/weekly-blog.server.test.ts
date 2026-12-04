import { beforeEach, describe, expect, it, vi } from "vitest";

const rpc = vi.hoisted(() => vi.fn());
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: { rpc },
}));

import {
  listWeeklyBlogPosts,
  readWeeklyBlogArticle,
} from "./weekly-blog.server";

const profile = (week: string, slug: string) => ({
  week_start: week,
  published_at: `${week}T09:00:00Z`,
  slug,
  name: slug,
  handle: slug,
  recorded_likes: 100,
});

beforeEach(() => rpc.mockReset());

describe("weekly article URL and edition agreement", () => {
  it("passes the archive date to the database and renders that edition", async () => {
    rpc.mockResolvedValue({
      data: [profile("2026-11-15", "earlier-profile")],
      error: null,
    });
    const post = await readWeeklyBlogArticle("hr", "tjedni-izbor-2026-11-15");
    expect(rpc).toHaveBeenCalledWith("get_weekly_creator_profiles", {
      p_site_id: "hr",
      p_week_start: "2026-11-15",
    });
    expect(post?.slug).toBe("tjedni-izbor-2026-11-15");
    expect(post?.weekly?.publishedAt).toBe("2026-11-15T09:00:00Z");
    expect(post?.weekly?.profiles.map((item) => item.slug)).toEqual([
      "earlier-profile",
    ]);
  });

  it("selects the exact slug even if a response includes newer editions", async () => {
    rpc.mockResolvedValue({
      data: [
        profile("2026-11-29", "latest-profile"),
        profile("2026-11-15", "earlier-profile"),
      ],
      error: null,
    });
    const post = await readWeeklyBlogArticle("hr", "tjedni-izbor-2026-11-15");
    expect(post?.slug).toBe("tjedni-izbor-2026-11-15");
    expect(post?.weekly?.profiles[0].slug).toBe("earlier-profile");
  });

  it("returns not found instead of substituting a different week's content", async () => {
    rpc.mockResolvedValue({
      data: [profile("2026-11-29", "latest-profile")],
      error: null,
    });
    expect(
      await readWeeklyBlogArticle("hr", "tjedni-izbor-2026-11-15"),
    ).toBeNull();
  });

  it("rejects an invalid date or another country's weekly prefix before querying", async () => {
    for (const [site, slug] of [
      ["hr", "tjedni-izbor-2026-11-16"],
      ["it", "tjedni-izbor-2026-11-15"],
      ["gb", "tjedni-izbor-2026-11-15"],
    ]) {
      expect(await readWeeklyBlogArticle(site, slug)).toBeNull();
    }
    expect(rpc).not.toHaveBeenCalled();
  });

  it("continues listing all available editions without a date filter", async () => {
    rpc.mockResolvedValue({
      data: [
        profile("2026-11-29", "latest-profile"),
        profile("2026-11-15", "earlier-profile"),
      ],
      error: null,
    });
    const posts = await listWeeklyBlogPosts("hr");
    expect(rpc).toHaveBeenCalledWith("get_weekly_creator_profiles", {
      p_site_id: "hr",
      p_week_start: undefined,
    });
    expect(posts.map((post) => post.slug)).toEqual([
      "tjedni-izbor-2026-11-29",
      "tjedni-izbor-2026-11-15",
    ]);
  });
});
