import { describe, expect, it, vi } from "vitest";
import { AGENCY_ADMIN_COOKIE, handleAgencyAdminRequest } from "./admin.server";
import { ONLYAGENCIJA_SUPABASE_ORIGIN } from "../applications.supabase.server";

const origin = "https://onlytop-agency.example.workers.dev";
const applicationId = "11111111-1111-4111-8111-111111111111";
const photoId = "22222222-2222-4222-8222-222222222222";
const userId = "33333333-3333-4333-8333-333333333333";
const token = "header.payload.signature";
const key = "test-only-server-key";
const user = {
  id: userId,
  email: "admin@example.invalid",
  app_metadata: { onlytop_agency_admin: true },
};
const row = {
  id: applicationId,
  reference: `OA-${applicationId}`,
  created_at: "2026-12-05T12:00:00+00:00",
  name: "Test applicant",
  email: "applicant@example.invalid",
  market: "spain",
  status: "new",
  profile_url: "https://example.invalid/profile",
  message: "Test application only",
  consent: true,
  photos: [
    {
      id: photoId,
      originalName: "portfolio.jpg",
      contentType: "image/jpeg",
      size: 3,
      privatePath: `${applicationId}/${photoId}.jpg`,
    },
  ],
  revision: 0,
  updated_at: null,
};
const reply = (data: unknown, status = 200, headers?: HeadersInit) =>
  Response.json(data, { status, headers });
