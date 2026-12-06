import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AGENCY_ADMIN_COOKIE, handleAgencyAdminRequest } from "./admin.server";
import { parseActivationLink } from "./view";
import { serveAgencyRequest } from "../production.server";
import { agencyMarkets } from "../markets";
import { photoFixtures } from "../application-photo-fixtures";
import { ONLYAGENCIJA_SUPABASE_ORIGIN } from "../applications.supabase.server";

// Synthetic-only adversarial integration. All Auth/REST/storage requests use
// an injected fetch; a global network trap fails any accidental live request.
const origin = "https://onlytop-agency.security-test.workers.dev";
const app = "11111111-1111-4111-8111-111111111111";
const otherApp = "11111111-1111-4111-8111-222222222222";
const photo = "22222222-2222-4222-8222-222222222222";
const otherPhoto = "22222222-2222-4222-8222-333333333333";
const admin = "33333333-3333-4333-8333-333333333333";
const jwt = "syntheticHeader.syntheticPayload.syntheticSignature";
const secret = "sb_secret_security_test_only";
const invite = "synthetic_invitation_hash_1234567890";
const user = {
  id: admin,
  email: "owner@example.invalid",
  app_metadata: { onlytop_agency_admin: true },
};
const bytes = photoFixtures.png;
const row = {
  id: app,
  reference: `OA-${app}`,
  created_at: "2026-12-05T12:00:00+00:00",
  status: "new",
  name: "Synthetic applicant",
  email: "applicant@example.invalid",
  market: "greece",
  profile_url: "https://example.invalid/profile",
  message: "Synthetic private note",
  consent: true,
  photos: [
    {
      id: photo,
      originalName: "portrait.png",
      contentType: "image/png",
      size: bytes.length,
      privatePath: `${app}/${photo}.png`,
    },
  ],
  revision: 0,
  updated_at: null,
};
const json = (body: unknown, status = 200, headers?: HeadersInit) =>
  Response.json(body, { status, headers });
function request(
  path: string,
  method = "GET",
  body?: unknown,
  overrides: Record<string, string | null> = {},
  base = origin,
) {
  const headers = new Headers({
    cookie: `${AGENCY_ADMIN_COOKIE}=${jwt}`,
    origin: base,
    "content-type": "application/json",
    "sec-fetch-site": "same-origin",
  });
  for (const [name, value] of Object.entries(overrides)) {
    if (value === null) headers.delete(name);
    else headers.set(name, value);
  }
  return new Request(`${base}/api/agency-admin${path}`, {
    method,
    headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
}
function run(
  req: Request,
  responder: (
    url: URL,
    init: RequestInit,
  ) => Response | Promise<Response> = () => {
    throw new Error("Unexpected mocked request");
  },
  configured = ONLYAGENCIJA_SUPABASE_ORIGIN,
) {
  const fetchRequest = vi.fn(
    async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input));
      expect(url.origin).toBe(ONLYAGENCIJA_SUPABASE_ORIGIN);
      expect(init?.redirect).toBe("error");
      expect(init?.cache).toBe("no-store");
      expect(new Headers(init?.headers).get("apikey")).toBe(secret);
      return responder(url, init ?? {});
    },
  );
  return {
    response: handleAgencyAdminRequest(req, {
      configuration: { url: configured, secretKey: secret },
      fetch: fetchRequest as typeof fetch,
    }),
    fetchRequest,
  };
}
function withRecord(
  record = row,
  storage?: (url: URL, init: RequestInit) => Response,
) {
  return (url: URL, init: RequestInit) => {
    if (url.pathname === "/auth/v1/user") return json(user);
    if (url.pathname.startsWith("/rest/")) return json([record]);
    if (storage) return storage(url, init);
    throw new Error("Unexpected storage access");
  };
}
beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => {
      throw new Error("Live network is forbidden in security tests");
    }),
  );
});
afterEach(() => {
  expect(globalThis.fetch).not.toHaveBeenCalled();
  vi.unstubAllGlobals();
});

