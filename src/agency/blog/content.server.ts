import { z } from "zod";
import {
  blogDocumentSchema,
  blogMarketSchema,
  publishProblem,
  type BlogAdminPost,
  type BlogSummary,
} from "./contracts";
export const BLOG_TABLE = "onlyagencija_blog_posts";
export type AgencyContentContext = {
  send: (path: string, init?: RequestInit) => Promise<Response>;
  userId: string;
};
export class BlogError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}
const invalid = (message = "Check the article details.") =>
  new BlogError(400, "invalid_request", message);
const unavailable = () =>
  new BlogError(
    503,
    "unavailable",
    "The publishing service is unavailable. Please try again.",
  );
const conflict = () =>
  new BlogError(
    409,
    "conflict",
    "This article changed. Reload it before saving again.",
  );
export const blogRowSchema = z.object({
  id: z.string().uuid(),
  market: blogMarketSchema,
  slug: z.string(),
  revision: z.number().int().safe().nonnegative(),
  draft: blogDocumentSchema,
  published: blogDocumentSchema.nullable(),
  published_at: z.string().datetime({ offset: true }).nullable(),
  published_updated_at: z.string().datetime({ offset: true }).nullable(),
  published_revision: z.number().int().safe().nonnegative().nullable(),
  created_at: z.string().datetime({ offset: true }),
  updated_at: z.string().datetime({ offset: true }),
});
export type BlogRow = z.infer<typeof blogRowSchema>;
export function blogAdminPost(row: BlogRow): BlogAdminPost {
  return {
    id: row.id,
    market: row.market,
    slug: row.slug,
    revision: row.revision,
    draft: row.draft,
    published: row.published,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
function summary(row: BlogRow): BlogSummary {
  return {
    id: row.id,
    market: row.market,
    slug: row.slug,
    revision: row.revision,
    title: row.draft.title,
    publishedAt: row.published_at,
    updatedAt: row.updated_at,
    hasUnpublishedChanges: row.revision !== row.published_revision,
    isPublished: row.published !== null,
  };
}
function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: {
      "cache-control": "no-store",
      "x-robots-tag": "noindex, nofollow",
      "referrer-policy": "no-referrer",
      "x-content-type-options": "nosniff",
    },
  });
}
async function body(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    throw invalid("Send JSON article details.");
  if (Number(request.headers.get("content-length")) > 128 * 1024)
    throw invalid("The article is too large.");
  const reader = request.body?.getReader();
  let total = 0;
  const chunks: Uint8Array[] = [];
  if (!reader) throw invalid();
  try {
    while (true) {
      const result = await reader.read();
      if (result.done) break;
      total += result.value.length;
      if (total > 128 * 1024) {
        await reader.cancel();
        throw invalid("The article is too large.");
      }
      chunks.push(result.value);
    }
  } finally {
    reader.releaseLock();
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  try {
    return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw invalid();
  }
}
async function rows(
  context: AgencyContentContext,
  query: URLSearchParams,
  init?: RequestInit,
): Promise<BlogRow[]> {
  const response = await context.send(`/rest/v1/${BLOG_TABLE}?${query}`, init);
  if (!response.ok) {
    await response.body?.cancel();
    if (response.status === 409) throw conflict();
    throw unavailable();
  }
  const parsed = z
    .array(blogRowSchema)
    .safeParse(await response.json().catch(() => null));
  if (!parsed.success) throw unavailable();
  return parsed.data;
}
const select =
  "id,market,slug,revision,draft,published,published_at,published_updated_at,published_revision,created_at,updated_at";
async function read(context: AgencyContentContext, id: string) {
  const found = await rows(
    context,
    new URLSearchParams({ id: `eq.${id}`, select, limit: "1" }),
  );
  if (found.length !== 1)
    throw new BlogError(404, "not_found", "The article was not found.");
  return found[0];
}
/** Called only after the parent admin boundary has verified Auth and origin. */
export async function handleAgencyContent(
  request: Request,
  context: AgencyContentContext,
): Promise<Response | undefined> {
  const namespace = new URL(request.url).pathname.replace(
    /^\/api\/agency-admin/,
    "",
  );
  if (!/^\/content(?:\/|$)/.test(namespace)) return undefined;
  try {
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api\/agency-admin/, "");
    if (!z.string().uuid().safeParse(context.userId).success)
      throw unavailable();
    if (path === "/content" && request.method === "GET") {
      if (
        [...url.searchParams.keys()].some(
          (key) => !["market", "page"].includes(key),
        )
      )
        throw invalid();
      const market = url.searchParams.get("market");
      if (market && !blogMarketSchema.safeParse(market).success)
        throw invalid();
      const page = z.coerce
        .number()
        .int()
        .min(1)
        .max(1000)
        .parse(url.searchParams.get("page") ?? 1);
      const query = new URLSearchParams({
        select:
          "id,market,slug,revision,title:draft->>title,published_at,published_revision,updated_at",
        order: "updated_at.desc,id.asc",
        limit: "26",
        offset: String((page - 1) * 25),
      });
      if (market) query.set("market", `eq.${market}`);
      const response = await context.send(`/rest/v1/${BLOG_TABLE}?${query}`);
      if (!response.ok) {
        await response.body?.cancel();
        throw unavailable();
      }
      const found = z
        .array(
          z.object({
            id: z.string().uuid(),
            market: blogMarketSchema,
            slug: z.string(),
            revision: z.number().int().safe().nonnegative(),
            title: z.string(),
            published_at: z.string().datetime({ offset: true }).nullable(),
            published_revision: z
              .number()
              .int()
              .safe()
              .nonnegative()
              .nullable(),
            updated_at: z.string().datetime({ offset: true }),
          }),
        )
        .max(26)
        .safeParse(await response.json().catch(() => null));
      if (!found.success) throw unavailable();
      return json({
        items: found.data.slice(0, 25).map((row) => ({
          id: row.id,
          market: row.market,
          slug: row.slug,
          revision: row.revision,
          title: row.title,
          publishedAt: row.published_at,
          updatedAt: row.updated_at,
          hasUnpublishedChanges: row.revision !== row.published_revision,
          isPublished: row.published_revision !== null,
        })),
        page,
        hasMore: found.data.length > 25,
      });
    }
    if (path === "/content" && request.method === "POST") {
      const input = z
        .object({ document: blogDocumentSchema })
        .strict()
        .safeParse(await body(request));
      if (!input.success) throw invalid();
      const now = new Date().toISOString();
      const document = input.data.document;
      const found = await rows(context, new URLSearchParams({ select }), {
        method: "POST",
        headers: {
          "content-type": "application/json",
          prefer: "return=representation",
        },
        body: JSON.stringify({
          market: document.market,
          slug: document.slug,
          draft: document,
          revision: 0,
          updated_by: context.userId,
          created_at: now,
          updated_at: now,
        }),
      });
      if (found.length !== 1) throw unavailable();
      return json({ post: blogAdminPost(found[0]) }, 201);
    }
    const match = path.match(
      /^\/content\/([0-9a-f-]{36})(?:\/(publish|unpublish))?$/i,
    );
    if (!match || !z.string().uuid().safeParse(match[1]).success)
      throw new BlogError(404, "not_found", "The article was not found.");
    const id = match[1];
    const action = match[2];
    if (!action && request.method === "GET")
      return json({ post: blogAdminPost(await read(context, id)) });
    if (
      (!action && request.method !== "PUT") ||
      (action && request.method !== "POST")
    )
      throw new BlogError(
        405,
        "invalid_request",
        "Use the article editor to make this change.",
      );
    const schema = z
      .object({
        expectedRevision: z.number().int().safe().nonnegative(),
        ...(!action ? { document: blogDocumentSchema } : {}),
      })
      .strict();
    const input = schema.safeParse(await body(request));
    if (!input.success) throw invalid();
    const current = await read(context, id);
    if (current.revision !== input.data.expectedRevision) throw conflict();
    const now = new Date().toISOString();
    const change: Record<string, unknown> = {
      revision: current.revision + 1,
      updated_at: now,
      updated_by: context.userId,
    };
    if (!action) {
      const document = blogDocumentSchema.parse(
        (input.data as { document?: unknown }).document,
      );
      if (document.market !== current.market || document.slug !== current.slug)
        throw invalid(
          "The market and URL cannot change after an article is created.",
        );
      change.draft = document;
    } else if (action === "publish") {
      const problem = publishProblem(current.draft);
      if (problem) throw invalid(problem);
      change.published = current.draft;
      change.published_at = current.published_at ?? now;
      change.published_updated_at = now;
      change.published_revision = current.revision + 1;
    } else {
      change.published = null;
    }
    const saved = await rows(
      context,
      new URLSearchParams({
        id: `eq.${id}`,
        revision: `eq.${current.revision}`,
        select,
      }),
      {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          prefer: "return=representation",
        },
        body: JSON.stringify(change),
      },
    );
    if (!saved.length) throw conflict();
    if (saved.length !== 1 || saved[0].revision !== current.revision + 1)
      throw unavailable();
    return json({ post: blogAdminPost(saved[0]) });
  } catch (error) {
    const failure =
      error instanceof BlogError
        ? error
        : error instanceof z.ZodError
          ? invalid()
          : unavailable();
    return json({ error: failure.message, code: failure.code }, failure.status);
  }
}
