import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { agencyMarkets } from "../markets";
import { AGENCY_ORIGIN } from "../hosts";
import { agencyCountryPaths, INDEXABLE_AGENCY_MARKETS } from "../seo";
import { blogDocumentSchema, type PublicBlogSummary } from "./contracts";

const publishedRead = vi.hoisted(() => vi.fn());
vi.mock("./public.server", () => ({
  readPublishedBlogSummaries: publishedRead,
}));
import { serveAgencyRequest } from "../production.server";

const documents = blogDocumentSchema
  .array()
  .parse(
    JSON.parse(
      readFileSync(
        new URL("../../../content/agency-blog-launch.json", import.meta.url),
        "utf8",
      ),
    ),
  );
const published: PublicBlogSummary[] = documents.map((document) => ({
  ...document,
  publishedAt: "2026-12-01T10:00:00.000Z",
  updatedAt: "2026-12-03T11:00:00.000Z",
}));
const origins = [
  AGENCY_ORIGIN,
  ...agencyMarkets
    .filter((market) => market.directoryDomain)
    .map((market) => `https://${market.directoryDomain}`),
];
const locations = (xml: string) =>
  [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);

beforeEach(() => {
  publishedRead.mockReset();
});

describe("public blog and collector production perimeter", () => {
  it.each(origins)(
    "allows exact published reads and collector posts on %s",
    async (origin) => {
      const render = vi.fn(() => Response.json({ fixture: true }));
      for (const method of ["GET", "HEAD"]) {
        const request = new Request(
          `${origin}/api/agency-blog?slug=example-post`,
          { method },
        );
        const response = await serveAgencyRequest(request, render);
        expect(response.status).toBe(200);
        expect(render).toHaveBeenLastCalledWith(request);
        expect(response.headers.get("cache-control")).toBe("no-store");
        expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      }
      const event = new Request(`${origin}/api/agency-events`, {
        method: "POST",
        body: "synthetic bounded event",
      });
      expect((await serveAgencyRequest(event, render)).status).toBe(200);
      expect(render).toHaveBeenLastCalledWith(event);
      expect(render).toHaveBeenCalledTimes(3);
    },
  );

  it.each(origins)(
    "rejects writes to the public blog API on %s",
    async (origin) => {
      const render = vi.fn();
      for (const method of ["POST", "PUT", "PATCH", "DELETE"]) {
        const response = await serveAgencyRequest(
          new Request(`${origin}/api/agency-blog`, { method }),
          render,
        );
        expect(response.status).toBe(405);
        expect(response.headers.get("allow")).toBe("GET, HEAD");
      }
      expect(render).not.toHaveBeenCalled();
    },
  );

  it.each(origins)(
    "denies encoded aliases and inherited roots before rendering on %s",
    async (origin) => {
      const render = vi.fn();
      for (const pathname of [
        "/%61pi/agency-blog",
        "/api/%61gency-blog",
        "/api/agency-%62log",
        "/api/agency%252dblog",
        "/api/agency-blog/",
        "/api/agency-blog/private",
        "/api/agency-blog%2fprivate",
        "/%61pi/agency-events",
        "/api/agency-events/",
        "/api/%61gency-events",
        "/api/legacy",
        "/admin/orders",
        "/creators",
        "/_serverFn/content",
      ]) {
        const response = await serveAgencyRequest(
          new Request(origin + pathname),
          render,
        );
        expect(response.status, pathname).toBe(404);
      }
      expect(render).not.toHaveBeenCalled();
    },
  );

  it.each(agencyMarkets.filter((market) => market.directoryDomain))(
    "keeps $label content administration and application records central-only",
    async (market) => {
      const render = vi.fn();
      for (const path of [
        "/agency-admin?section=content",
        "/api/agency-admin/content",
        "/api/agency-admin/analytics",
        "/api/agency-admin/applications",
        "/api/applications",
        "/%61gency-admin",
        "/api/agency-%61dmin/content",
      ])
        for (const method of ["GET", "POST", "PATCH"])
          expect(
            (
              await serveAgencyRequest(
                new Request(`https://${market.directoryDomain}${path}`, {
                  method,
                }),
                render,
              )
            ).status,
            `${method} ${path}`,
          ).toBe(404);
      expect(render).not.toHaveBeenCalled();
    },
  );

  it("keeps inherited global blog routes unavailable and stages internal market blog HTML", async () => {
    const render = vi.fn(
      () =>
        new Response("synthetic article", {
          headers: { "content-type": "text/html" },
        }),
    );
    expect(
      (await serveAgencyRequest(new Request(`${AGENCY_ORIGIN}/blog`), render))
        .status,
    ).toBe(404);
    expect(render).not.toHaveBeenCalled();
    const response = await serveAgencyRequest(
      new Request(`${AGENCY_ORIGIN}/markets/spain/insights/example-post`),
      render,
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it.each(agencyMarkets.filter((market) => market.directoryDomain))(
    "does not serve a foreign market's blog path on $label",
    async (market) => {
      const render = vi.fn();
      const foreign = market.id === "argentina" ? "poland" : "argentina";
      const response = await serveAgencyRequest(
        new Request(
          `https://${market.directoryDomain}/markets/${foreign}/insights/example-post`,
        ),
        render,
      );
      expect(response.status).toBe(404);
      expect(render).not.toHaveBeenCalled();
    },
  );

  it("makes temporary blog render failures retryable without changing article 404s", async () => {
    for (const [renderStatus, expectedStatus] of [
      [500, 503],
      [404, 404],
    ]) {
      const response = await serveAgencyRequest(
        new Request("https://onlytopagencyargentina.com/insights/example-post"),
        () =>
          new Response("synthetic article state", {
            status: renderStatus,
            headers: { "content-type": "text/html" },
          }),
      );
      expect(response.status).toBe(expectedStatus);
      expect(response.headers.get("retry-after")).toBe(
        renderStatus === 500 ? "60" : null,
      );
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      expect(response.headers.get("cache-control")).toBe("no-store");
    }
  });
});

describe("dynamic published country sitemaps", () => {
  it.each(
    INDEXABLE_AGENCY_MARKETS.filter((id) =>
      published.some((post) => post.market === id),
    ),
  )(
    "adds only the published %s article and its actual modification timestamp",
    async (id) => {
      const market = agencyMarkets.find((item) => item.id === id)!;
      const post = published.find((item) => item.market === id)!;
      // Supplying all published markets deliberately verifies the sitemap's
      // second market boundary, independently of the scoped database query.
      publishedRead.mockResolvedValue(published);
      const render = vi.fn();
      const response = await serveAgencyRequest(
        new Request(`https://${market.directoryDomain}/sitemap.xml`),
        render,
      );
      const xml = await response.text();
      expect(publishedRead).toHaveBeenCalledExactlyOnceWith(id);
      expect(locations(xml)).toEqual([
        ...agencyCountryPaths(id).map(
          (path) => `https://${market.directoryDomain}${path}`,
        ),
        `https://${market.directoryDomain}/insights/${post.slug}`,
      ]);
      expect(
        [...xml.matchAll(/<lastmod>(.*?)<\/lastmod>/g)].map(
          (match) => match[1],
        ),
      ).toEqual([post.updatedAt]);
      expect(xml).not.toMatch(
        /draft-only-post|workers\.dev|api\/|agency-admin|onlytopuk/,
      );
      expect(render).not.toHaveBeenCalled();
    },
  );

  it("retains the source sitemap during a publishing-store outage", async () => {
    publishedRead.mockRejectedValue(new Error("synthetic CMS outage"));
    const response = await serveAgencyRequest(
      new Request("https://onlytopagencyargentina.com/sitemap.xml"),
      vi.fn(),
    );
    const xml = await response.text();
    expect(response.status).toBe(200);
    expect(locations(xml)).toEqual(
      agencyCountryPaths("argentina")
        .filter((path) => path !== "/insights")
        .map((path) => `https://onlytopagencyargentina.com${path}`),
    );
    expect(xml).not.toContain("<lastmod>");
  });

  it("does not invent a CMS article for the newly released Ukrainian site", async () => {
    publishedRead.mockResolvedValue(published);
    const response = await serveAgencyRequest(
      new Request("https://onlytopagencyukraine.com/sitemap.xml"),
      vi.fn(),
    );
    const xml = await response.text();
    expect(response.status).toBe(200);
    expect(publishedRead).toHaveBeenCalledExactlyOnceWith("ukraine");
    expect(locations(xml)).toEqual(
      agencyCountryPaths("ukraine")
        .filter((path) => path !== "/insights")
        .map((path) => `https://onlytopagencyukraine.com${path}`),
    );
    expect(xml).not.toContain("<lastmod>");
  });

  it("never queries or lists Worker/local-preview blog articles", async () => {
    publishedRead.mockResolvedValue(published);
    for (const origin of [
      "https://onlytop-agency.worldfans.workers.dev",
      "https://localhost",
    ])
      expect(
        locations(
          await (
            await serveAgencyRequest(
              new Request(`${origin}/sitemap.xml`),
              vi.fn(),
            )
          ).text(),
        ),
      ).toEqual([]);
    expect(publishedRead).not.toHaveBeenCalled();
  });
});