describe("authorization and cross-site boundaries", () => {
  it.each([
    "/applications",
    `/applications/${app}`,
    `/applications/${app}/photos/${photo}`,
  ])(
    "rejects anonymous %s before configuration or data access",
    async (path) => {
      const attempt = run(request(path, "GET", undefined, { cookie: null }));
      expect((await attempt.response).status).toBe(401);
      expect(attempt.fetchRequest).not.toHaveBeenCalled();
    },
  );
  it.each([
    "",
    "not-a-jwt",
    `${jwt}; ${AGENCY_ADMIN_COOKIE}=${jwt}`,
    "a".repeat(3501),
  ])(
    "rejects malformed or duplicate session cookie %s without backend access",
    async (value) => {
      const attempt = run(
        request("/applications", "GET", undefined, {
          cookie: `${AGENCY_ADMIN_COOKIE}=${value}`,
        }),
      );
      expect((await attempt.response).status).toBe(401);
      expect(attempt.fetchRequest).not.toHaveBeenCalled();
    },
  );
  it("does not accept a browser Authorization header in place of its protected cookie", async () => {
    const attempt = run(
      request("/applications", "GET", undefined, {
        cookie: null,
        authorization: `Bearer ${jwt}`,
      }),
    );
    expect((await attempt.response).status).toBe(401);
    expect(attempt.fetchRequest).not.toHaveBeenCalled();
  });
  it.each([
    "/login",
    "/activate",
    "/logout",
    "/applications/search",
    `/applications/${app}`,
  ])(
    "rejects cross-site %s without clearing an existing session",
    async (path) => {
      const attempt = run(
        request(
          path,
          "POST",
          {},
          {
            origin: "https://attacker.invalid",
            "sec-fetch-site": "cross-site",
          },
        ),
      );
      const response = await attempt.response;
      expect(response.status).toBe(403);
      expect(response.headers.has("set-cookie")).toBe(false);
      expect(attempt.fetchRequest).not.toHaveBeenCalled();
    },
  );
  it.each<Record<string, string | null>>([
    { origin: null },
    { "sec-fetch-site": "same-site" },
    { "sec-fetch-site": "cross-site" },
    { origin: "null" },
  ])("rejects unsafe write context %j before Auth", async (context) => {
    const attempt = run(request(`/applications/${app}`, "PATCH", {}, context));
    const response = await attempt.response;
    expect(response.status).toBe(403);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(attempt.fetchRequest).not.toHaveBeenCalled();
  });
  it.each([
    { app_metadata: {}, user_metadata: { onlytop_agency_admin: true } },
    { app_metadata: { onlytop_agency_admin: "true" } },
    { app_metadata: { onlytop_agency_admin: 1 } },
    {
      app_metadata: { onlytop_agency_admin: false },
      role: "service_role",
      roles: ["owner", "admin"],
    },
  ])(
    "ignores client metadata, truthy flags and inherited roles: %j",
    async (claims) => {
      const attempt = run(
        request(`/applications/${app}/photos/${photo}`),
        (url) => {
          expect(url.pathname).toBe("/auth/v1/user");
          return json({ ...user, ...claims });
        },
      );
      expect((await attempt.response).status).toBe(403);
      expect(attempt.fetchRequest).toHaveBeenCalledOnce();
    },
  );
  it("rejects an invalid/legacy-project JWT from the agency Auth server before touching data", async () => {
    const attempt = run(request("/applications"), (url, init) => {
      expect(url.pathname).toBe("/auth/v1/user");
      expect(new Headers(init.headers).get("authorization")).toBe(
        `Bearer ${jwt}`,
      );
      return json({ error: "private legacy token diagnostic" }, 401);
    });
    const response = await attempt.response;
    expect(response.status).toBe(401);
    expect(await response.text()).not.toContain("legacy token diagnostic");
    expect(attempt.fetchRequest).toHaveBeenCalledOnce();
  });
  it.each([
    "https://legacy.supabase.co",
    `${ONLYAGENCIJA_SUPABASE_ORIGIN}.attacker.invalid`,
    `${ONLYAGENCIJA_SUPABASE_ORIGIN}/unexpected`,
  ])("never forwards a service key to configuration %s", async (configured) => {
    const attempt = run(request("/session"), undefined, configured);
    const response = await attempt.response;
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain(secret);
    expect(attempt.fetchRequest).not.toHaveBeenCalled();
  });
  it("rejects non-loopback HTTP before forwarding a password or mutating cookies", async () => {
    const attempt = run(
      request(
        "/login",
        "POST",
        { email: user.email, password: "synthetic password" },
        {},
        origin.replace("https:", "http:"),
      ),
    );
    const response = await attempt.response;
    expect(response.status).toBe(403);
    expect(response.headers.has("set-cookie")).toBe(false);
    expect(attempt.fetchRequest).not.toHaveBeenCalled();
  });
});

