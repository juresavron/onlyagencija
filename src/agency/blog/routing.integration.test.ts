import { promotedMarkets } from "../seo-release";
import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { agencyMarkets } from "../markets";
import { AGENCY_ORIGIN, resolveAgencyHost, rewriteAgencyUrl } from "../hosts";
import { agencyLocaleMarket } from "../locale";
import { buildAgencyHead, INDEXABLE_AGENCY_MARKETS } from "../seo";
import {
  blogDocumentSchema,
  type PublicBlogPost,
  type PublicBlogSummary,
} from "./contracts";
import { blogCanonical, blogHref, resolveBlogPath } from "./paths";

const publicRead = vi.hoisted(() => vi.fn());
vi.mock("./functions", () => ({ loadPublicBlog: publicRead }));
import { blogPageHead, loadBlogPage, type BlogPageData } from "./page";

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
const publishedAt = "2026-12-01T10:00:00.000Z";
const updatedAt = "2026-12-03T11:00:00.000Z";
const posts: PublicBlogPost[] = documents.map((document) => ({
  ...document,
  publishedAt,
  updatedAt,
}));
const peers: PublicBlogSummary[] = posts;
const contextFor = (marketId: string) => {
  const market = agencyMarkets.find((item) => item.id === marketId)!;
  const host = resolveAgencyHost(market.directoryDomain ?? "localhost")!;
  const post = posts.find((item) => item.market === marketId) ?? {
    ...posts[0],
    market: marketId as PublicBlogPost["market"],
  };
  return { market, host, post };
};
const dataFor = (post: PublicBlogPost): BlogPageData => ({
  market: post.market,
  post,
  posts: [],
  peers,
});
const meta = (head: ReturnType<typeof blogPageHead>, name: string) =>
  head.meta?.find((item) => item.name === name || item.property === name)
    ?.content;
const schemas = (head: ReturnType<typeof blogPageHead>) =>
  head.scripts?.map((script) => JSON.parse(script.children)) ?? [];

describe("published blog routing and language context", () => {
  it.each(agencyMarkets)(
    "keeps $locale context for public and central $label articles",
    (market) => {
      const { post } = contextFor(market.id);
      const internal = blogHref(post.market, post.slug)!;
      expect(resolveBlogPath(post.market, internal)).toEqual({
        market: market.id,
        slug: post.slug,
      });
      expect(
        agencyLocaleMarket(
          resolveAgencyHost("localhost"),
          internal,
          "?market=greece",
        )?.locale,
      ).toBe(market.locale);
      if (!market.directoryDomain) {
        expect(
          rewriteAgencyUrl(new URL(AGENCY_ORIGIN + internal), "input"),
        ).toBeUndefined();
        return;
      }
      const publicUrl = new URL(
        `https://${market.directoryDomain}${blogHref(post.market, post.slug, true)}?market=spain#article-section-2`,
      );
      const original = publicUrl.href;
      const rewritten = rewriteAgencyUrl(publicUrl, "input")!;
      expect(rewritten.pathname).toBe(internal);
      expect(rewritten.search).toBe(publicUrl.search);
      expect(rewritten.hash).toBe(publicUrl.hash);
      expect(publicUrl.href).toBe(original);
      expect(rewriteAgencyUrl(rewritten, "output")?.href).toBe(original);
      expect(
        agencyLocaleMarket(
          resolveAgencyHost(market.directoryDomain),
          internal,
          "?market=poland",
        )?.id,
      ).toBe(market.id);
      expect(
        rewriteAgencyUrl(
          new URL(
            `https://${market.directoryDomain}/markets/${market.id === "spain" ? "greece" : "spain"}/insights/example-post`,
          ),
          "output",
        ),
      ).toBeUndefined();
    },
  );

  it("keeps global English independent of a query market and rejects unknown slugs", () => {
    expect(
      agencyLocaleMarket(
        resolveAgencyHost("localhost"),
        "/insights/example-post",
        "?market=spain",
      ),
    ).toBeUndefined();
    expect(resolveBlogPath("global", "/insights/example-post")).toEqual({
      market: "global",
      slug: "example-post",
    });
    for (const path of [
      "/insights/a/b",
      "/insights/../private",
      "/insights/Bad_Slug",
      "/insights/%61rticle",
    ])
      expect(resolveBlogPath("global", path)).toBeUndefined();
  });
});

