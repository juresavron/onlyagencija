// Keep released-host coverage independent of the current production attachments.
vi.mock("../seo-release", () => ({
  INDEXABLE_AGENCY_MARKETS: [
    "argentina",
    "spain",
    "romania",
    "portugal",
    "poland",
    "greece",
  ],
}));

import { describe, expect, it, vi } from "vitest";
import {
  handlePublicAgencyBlog,
  readPublishedBlogPost,
  readPublishedBlogSummaries,
} from "./public.server";
import { emptyBlogDocument } from "./contracts";
import { blogCanonical, blogHref, resolveBlogPath } from "./paths";
const timestamp = "2026-12-06T10:00:00.000Z";
const document = {
  ...emptyBlogDocument("spain"),
  title: "A useful planning article",
  description:
    "A practical guide to preparing and reviewing a weekly content plan.",
  excerpt:
    "A useful article introduction which explains the decisions a creator can make before putting a content plan into practice.",
};
const config = {
  url: "https://twdsyvypmqyjsrxjrzih.supabase.co",
  secretKey: "sb_secret_fixture_only",
};
const row = {
  market: "spain",
  slug: document.slug,
  published: document,
  published_at: timestamp,
  published_updated_at: timestamp,
};
const summary = {
  market: "spain",
  slug: document.slug,
  title: document.title,
  description: document.description,
  excerpt: document.excerpt,
  translation_key: null,
  published_at: timestamp,
  published_updated_at: timestamp,
};
const dependencies = (rows: unknown[]) => ({
  configuration: config,
  now: new Date("2026-12-06T11:00:00Z"),
  fetch: vi.fn(async () => Response.json(rows)),
});
describe("published agency article delivery", () => {
  it("selects only published snapshot fields and maps only live modification time", async () => {
    const deps = dependencies([row]);
    const post = await readPublishedBlogPost("spain", document.slug, deps);
    expect(post).toEqual({
      ...document,
      publishedAt: timestamp,
      updatedAt: timestamp,
    });
    const call = (
      deps.fetch.mock.calls as unknown as [string, RequestInit][]
    )[0];
    const url = new URL(call[0]);
    expect(url.origin).toBe(config.url);
    expect(url.searchParams.get("published")).toBe("not.is.null");
    expect(url.searchParams.get("published_at")).toBe(
      "lte.2026-12-06T11:00:00.000Z",
    );
    expect(url.searchParams.get("select")).not.toContain("draft");
    expect(call[1]).toMatchObject({ redirect: "error", cache: "no-store" });
    expect(JSON.stringify(post)).not.toContain(config.secretKey);
  });
  it("reads metadata without fetching full article bodies and does not cache across markets", async () => {
    const deps = dependencies([summary]);
    await readPublishedBlogSummaries("spain", deps);
    await readPublishedBlogSummaries("spain", deps);
    expect(deps.fetch).toHaveBeenCalledTimes(2);
    const url = new URL((deps.fetch.mock.calls as unknown as [string][])[0][0]);
    expect(url.searchParams.get("select")).toContain("title:published->>title");
    expect(url.searchParams.get("select")).not.toContain("sections");
    await expect(
      readPublishedBlogSummaries("poland", deps),
    ).rejects.toMatchObject({ status: 503 });
  });
  it("returns 404 for absent drafts, 503 for backend errors, and never forwards keys to another project", async () => {
    const absent = dependencies([]);
    const result = await handlePublicAgencyBlog(
      new Request(
        "https://onlytop-agency.worldfans.workers.dev/api/agency-blog?market=spain&slug=new-article",
      ),
      absent,
    );
    expect(result.status).toBe(404);
    const failed = {
      ...dependencies([]),
      fetch: vi.fn(async () =>
        Response.json({ diagnostic: "private" }, { status: 500 }),
      ),
    };
    expect(
      (
        await handlePublicAgencyBlog(
          new Request("https://onlytopspain.eu/api/agency-blog"),
          failed,
        )
      ).status,
    ).toBe(503);
    const wrong = dependencies([]);
    await expect(
      readPublishedBlogSummaries("spain", {
        ...wrong,
        configuration: { ...config, url: "https://different.supabase.co" },
      }),
    ).rejects.toMatchObject({ status: 503 });
    expect(wrong.fetch).not.toHaveBeenCalled();
  });
  it("forces the country host market and rejects cross-market or unknown-host requests before storage", async () => {
    for (const url of [
      "https://onlytopspain.eu/api/agency-blog?market=poland",
      "https://unknown.invalid/api/agency-blog",
      "https://onlytopspain.eu/api/agency-blog?email=private",
    ]) {
      const deps = dependencies([]);
      const response = await handlePublicAgencyBlog(new Request(url), deps);
      expect([400, 404]).toContain(response.status);
      expect(deps.fetch).not.toHaveBeenCalled();
    }
    const deps = dependencies([summary]);
    expect(
      (
        await handlePublicAgencyBlog(
          new Request("https://onlytopspain.eu/api/agency-blog"),
          deps,
        )
      ).status,
    ).toBe(200);
  });
  it("rejects unexpectedly future or mismatched published records", async () => {
    for (const value of [
      { ...row, published_at: "2027-01-01T00:00:00Z" },
      { ...row, published: { ...document, market: "poland" } },
    ])
      await expect(
        readPublishedBlogPost("spain", document.slug, dependencies([value])),
      ).rejects.toMatchObject({ status: 503 });
  });
  it("preserves source guide namespaces and keeps staged canonical URLs on the central host", () => {
    expect(blogHref("spain", "weekly-plan", true)).toBe(
      "/insights/weekly-plan",
    );
    expect(blogHref("spain", "weekly-plan")).toBe(
      "/markets/spain/insights/weekly-plan",
    );
    expect(resolveBlogPath("spain", "/guias")).toBeUndefined();
    expect(resolveBlogPath("spain", "/insights/../private")).toBeUndefined();
    expect(blogCanonical("spain", "weekly-plan")).toBe(
      "https://onlytopspain.eu/insights/weekly-plan",
    );
    expect(blogCanonical("spain", "weekly-plan", false)).toBe(
      "https://onlytop-agency.worldfans.workers.dev/markets/spain/insights/weekly-plan",
    );
    expect(blogCanonical("ukraine", "weekly-plan")).toBe(
      "https://onlytop-agency.worldfans.workers.dev/markets/ukraine/insights/weekly-plan",
    );
    expect(blogCanonical("global", "weekly-plan")).toBe(
      "https://onlytop-agency.worldfans.workers.dev/insights/weekly-plan",
    );
  });
});