describe("host integration and inherited-admin isolation", () => {
  it("blocks every country admin UI/API and legacy admin before rendering or private calls", async () => {
    const render = vi.fn();
    for (const market of agencyMarkets.filter((item) => item.directoryDomain)) {
      const base = `https://${market.directoryDomain}`;
      for (const method of ["GET", "POST", "PATCH"]) {
        expect(
          (
            await serveAgencyRequest(
              new Request(`${base}/api/agency-admin/applications`, { method }),
              render,
            )
          ).status,
        ).toBe(404);
        expect(
          (
            await serveAgencyRequest(
              new Request(`${base}/agency-admin`, { method }),
              render,
            )
          ).status,
        ).toBe(404);
      }
      const direct = run(request("/applications", "GET", undefined, {}, base));
      expect((await direct.response).status).toBe(404);
      expect(direct.fetchRequest).not.toHaveBeenCalled();
    }
    for (const path of [
      "/admin",
      "/admin/orders",
      "/_serverFn/private",
      "/api/legacy",
    ]) {
      expect(
        (await serveAgencyRequest(new Request(origin + path), render)).status,
      ).toBe(404);
    }
    expect(render).not.toHaveBeenCalled();
  });
  it.each([
    "/%61dmin",
    "/%2561dmin",
    "/admin%2Forders",
    "/admin%252forders",
    "/%5fserverFn/private",
    "/_%73erverFn/private",
    "/%61pi/legacy",
    "/agency-%61dmin",
    "/api/agency-admin/%61pplications",
    "//admin/orders",
    "//api/agency-admin/applications",
    "/agency-admin//private",
    "/%2525252561dmin",
    "/%zz",
    "/%C0%AFadmin",
    "/admin%3Forders",
    "/admin%23orders",
  ])(
    "rejects encoded or alternate sensitive path %s before every renderer",
    async (path) => {
      const render = vi.fn(() => new Response("must not render"));
      const hosts = [
        origin,
        ...agencyMarkets
          .filter((market) => market.directoryDomain)
          .map((market) => `https://${market.directoryDomain}`),
      ];
      for (const host of hosts) {
        for (const method of ["GET", "POST", "PATCH"]) {
          const response = await serveAgencyRequest(
            new Request(host + path, { method }),
            render,
          );
          expect(response.status).toBe(404);
          expect(response.headers.has("set-cookie")).toBe(false);
        }
      }
      expect(render).not.toHaveBeenCalled();
    },
  );
  it.each([
    "/agency/photos/portrait%2Dsample.webp",
    "/agency/photos/πορτρέτο.webp",
  ])(
    "does not blanket-reject legitimate encoded public asset %s",
    async (path) => {
      const render = vi.fn(() => new Response("synthetic public asset"));
      expect(
        (await serveAgencyRequest(new Request(origin + path), render)).status,
      ).toBe(200);
      expect(render).toHaveBeenCalledOnce();
    },
  );
  it("redirects insecure admin HTML but rejects insecure API without rendering", async () => {
    const render = vi.fn();
    const insecure = origin.replace("https:", "http:");
    const html = await serveAgencyRequest(
      new Request(`${insecure}/agency-admin`),
      render,
    );
    expect(html.status).toBe(301);
    expect(html.headers.get("location")).toBe(`${origin}/agency-admin`);
    expect(
      (
        await serveAgencyRequest(
          new Request(`${insecure}/api/agency-admin/login`, { method: "POST" }),
          render,
        )
      ).status,
    ).toBe(403);
    expect(render).not.toHaveBeenCalled();
  });
  it("preserves no-referrer/private response protections through the production guard", async () => {
    const attempt = run(request("/session"), () => json(user));
    const response = await serveAgencyRequest(
      request("/session"),
      () => attempt.response,
    );
    expect(response.status).toBe(200);
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
    expect(response.headers.get("cache-control")).toContain("no-store");
    expect(response.headers.get("cross-origin-resource-policy")).toBe(
      "same-origin",
    );
    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });
});

