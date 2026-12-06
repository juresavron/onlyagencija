import { z } from "zod";
import { resolveAgencyHost } from "../hosts";
import { ONLYAGENCIJA_SUPABASE_ORIGIN } from "../applications.supabase.server";
import {
  blogDocumentSchema,
  blogMarketSchema,
  blogSlugSchema,
  type BlogMarket,
  type PublicBlogPost,
  type PublicBlogSummary,
} from "./contracts";
import { BLOG_TABLE, BlogError } from "./content.server";
type Configuration = { url: string; secretKey: string };
export type PublicBlogDependencies = {
  configuration?: Configuration;
  fetch?: typeof globalThis.fetch;
  now?: Date;
};
const unavailable = () =>
  new BlogError(
    503,
    "unavailable",
    "Articles are temporarily unavailable. Please try again.",
  );
const time = z.string().datetime({ offset: true });
const summarySchema = z.object({
  market: blogMarketSchema,
  slug: blogSlugSchema,
  title: z.string().min(8).max(160),
  description: z.string().min(40).max(320),
  excerpt: z.string().min(60).max(2000),
  translation_key: z.string().nullable(),
  published_at: time,
  published_updated_at: time,
});
async function configuration(dependencies: PublicBlogDependencies) {
  let config = dependencies.configuration;
  if (!config) {
    let bindings: {
      ONLYAGENCIJA_SUPABASE_URL?: string;
      ONLYAGENCIJA_SUPABASE_SECRET_KEY?: string;
    };
    if (import.meta.env.DEV) bindings = process.env;
    else {
      // @ts-expect-error Native Cloudflare runtime bindings.
      const { env } = await import("cloudflare:workers");
      bindings = env;
    }
    config = {
      url: bindings.ONLYAGENCIJA_SUPABASE_URL ?? ONLYAGENCIJA_SUPABASE_ORIGIN,
      secretKey: bindings.ONLYAGENCIJA_SUPABASE_SECRET_KEY ?? "",
    };
  }
  let url: URL;
  try {
    url = new URL(config.url);
  } catch {
    throw unavailable();
  }
  if (
    url.origin !== ONLYAGENCIJA_SUPABASE_ORIGIN ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    url.username ||
    url.password ||
    !config.secretKey.trim()
  )
    throw unavailable();
  return { url: url.origin, secretKey: config.secretKey };
}
async function queryRows(
  query: URLSearchParams,
  dependencies: PublicBlogDependencies,
): Promise<unknown[]> {
  const config = await configuration(dependencies);
  const headers = new Headers({
    apikey: config.secretKey,
    accept: "application/json",
  });
  if (/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(config.secretKey))
    headers.set("authorization", `Bearer ${config.secretKey}`);
  try {
    const response = await (dependencies.fetch ?? globalThis.fetch)(
      `${config.url}/rest/v1/${BLOG_TABLE}?${query}`,
      {
        headers,
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      },
    );
    if (!response.ok) {
      await response.body?.cancel();
      throw unavailable();
    }
    if (Number(response.headers.get("content-length")) > 512 * 1024) {
      await response.body?.cancel();
      throw unavailable();
    }
    const text = await response.text();
    if (new TextEncoder().encode(text).length > 512 * 1024) throw unavailable();
    const rows = JSON.parse(text);
    if (!Array.isArray(rows)) throw unavailable();
    return rows;
  } catch {
    throw unavailable();
  }
}
function publishedQuery(dependencies: PublicBlogDependencies) {
  const now = dependencies.now ?? new Date();
  if (!Number.isFinite(now.getTime())) throw unavailable();
  return new URLSearchParams({
    published: "not.is.null",
    published_at: `lte.${now.toISOString()}`,
  });
}
/** A fresh, market-scoped read; only metadata from the published snapshot. */
export async function readPublishedBlogSummaries(
  market?: string,
  dependencies: PublicBlogDependencies = {},
): Promise<PublicBlogSummary[]> {
  if (market !== undefined && !blogMarketSchema.safeParse(market).success)
    throw new BlogError(400, "invalid_request", "Unknown article market.");
  const query = publishedQuery(dependencies);
  query.set(
    "select",
    "market,slug,published_at,published_updated_at,title:published->>title,description:published->>description,excerpt:published->>excerpt,translation_key:published->>translationKey",
  );
  query.set("order", "published_at.desc,id.asc");
  query.set("limit", "100");
  if (market) query.set("market", `eq.${market}`);
  const output: PublicBlogSummary[] = [];
  for (let page = 0; page < 10; page++) {
    query.set("offset", String(page * 100));
    const rows = await queryRows(query, dependencies);
    if (rows.length > 100) throw unavailable();
    for (const raw of rows) {
      const parsed = summarySchema.safeParse(raw);
      if (!parsed.success) throw unavailable();
      const row = parsed.data;
      if (
        (market && row.market !== market) ||
        Date.parse(row.published_at) >
          Date.parse(query.get("published_at")!.slice(4))
      )
        throw unavailable();
      output.push({
        market: row.market,
        slug: row.slug,
        title: row.title,
        description: row.description,
        excerpt: row.excerpt,
        translationKey: row.translation_key,
        publishedAt: row.published_at,
        updatedAt: row.published_updated_at,
      });
    }
    if (rows.length < 100) return output;
  }
  throw unavailable();
}
export async function readPublishedBlogPost(
  market: BlogMarket,
  slug: string,
  dependencies: PublicBlogDependencies = {},
): Promise<PublicBlogPost | null> {
  if (
    !blogMarketSchema.safeParse(market).success ||
    !blogSlugSchema.safeParse(slug).success
  )
    return null;
  const query = publishedQuery(dependencies);
  query.set(
    "select",
    "market,slug,published,published_at,published_updated_at",
  );
  query.set("market", `eq.${market}`);
  query.set("slug", `eq.${slug}`);
  query.set("limit", "1");
  const found = await queryRows(query, dependencies);
  if (!found.length) return null;
  if (found.length !== 1) throw unavailable();
  const parsed = z
    .object({
      market: blogMarketSchema,
      slug: blogSlugSchema,
      published: blogDocumentSchema,
      published_at: time,
      published_updated_at: time,
    })
    .safeParse(found[0]);
  if (!parsed.success) throw unavailable();
  const row = parsed.data;
  if (
    row.market !== market ||
    row.slug !== slug ||
    row.published.market !== market ||
    row.published.slug !== slug ||
    Date.parse(row.published_at) >
      Date.parse(query.get("published_at")!.slice(4))
  )
    throw unavailable();
  return {
    ...row.published,
    publishedAt: row.published_at,
    updatedAt: row.published_updated_at,
  };
}
export type PublicBlogData =
  | { market: BlogMarket; posts: PublicBlogSummary[] }
  | {
      market: BlogMarket;
      post: PublicBlogPost | null;
      peers: PublicBlogSummary[];
    };