describe("blog loader metadata ownership and publication boundaries", () => {
  beforeEach(() => {
    publicRead.mockReset();
  });

  it.each(agencyMarkets)(
    "keeps the root head minimal for $label blog routes",
    (market) => {
      const { host, post } = contextFor(market.id);
      for (const pathname of [
        blogHref(post.market)!,
        blogHref(post.market, post.slug)!,
      ]) {
        const head = buildAgencyHead({ host, pathname, marketId: market.id });
        expect(head.meta.some((item) => "title" in item)).toBe(false);
        expect(
          head.meta.some(
            (item) =>
              "name" in item && ["robots", "description"].includes(item.name!),
          ),
        ).toBe(false);
        expect(
          head.links.filter((item) =>
            ["canonical", "alternate"].includes(item.rel),
          ),
        ).toEqual([]);
        expect(head.scripts).toEqual([]);
        expect(head.links.some((item) => item.rel === "preload")).toBe(true);
      }
    },
  );

  it("does not inject home metadata on global blog routes", () => {
    const head = buildAgencyHead({
      host: resolveAgencyHost("localhost"),
      pathname: "/insights",
    });
    expect(head.meta.some((item) => "title" in item)).toBe(false);
    expect(head.scripts).toEqual([]);
    expect(head.links.some((item) => item.rel === "canonical")).toBe(false);
  });

  it.each(agencyMarkets)(
    "sets the $locale article language, canonical, real fixture dates and release state",
    (market) => {
      const { host, post } = contextFor(market.id);
      const head = blogPageHead(dataFor(post), host);
      const released = INDEXABLE_AGENCY_MARKETS.includes(market.id);
      const canonical = released
        ? `https://${market.directoryDomain}/insights/${post.slug}`
        : `${AGENCY_ORIGIN}/markets/${market.id}/insights/${post.slug}`;
      expect(head.links?.find((item) => item.rel === "canonical")?.href).toBe(
        canonical,
      );
      expect(meta(head, "robots")).toMatch(
        released ? /^index, follow/ : /^noindex, nofollow/,
      );
      expect(meta(head, "og:locale")).toBe(market.locale.replace("-", "_"));
      expect(meta(head, "og:title")).toBe(`${post.title} | Onlytop Agency`);
      expect(meta(head, "og:type")).toBe("article");
      expect(
        schemas(head).find((item) => item["@type"] === "Article"),
      ).toMatchObject({
        url: canonical,
        inLanguage: market.locale,
        datePublished: publishedAt,
        dateModified: updatedAt,
        author: { "@id": `${AGENCY_ORIGIN}/#organization` },
      });
      const articleSchema = schemas(head).find(
        (item) => item["@type"] === "Article",
      );
      const organizationSchema = schemas(head).find(
        (item) => item["@id"] === articleSchema.author["@id"],
      );
      expect(organizationSchema).toMatchObject({
        "@type": "Organization",
        name: "Onlytop Agency",
        url: `${AGENCY_ORIGIN}/`,
        logo: `${AGENCY_ORIGIN}/agency/mark.svg`,
      });
      expect(articleSchema.publisher["@id"]).toBe(organizationSchema["@id"]);
      expect(schemas(head).some((item) => item["@type"] === "Person")).toBe(
        false,
      );
      const central = blogPageHead(
        dataFor(post),
        resolveAgencyHost("localhost"),
      );
      expect(meta(central, "robots")).toBe("noindex, nofollow");
      expect(
        central.links?.find((item) => item.rel === "canonical")?.href,
      ).toBe(`${AGENCY_ORIGIN}/markets/${market.id}/insights/${post.slug}`);
      expect(central.links?.filter((item) => item.rel === "alternate")).toEqual(
        [],
      );
    },
  );

  it("publishes reciprocal alternates only for actual released translations", () => {
    const staged = ["spain", "portugal", "united-kingdom"].map(
      (id) => contextFor(id).post,
    );
    const unrelated = {
      ...posts[1],
      slug: "different-topic",
      translationKey: "different-topic",
    };
    const allPeers = [...peers, ...staged, unrelated];
    const publishedMarkets = promotedMarkets.filter((market) =>
      posts.some((post) => post.market === market),
    );
    const alternates = publishedMarkets.map((market) => {
      const post = posts.find((item) => item.market === market)!;
      return blogPageHead(
        { ...dataFor(post), peers: allPeers },
        contextFor(market).host,
      ).links?.filter((item) => item.rel === "alternate");
    });
    expect(alternates[0]).toHaveLength(publishedMarkets.length + 1);
    const english = blogPageHead(
      { ...dataFor(posts[0]), peers: allPeers },
      resolveAgencyHost("onlytopagency.com"),
    );
    expect(meta(english, "robots")).toMatch(/^index, follow/);
    expect(english.links?.filter((item) => item.rel === "alternate")).toEqual(
      alternates[0],
    );
    for (const links of alternates) expect(links).toEqual(alternates[0]);
    expect(
      alternates[0]?.map((item) =>
        "hrefLang" in item ? item.hrefLang : undefined,
      ),
    ).toEqual(["en-GB", "es-AR", "pl-PL", "el-GR"]);
    expect(JSON.stringify(alternates)).not.toMatch(
      /workers\.dev|romania|ukraine|different-topic|onlytopuk/,
    );
    const selfOnly = blogPageHead(
      { ...dataFor(posts[1]), peers: [posts[1]] },
      contextFor("argentina").host,
    );
    expect(selfOnly.links?.filter((item) => item.rel === "alternate")).toEqual(
      [],
    );
  });

  it("keeps global articles and empty country indexes noindexed", () => {
    const global = blogPageHead(
      dataFor(posts[0]),
      resolveAgencyHost("localhost"),
    );
    expect(meta(global, "robots")).toBe("noindex, nofollow");
    expect(meta(global, "og:locale")).toBe("en_GB");
    expect(global.links?.find((item) => item.rel === "canonical")?.href).toBe(
      `${AGENCY_ORIGIN}/insights/${posts[0].slug}`,
    );
    for (const market of agencyMarkets) {
      const head = blogPageHead(
        { market: market.id as PublicBlogPost["market"], posts: [], peers: [] },
        contextFor(market.id).host,
      );
      expect(meta(head, "robots")).toBe("noindex, nofollow");
      expect(schemas(head).some((item) => item["@type"] === "Article")).toBe(
        false,
      );
      expect(JSON.stringify(schemas(head))).not.toMatch(
        /datePublished|dateModified/,
      );
    }
  });

  it("does not index another country's article under a mismatched host", () => {
    const post = posts.find((item) => item.market === "poland")!;
    const head = blogPageHead(dataFor(post), contextFor("spain").host);
    expect(meta(head, "robots")).toBe("noindex, nofollow");
    expect(meta(head, "og:locale")).toBe("pl_PL");
    expect(head.links?.find((item) => item.rel === "canonical")?.href).toBe(
      `${AGENCY_ORIGIN}/markets/poland/insights/${post.slug}`,
    );
    expect(head.links?.filter((item) => item.rel === "alternate")).toEqual([]);
  });

  it("refuses an unpublished or absent article and never guesses a market", async () => {
    publicRead.mockResolvedValueOnce({
      market: "spain",
      post: null,
      peers: [],
    });
    await expect(
      loadBlogPage("spain", "draft-only-post"),
    ).rejects.toMatchObject({ isNotFound: true });
    expect(publicRead).toHaveBeenCalledWith("spain", "draft-only-post");
    publicRead.mockClear();
    await expect(
      loadBlogPage("germany", "draft-only-post"),
    ).rejects.toMatchObject({ isNotFound: true });
    expect(publicRead).not.toHaveBeenCalled();
    expect(blogCanonical("spain", "example-post", false)).toBe(
      `${AGENCY_ORIGIN}/markets/spain/insights/example-post`,
    );
  });
});