describe("private object binding, redaction and bounded response", () => {
  it.each([
    `${otherApp}/${photo}.png`,
    `${app}/../${photo}.png`,
    `${app}/${photo}.svg`,
    `${app}/%2e%2e/${photo}.png`,
    `${app}/${photo}.png?public=true`,
  ])("refuses metadata path %s before storage access", async (privatePath) => {
    const poisoned = { ...row, photos: [{ ...row.photos[0], privatePath }] };
    const attempt = run(
      request(`/applications/${app}/photos/${photo}`),
      withRecord(poisoned),
    );
    expect((await attempt.response).status).toBe(404);
    expect(attempt.fetchRequest).toHaveBeenCalledTimes(2);
  });
  it.each([otherPhoto, "not-a-uuid", `${photo}%2f..%2fprivate.png`])(
    "cannot select an unrelated or malformed photo %s",
    async (id) => {
      const attempt = run(
        request(`/applications/${app}/photos/${id}`),
        withRecord(),
      );
      expect((await attempt.response).status).toBe(404);
      expect(
        attempt.fetchRequest.mock.calls.some(([url]) =>
          String(url).includes("/storage/"),
        ),
      ).toBe(false);
    },
  );
  it("rejects a backend record for a different application without exposing it", async () => {
    const attempt = run(
      request(`/applications/${app}`),
      withRecord({ ...row, id: otherApp, name: "Other private applicant" }),
    );
    const response = await attempt.response;
    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("Other private applicant");
  });
  it.each(["mime", "size", "declared-limit", "stream-limit"])(
    "fails closed on private object %s mismatch",
    async (failure) => {
      const attempt = run(
        request(`/applications/${app}/photos/${photo}`),
        withRecord(row, () => {
          if (failure === "declared-limit")
            return new Response(Uint8Array.from(bytes), {
              headers: {
                "content-type": "image/png",
                "content-length": String(5 * 1024 * 1024 + 1),
              },
            });
          if (failure === "stream-limit")
            return new Response(new Uint8Array(5 * 1024 * 1024 + 1), {
              headers: { "content-type": "image/png" },
            });
          return new Response(
            Uint8Array.from(failure === "size" ? bytes.slice(0, -1) : bytes),
            {
              headers: {
                "content-type":
                  failure === "mime" ? "image/svg+xml" : "image/png",
              },
            },
          );
        }),
      );
      expect((await attempt.response).status).toBe(503);
    },
  );
  it("keeps paths, keys and tokens out of detail JSON, and safely encodes untrusted filenames", async () => {
    const detail = await run(request(`/applications/${app}`), withRecord())
      .response;
    const body = await detail.text();
    for (const privateValue of [
      "privatePath",
      row.photos[0].privatePath,
      secret,
      jwt,
    ])
      expect(body).not.toContain(privateValue);
    const named = {
      ...row,
      photos: [
        {
          ...row.photos[0],
          originalName: 'portrait"\r\nSet-Cookie: injected.png',
        },
      ],
    };
    const photoResponse = await run(
      request(`/applications/${app}/photos/${photo}`),
      withRecord(named, (url) => {
        expect(url.pathname).toBe(
          `/storage/v1/object/authenticated/onlyagencija-application-photos/${app}/${photo}.png`,
        );
        return new Response(Uint8Array.from(bytes), {
          headers: { "content-type": "image/png" },
        });
      }),
    ).response;
    expect(photoResponse.status).toBe(200);
    expect(photoResponse.headers.get("set-cookie")).toBeNull();
    expect(photoResponse.headers.get("content-disposition")).toContain(
      "%0D%0A",
    );
    expect(new Uint8Array(await photoResponse.arrayBuffer())).toEqual(bytes);
  });
});