const request = (path: string, method = "GET", body?: unknown) =>
  new Request(`${origin}/api/agency-admin${path}`, {
    method,
    headers: {
      cookie: `${AGENCY_ADMIN_COOKIE}=${token}`,
      origin,
      "content-type": "application/json",
    },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
function run(
  req: Request,
  responder: (url: URL, init: RequestInit) => Response | Promise<Response>,
) {
  const fetchRequest = vi.fn(
    async (input: RequestInfo | URL, init?: RequestInit) =>
      responder(new URL(String(input)), init ?? {}),
  );
  const response = handleAgencyAdminRequest(req, {
    configuration: { url: ONLYAGENCIJA_SUPABASE_ORIGIN, secretKey: key },
    fetch: fetchRequest as typeof fetch,
  });
  return { response, fetchRequest };
}

describe("agency admin server workflow", () => {
  it("sets only an HttpOnly Secure same-site cookie after server-verified metadata", async () => {
    const calls: string[] = [];
    const { response } = run(
      request("/login", "POST", {
        email: "admin@example.invalid",
        password: "test password only",
      }),
      (url, init) => {
        calls.push(url.pathname);
        expect(url.origin).toBe(ONLYAGENCIJA_SUPABASE_ORIGIN);
        expect(new Headers(init.headers).get("apikey")).toBe(key);
        return url.pathname.endsWith("/token")
          ? reply({ access_token: token, expires_in: 3600 })
          : reply(user);
      },
    );
    const res = await response;
    expect(res.status).toBe(200);
    expect(calls).toEqual(["/auth/v1/token", "/auth/v1/user"]);
    expect(res.headers.get("set-cookie")).toContain(
      "HttpOnly; Secure; SameSite=Strict",
    );
    expect(await res.json()).toEqual({
      user: { id: userId, email: user.email },
    });
    expect(res.headers.get("cache-control")).toContain("no-store");
  });

  it("returns bounded inbox summaries without attachment paths, messages or tokens", async () => {
    let dataQuery: URL | undefined;
    const { response } = run(
      request("/applications?page=2&status=new&market=spain"),
      (url) => {
        if (url.pathname === "/auth/v1/user") return reply(user);
        dataQuery = url;
        return reply([row], 200, { "content-range": "25-25/26" });
      },
    );
    const res = await response;
    const body = await res.json();
    expect(res.status).toBe(200);
    expect(body).toMatchObject({
      total: 26,
      page: 2,
      pageSize: 25,
      items: [{ id: applicationId, photoCount: 1 }],
    });
    expect(dataQuery?.searchParams.get("offset")).toBe("25");
    expect(dataQuery?.searchParams.get("status")).toBe("eq.new");
    expect(dataQuery?.searchParams.get("market")).toBe("eq.spain");
    expect(JSON.stringify(body)).not.toContain("privatePath");
    expect(JSON.stringify(body)).not.toContain("message");
    expect(JSON.stringify(body)).not.toContain(token);
    expect(JSON.stringify(body)).not.toContain(key);
  });

  it("lists and reads international applications without substituting a localized market", async () => {
    let dataQuery: URL | undefined;
    const international = { ...row, market: "global" };
    const inbox = run(request("/applications?market=global"), (url) => {
      if (url.pathname === "/auth/v1/user") return reply(user);
      dataQuery = url;
      return reply([international], 200, { "content-range": "0-0/1" });
    });
    const response = await inbox.response;
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toMatchObject({
      total: 1,
      items: [{ id: applicationId, market: "global", photoCount: 1 }],
    });
    expect(dataQuery?.searchParams.get("market")).toBe("eq.global");
    expect(JSON.stringify(body)).not.toContain("privatePath");
    expect(JSON.stringify(body)).not.toContain("message");

    const detail = run(request(`/applications/${applicationId}`), (url) =>
      url.pathname === "/auth/v1/user" ? reply(user) : reply([international]),
    );
    const detailResponse = await detail.response;
    expect(detailResponse.status).toBe(200);
    expect(await detailResponse.json()).toMatchObject({
      id: applicationId,
      market: "global",
      canUpdateStatus: true,
      photos: [{ id: photoId }],
    });
  });

  it("keeps private search terms in POST bodies and escapes filter syntax", async () => {
    let query: URL | undefined;
    const q = 'Test, (email) "name"_%';
    const { response } = run(
      request("/applications/search", "POST", { q, page: 1 }),
      (url) => {
        if (url.pathname === "/auth/v1/user") return reply(user);
        query = url;
        return reply([], 200, { "content-range": "*/0" });
      },
    );
    expect((await response).status).toBe(200);
    expect(query?.searchParams.get("or")).toContain(
      'name.ilike."%Test, (email)',
    );
    expect(query?.searchParams.get("or")).toContain('\\"name\\"');
    expect(query?.searchParams.get("or")).toContain("\\_\\%");
    const attempt = run(
      request("/applications?q=private@example.invalid"),
      (url) => {
        expect(url.pathname).toBe("/auth/v1/user");
        return reply(user);
      },
    );
    expect((await attempt.response).status).toBe(400);
    expect(attempt.fetchRequest).toHaveBeenCalledTimes(1);
  });

  it("returns a truthful empty inbox and distinguishes failed reads", async () => {
    const empty = run(request("/applications"), (url) =>
      url.pathname === "/auth/v1/user"
        ? reply(user)
        : reply([], 200, { "content-range": "*/0" }),
    );
    expect(await (await empty.response).json()).toMatchObject({
      items: [],
      total: 0,
    });
    const failed = run(request("/applications"), (url) =>
      url.pathname === "/auth/v1/user"
        ? reply(user)
        : reply({ message: "private backend diagnostics" }, 500),
    );
    const res = await failed.response;
    expect(res.status).toBe(503);
    expect(await res.text()).not.toContain("private backend diagnostics");
  });

  it("reads old rows while exposing status setup as unavailable rather than editable", async () => {
    const old = { ...row };
    delete (old as Partial<typeof row>).revision;
    delete (old as Partial<typeof row>).updated_at;
    const { response } = run(
      request(`/applications/${applicationId}`),
      (url) => (url.pathname === "/auth/v1/user" ? reply(user) : reply([old])),
    );
    expect(await (await response).json()).toMatchObject({
      canUpdateStatus: false,
      revision: null,
      updatedAt: null,
      photos: [{ id: photoId, size: 3 }],
    });
    const change = run(
      request(`/applications/${applicationId}`, "PATCH", {
        status: "reviewing",
        expectedStatus: "new",
        expectedRevision: 0,
      }),
      (url) => (url.pathname === "/auth/v1/user" ? reply(user) : reply([old])),
    );
    expect((await change.response).status).toBe(503);
    expect(change.fetchRequest).toHaveBeenCalledTimes(2);
  });

  it("performs an atomic revision/status compare and stamps only the verified actor", async () => {
    let mutation: { url: URL; body: Record<string, unknown> } | undefined;
    const { response } = run(
      request(`/applications/${applicationId}`, "PATCH", {
        status: "reviewing",
        expectedStatus: "new",
        expectedRevision: 0,
      }),
      (url, init) => {
        if (url.pathname === "/auth/v1/user") return reply(user);
        if (init.method === "PATCH") {
          mutation = { url, body: JSON.parse(String(init.body)) };
          return reply([
            {
              ...row,
              status: "reviewing",
              revision: 1,
              updated_at: "2026-12-05T13:00:00+00:00",
            },
          ]);
        }
        return reply([row]);
      },
    );
    expect((await response).status).toBe(200);
    expect(mutation?.url.searchParams.get("revision")).toBe("eq.0");
    expect(mutation?.url.searchParams.get("status")).toBe("eq.new");
    expect(mutation?.body).toEqual({
      status: "reviewing",
      status_updated_by: userId,
    });
  });

  it("rejects stale and raced updates without a false success", async () => {
    const stale = run(
      request(`/applications/${applicationId}`, "PATCH", {
        status: "closed",
        expectedStatus: "new",
        expectedRevision: 0,
      }),
      (url) =>
        url.pathname === "/auth/v1/user"
          ? reply(user)
          : reply([{ ...row, revision: 2 }]),
    );
    expect((await stale.response).status).toBe(409);
    expect(stale.fetchRequest).toHaveBeenCalledTimes(2);
    const raced = run(
      request(`/applications/${applicationId}`, "PATCH", {
        status: "closed",
        expectedStatus: "new",
        expectedRevision: 0,
      }),
      (url, init) =>
        url.pathname === "/auth/v1/user"
          ? reply(user)
          : reply(init.method === "PATCH" ? [] : [row]),
    );
    expect((await raced.response).status).toBe(409);
  });

  it("streams only a selected record's attachment without a public URL", async () => {
    const { response } = run(
      request(`/applications/${applicationId}/photos/${photoId}`),
      (url) => {
        if (url.pathname === "/auth/v1/user") return reply(user);
        if (url.pathname.startsWith("/rest/")) return reply([row]);
        expect(url.pathname).toBe(
          `/storage/v1/object/authenticated/onlyagencija-application-photos/${applicationId}/${photoId}.jpg`,
        );
        return new Response(new Uint8Array([1, 2, 3]), {
          headers: { "content-type": "image/jpeg" },
        });
      },
    );
    const res = await response;
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toBe("image/jpeg");
    expect(res.headers.get("content-disposition")).toContain("portfolio.jpg");
    expect(res.headers.get("cache-control")).toContain("no-store");
    expect([...new Uint8Array(await res.arrayBuffer())]).toEqual([1, 2, 3]);
  });

  it("validates activation passwords before consuming the one-use invite", async () => {
    const { response, fetchRequest } = run(
      request("/activate", "POST", {
        tokenHash: "a".repeat(64),
        password: "short",
      }),
      () => {
        throw new Error("must not call Auth");
      },
    );
    expect((await response).status).toBe(400);
    expect(fetchRequest).not.toHaveBeenCalled();
  });

  it("sets an invited password only after server-verified admin metadata", async () => {
    const calls: Array<{ path: string; method: string | undefined }> = [];
    const { response } = run(
      request("/activate", "POST", {
        tokenHash: "a".repeat(64),
        password: "test activation passphrase",
      }),
      (url, init) => {
        calls.push({ path: url.pathname, method: init.method });
        if (url.pathname === "/auth/v1/verify") {
          expect(JSON.parse(String(init.body))).toEqual({
            token_hash: "a".repeat(64),
            type: "invite",
          });
          return reply({ access_token: token, expires_in: 3600 });
        }
        if (init.method === "PUT")
          expect(JSON.parse(String(init.body))).toEqual({
            password: "test activation passphrase",
          });
        return reply(user);
      },
    );
    const res = await response;
    expect(res.status).toBe(200);
    expect(calls).toEqual([
      { path: "/auth/v1/verify", method: "POST" },
      { path: "/auth/v1/user", method: undefined },
      { path: "/auth/v1/user", method: "PUT" },
    ]);
    expect(res.headers.get("set-cookie")).toContain(
      "HttpOnly; Secure; SameSite=Strict",
    );
    expect(await res.json()).toEqual({
      user: { id: userId, email: user.email },
    });
  });

  it("returns a distinct invalid-invite result without leaking Auth diagnostics", async () => {
    const { response } = run(
      request("/activate", "POST", {
        tokenHash: "a".repeat(64),
        password: "test activation passphrase",
      }),
      () => reply({ error: "private invite diagnostic" }, 403),
    );
    const res = await response;
    expect(res.status).toBe(410);
    expect(await res.json()).toMatchObject({ code: "invalid_invite" });
  });
});
