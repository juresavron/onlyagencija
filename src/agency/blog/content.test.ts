import { describe, expect, it, vi } from "vitest";
import { handleAgencyContent as handler, type BlogRow } from "./content.server";
async function handleAgencyContent(...args: Parameters<typeof handler>) {
  const response = await handler(...args);
  if (!response) throw new Error("Expected a content response");
  return response;
}
import {
  blogDocumentSchema,
  emptyBlogDocument,
  publishProblem,
  SOURCE_GUIDE_COUNT,
} from "./contracts";
import { GUIDE_IDS } from "../editorial/types";
const id = "11111111-1111-4111-8111-111111111111";
const actor = "22222222-2222-4222-8222-222222222222";
const timestamp = "2026-12-06T10:00:00.000Z";
const document = () => ({
  ...emptyBlogDocument("spain"),
  title: "A useful content planning article",
  description:
    "A practical explanation of preparing and reviewing a weekly content plan.",
  excerpt:
    "A useful article introduction which explains the decisions a creator can make before putting a content plan into practice.",
  sections: [0, 1].map((index) => ({
    heading: `Planning section ${index + 1}`,
    paragraphs: [Array.from({ length: 140 }, (_, at) => `word${at}`).join(" ")],
  })),
});
const fixture = (): BlogRow => ({
  id,
  market: "spain",
  slug: "new-article",
  revision: 0,
  draft: document(),
  published: null,
  published_at: null,
  published_updated_at: null,
  published_revision: null,
  created_at: timestamp,
  updated_at: timestamp,
});
function request(path = "/content", method = "GET", body?: unknown) {
  return new Request(
    `https://onlytop-agency.worldfans.workers.dev/api/agency-admin${path}`,
    {
      method,
      headers: { "content-type": "application/json" },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    },
  );
}
function store(initial = fixture()) {
  let row = structuredClone(initial);
  let stale = false;
  const send = vi.fn(async (path: string, init?: RequestInit) => {
    const url = new URL(path, "https://private.invalid");
    if (init?.method === "PATCH") {
      if (stale) return Response.json([]);
      row = { ...row, ...JSON.parse(String(init.body)) };
      return Response.json([row]);
    }
    if (init?.method === "POST") {
      row = { ...fixture(), ...JSON.parse(String(init.body)) };
      return Response.json([row], { status: 201 });
    }
    if (url.searchParams.get("select")?.includes("title:draft"))
      return Response.json([
        {
          id: row.id,
          market: row.market,
          slug: row.slug,
          revision: row.revision,
          title: row.draft.title,
          published_at: row.published_at,
          published_revision: row.published_revision,
          updated_at: row.updated_at,
        },
      ]);
    return Response.json([row]);
  });
  return {
    send,
    userId: actor,
    row: () => row,
    conflict: () => {
      stale = true;
    },
  };
}
describe("agency blog editor boundary", () => {
  it("supports relationships to all ten current guides and counts all eighty native source guides", () => {
    expect(SOURCE_GUIDE_COUNT).toBe(80);
    expect(
      blogDocumentSchema.parse({ ...document(), relatedGuides: [...GUIDE_IDS] })
        .relatedGuides,
    ).toEqual([...GUIDE_IDS]);
  });
  it("leaves existing application and session routes to the parent admin handler", async () => {
    const context = store();
    for (const path of [
      "/applications",
      `/applications/${id}`,
      `/applications/${id}/photos/${actor}`,
      "/session",
      "/analytics",
    ])
      expect(await handler(request(path), context)).toBeUndefined();
    expect(context.send).not.toHaveBeenCalled();
    expect(
      (await handleAgencyContent(request("/content/not-an-article"), context))
        .status,
    ).toBe(404);
  });
  it("keeps drafts private and uses small metadata-only admin lists", async () => {
    const context = store();
    const response = await handleAgencyContent(request(), context);
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const data = await response.json();
    expect(data.items[0]).toMatchObject({
      isPublished: false,
      title: document().title,
    });
    expect(JSON.stringify(data)).not.toContain("paragraphs");
    expect(JSON.stringify(data)).not.toContain(actor);
    expect(
      new URL(
        context.send.mock.calls[0][0],
        "https://private.invalid",
      ).searchParams.get("select"),
    ).toContain("title:draft->>title");
  });
  it("creates a private draft using the verified actor only", async () => {
    const context = store();
    const response = await handleAgencyContent(
      request("/content", "POST", { document: document() }),
      context,
    );
    expect(response.status).toBe(201);
    const saved = JSON.parse(String(context.send.mock.calls[0][1]?.body));
    expect(saved).toMatchObject({ updated_by: actor, revision: 0 });
    expect(saved).not.toHaveProperty("published");
  });
  it("saves with an atomic revision comparison and never changes the live snapshot", async () => {
    const initial = fixture();
    initial.published = document();
    initial.published_at = timestamp;
    initial.published_updated_at = timestamp;
    initial.published_revision = 0;
    const context = store(initial);
    const changed = { ...document(), title: "A revised private draft heading" };
    const response = await handleAgencyContent(
      request(`/content/${id}`, "PUT", {
        expectedRevision: 0,
        document: changed,
      }),
      context,
    );
    expect(response.status).toBe(200);
    expect(context.row().draft.title).toBe(changed.title);
    expect(context.row().published?.title).toBe(document().title);
    const [url, init] = context.send.mock.calls[1];
    expect(
      new URL(url, "https://private.invalid").searchParams.get("revision"),
    ).toBe("eq.0");
    const body = JSON.parse(String(init?.body));
    expect(body).not.toHaveProperty("published");
    expect(body).not.toHaveProperty("published_updated_at");
  });
  it("rejects stale reads and lost update races", async () => {
    const context = store();
    expect(
      (
        await handleAgencyContent(
          request(`/content/${id}`, "PUT", {
            expectedRevision: 3,
            document: document(),
          }),
          context,
        )
      ).status,
    ).toBe(409);
    expect(context.send).toHaveBeenCalledTimes(1);
    context.conflict();
    expect(
      (
        await handleAgencyContent(
          request(`/content/${id}`, "PUT", {
            expectedRevision: 0,
            document: document(),
          }),
          context,
        )
      ).status,
    ).toBe(409);
  });
  it("rejects URL changes, HTML and fields outside the content contract", async () => {
    for (const body of [
      { expectedRevision: 0, document: { ...document(), market: "poland" } },
      {
        expectedRevision: 0,
        document: { ...document(), slug: "another-address" },
      },
      {
        expectedRevision: 0,
        document: { ...document(), title: "<script>alert(1)</script>" },
      },
      { expectedRevision: 0, document: document(), updated_by: id },
    ]) {
      const context = store();
      expect(
        (
          await handleAgencyContent(
            request(`/content/${id}`, "PUT", body),
            context,
          )
        ).status,
      ).toBe(400);
      expect(
        context.send.mock.calls.filter(([, init]) => init?.method === "PATCH"),
      ).toHaveLength(0);
    }
  });
  it("publishes a saved substantive document and unpublishes without deleting the draft", async () => {
    const context = store();
    const published = await handleAgencyContent(
      request(`/content/${id}/publish`, "POST", { expectedRevision: 0 }),
      context,
    );
    expect(published.status).toBe(200);
    expect(context.row().published).toEqual(document());
    expect(context.row().published_revision).toBe(1);
    const removed = await handleAgencyContent(
      request(`/content/${id}/unpublish`, "POST", { expectedRevision: 1 }),
      context,
    );
    expect(removed.status).toBe(200);
    expect(context.row().published).toBeNull();
    expect(context.row().draft).toEqual(document());
    expect(context.row().published_at).not.toBeNull();
  });
  it("allows incomplete draft saves but refuses thin publication", async () => {
    const initial = fixture();
    initial.draft = emptyBlogDocument("spain");
    const context = store(initial);
    expect(publishProblem(initial.draft)).toBeTruthy();
    expect(
      (
        await handleAgencyContent(
          request(`/content/${id}/publish`, "POST", { expectedRevision: 0 }),
          context,
        )
      ).status,
    ).toBe(400);
    expect(context.send).toHaveBeenCalledOnce();
    expect(
      blogDocumentSchema.safeParse({
        ...document(),
        sections: [{ heading: "Safe", paragraphs: ["<img src=x>"] }],
      }).success,
    ).toBe(false);
  });
  it("does not return backend internals or accept an untrusted context actor", async () => {
    const send = vi.fn(async () => {
      throw new Error("private provider diagnostic");
    });
    const response = await handleAgencyContent(request(), {
      send,
      userId: actor,
    });
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("provider diagnostic");
    const rejected = await handleAgencyContent(request(), {
      send,
      userId: "not-verified",
    });
    expect(rejected.status).toBe(503);
    expect(send).toHaveBeenCalledOnce();
  });
});