describe("activation and status mutation failure paths", () => {
  it.each([
    { tokenHash: invite, password: "short" },
    { tokenHash: invite, password: " ".repeat(12) },
    { tokenHash: invite, password: "invalid\npassword!" },
    { tokenHash: "../private", password: "synthetic password" },
    {
      tokenHash: invite,
      password: "synthetic password",
      app_metadata: { onlytop_agency_admin: true },
    },
  ])(
    "validates activation %j before consuming a one-use invite",
    async (body) => {
      const attempt = run(request("/activate", "POST", body));
      expect((await attempt.response).status).toBe(400);
      expect(attempt.fetchRequest).not.toHaveBeenCalled();
    },
  );
  it("rejects an oversized activation body before touching Auth", async () => {
    const attempt = run(
      request("/activate", "POST", {
        tokenHash: invite,
        password: "x".repeat(9000),
      }),
    );
    expect((await attempt.response).status).toBe(400);
    expect(attempt.fetchRequest).not.toHaveBeenCalled();
  });
  it("cannot change an invited non-admin's password even with a valid Auth session", async () => {
    const attempt = run(
      request("/activate", "POST", {
        tokenHash: invite,
        password: "synthetic password",
      }),
      (url, init) => {
        expect(init.method).not.toBe("PUT");
        return url.pathname === "/auth/v1/verify"
          ? json({ access_token: jwt, expires_in: 3600 })
          : json({
              ...user,
              app_metadata: {},
              user_metadata: { onlytop_agency_admin: true },
            });
      },
    );
    const response = await attempt.response;
    expect(response.status).toBe(403);
    expect(attempt.fetchRequest).toHaveBeenCalledTimes(2);
    expect(await response.text()).not.toContain(jwt);
  });
  it("does not set an authenticated cookie or claim success if activation password update fails", async () => {
    const attempt = run(
      request("/activate", "POST", {
        tokenHash: invite,
        password: "synthetic password",
      }),
      (url, init) => {
        if (url.pathname === "/auth/v1/verify")
          return json({ access_token: jwt, expires_in: 3600 });
        return init.method === "PUT"
          ? json({ diagnostic: secret }, 500)
          : json(user);
      },
    );
    const response = await attempt.response;
    expect(response.status).toBe(503);
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(await response.text()).not.toContain(secret);
  });
  it.each(["status_updated_by", "revision", "updated_at", "photos", "name"])(
    "does not accept a status write containing caller-controlled %s",
    async (field) => {
      const attempt = run(
        request(`/applications/${app}`, "PATCH", {
          status: "reviewing",
          expectedStatus: "new",
          expectedRevision: 0,
          [field]: "attacker supplied",
        }),
        withRecord(),
      );
      expect((await attempt.response).status).toBe(400);
      expect(
        attempt.fetchRequest.mock.calls.some(
          ([, init]) => init?.method === "PATCH",
        ),
      ).toBe(false);
    },
  );
  it("keeps reads available but never attempts mutation before the revision migration exists", async () => {
    const { revision: _revision, updated_at: _updated, ...legacy } = row;
    const attempt = run(
      request(`/applications/${app}`, "PATCH", {
        status: "reviewing",
        expectedStatus: "new",
        expectedRevision: 0,
      }),
      withRecord(legacy as typeof row),
    );
    expect((await attempt.response).status).toBe(503);
    expect(
      attempt.fetchRequest.mock.calls.some(
        ([, init]) => init?.method === "PATCH",
      ),
    ).toBe(false);
  });
  it("never claims a saved status if the backend omits the required revision increment", async () => {
    const attempt = run(
      request(`/applications/${app}`, "PATCH", {
        status: "reviewing",
        expectedStatus: "new",
        expectedRevision: 0,
      }),
      (url, init) => {
        if (url.pathname === "/auth/v1/user") return json(user);
        return json([
          {
            ...row,
            ...(init.method === "PATCH"
              ? { status: "reviewing", updated_at: "2026-12-05T13:00:00+00:00" }
              : {}),
          },
        ]);
      },
    );
    expect((await attempt.response).status).toBe(503);
  });
});

describe("fragment-only invitation contract", () => {
  it("keeps a valid fragment invite only in memory and strips credentials from the navigation URL", () => {
    const parsed = parseActivationLink(
      `${origin}/agency-admin?page=2#token_hash=${invite}`,
    );
    expect(parsed).toEqual({
      kind: "invite",
      tokenHash: invite,
      cleanHref: "/agency-admin?page=2",
    });
  });
  it.each([
    `?token_hash=${invite}`,
    `?tokenHash=${invite}`,
    `?access_token=${jwt}`,
    `?code=${invite}`,
    `?token_hash=unsafe#token_hash=${invite}`,
    `#access_token=${jwt}&refresh_token=unsafe`,
    "#token_hash=short",
    `#token_hash=${"x".repeat(257)}`,
  ])("rejects and scrubs unsupported invitation %s", (suffix) => {
    const parsed = parseActivationLink(`${origin}/agency-admin${suffix}`);
    expect(parsed.kind).toBe("invalid");
    expect(parsed.tokenHash).toBeNull();
    expect(parsed.cleanHref).toBe("/agency-admin");
  });
});