export async function readPublicBlogData(
  market: BlogMarket,
  slug?: string,
  dependencies: PublicBlogDependencies = {},
): Promise<PublicBlogData> {
  if (!slug)
    return {
      market,
      posts: await readPublishedBlogSummaries(market, dependencies),
    };
  const post = await readPublishedBlogPost(market, slug, dependencies);
  const peers = post?.translationKey
    ? (await readPublishedBlogSummaries(undefined, dependencies)).filter(
        (peer) => peer.translationKey === post.translationKey,
      )
    : [];
  return { market, post, peers };
}
export async function handlePublicAgencyBlog(
  request: Request,
  dependencies: PublicBlogDependencies = {},
) {
  const headers = {
    "cache-control": "no-store",
    "x-robots-tag": "noindex, nofollow",
    "x-content-type-options": "nosniff",
  };
  try {
    if (!["GET", "HEAD"].includes(request.method))
      return Response.json(
        { code: "method_not_allowed" },
        { status: 405, headers: { ...headers, allow: "GET, HEAD" } },
      );
    const url = new URL(request.url);
    const host = resolveAgencyHost(url.hostname);
    if (!host) throw new BlogError(404, "not_found", "Not found.");
    if (
      [...url.searchParams.keys()].some(
        (key) => !["market", "slug"].includes(key),
      )
    )
      throw new BlogError(400, "invalid_request", "Check the article request.");
    const market =
      host.kind === "country"
        ? host.market.id
        : (url.searchParams.get("market") ?? "global");
    if (
      host.kind === "country" &&
      url.searchParams.has("market") &&
      url.searchParams.get("market") !== market
    )
      throw new BlogError(
        400,
        "invalid_request",
        "The hostname determines the article market.",
      );
    const parsed = blogMarketSchema.safeParse(market);
    const slug = url.searchParams.get("slug") ?? undefined;
    if (!parsed.success || (slug && !blogSlugSchema.safeParse(slug).success))
      throw new BlogError(400, "invalid_request", "Check the article request.");
    const data = await readPublicBlogData(parsed.data, slug, dependencies);
    if ("post" in data && !data.post)
      throw new BlogError(404, "not_found", "Article not found.");
    return new Response(
      request.method === "HEAD" ? null : JSON.stringify(data),
      {
        headers: {
          ...headers,
          "content-type": "application/json; charset=utf-8",
        },
      },
    );
  } catch (error) {
    const failure = error instanceof BlogError ? error : unavailable();
    return Response.json(
      { code: failure.code, error: failure.message },
      { status: failure.status, headers },
    );
  }
}
