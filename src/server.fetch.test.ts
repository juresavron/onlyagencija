import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { render, loadMessages, loadContent } = vi.hoisted(() => ({
  render: vi.fn(),
  loadMessages: vi.fn(),
  loadContent: vi.fn(),
}));
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: { fetch: render },
}));
vi.mock("./i18n", () => ({ loadMessages }));
vi.mock("./tenants/content", () => ({ loadContent }));

import worker from "./server";
import { TENANTS } from "./tenants";

const match = vi.fn();
const put = vi.fn();
const waitUntil = vi.fn();
const html = () =>
  new Response("<html>public directory</html>", {
    headers: { "content-type": "text/html; charset=utf-8" },
  });

beforeEach(() => {
  vi.clearAllMocks();
  match.mockResolvedValue(undefined);
  put.mockResolvedValue(undefined);
  loadMessages.mockResolvedValue(undefined);
  loadContent.mockResolvedValue(undefined);
  render.mockImplementation(html);
  vi.stubGlobal("caches", { default: { match, put } });
});
afterEach(() => vi.unstubAllGlobals());

describe("public Worker request pipeline", () => {
  it("renders the first request through the initialized framework", async () => {
    const request = new Request(`${TENANTS.no.siteUrl}/`);
    const response = await worker.fetch(request, {}, { waitUntil });
    expect(response.status).toBe(200);
    expect(render).toHaveBeenCalledExactlyOnceWith(request);
    expect(loadMessages).toHaveBeenCalledWith(TENANTS.no.locale.lang);
    expect(loadContent).toHaveBeenCalledWith("no");
    expect(put).toHaveBeenCalledWith(
      `${request.url}?__html_geo=XX-unknown`,
      expect.any(Response),
    );
    expect(waitUntil).toHaveBeenCalledWith(expect.any(Promise));
  });

  it("returns a cache hit before loading messages, content or rendering", async () => {
    match.mockResolvedValue(html());
    const response = await worker.fetch(
      new Request(`${TENANTS.no.siteUrl}/`),
      {},
      { waitUntil },
    );
    expect(response.status).toBe(200);
    expect(render).not.toHaveBeenCalled();
    expect(loadMessages).not.toHaveBeenCalled();
    expect(loadContent).not.toHaveBeenCalled();
  });

  it("keeps different production hosts in separate cache entries", async () => {
    for (const tenant of [TENANTS.no, TENANTS.fr]) {
      await worker.fetch(new Request(`${tenant.siteUrl}/`), {}, { waitUntil });
    }
    expect(match.mock.calls.map(([url]) => url)).toEqual([
      `${TENANTS.no.siteUrl}/?__html_geo=XX-unknown`,
      `${TENANTS.fr.siteUrl}/?__html_geo=XX-unknown`,
    ]);
    expect(put.mock.calls.map(([url]) => url)).toEqual([
      `${TENANTS.no.siteUrl}/?__html_geo=XX-unknown`,
      `${TENANTS.fr.siteUrl}/?__html_geo=XX-unknown`,
    ]);
  });

  it.each(["authorization", "cookie"] as const)(
    "bypasses shared cache for %s requests",
    async (credential) => {
      const response = await worker.fetch(
        new Request(`${TENANTS.no.siteUrl}/`, {
          headers: { [credential]: "test-credential" },
        }),
        {},
        { waitUntil },
      );
      expect(render).toHaveBeenCalledOnce();
      expect(match).not.toHaveBeenCalled();
      expect(put).not.toHaveBeenCalled();
      expect(response.headers.get("cache-control")).toBe("private, no-store");
    },
  );

  it("recovers from a failed render on the following request", async () => {
    render.mockRejectedValueOnce(new Error("temporary renderer failure"));
    const errorLog = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const request = new Request(`${TENANTS.no.siteUrl}/`);
      expect((await worker.fetch(request, {}, { waitUntil })).status).toBe(500);
      expect(put).not.toHaveBeenCalled();
      expect((await worker.fetch(request, {}, { waitUntil })).status).toBe(200);
    } finally {
      errorLog.mockRestore();
    }
  });

  it.each(["/site.webmanifest", "/icon.svg", "/favicon.ico"])(
    "routes the public brand endpoint %s to its handler",
    async (path) => {
      const request = new Request(`${TENANTS.hr.siteUrl}${path}`);
      const response = await worker.fetch(request, {}, { waitUntil });
      expect(response.status).toBe(200);
      expect(render).toHaveBeenCalledExactlyOnceWith(request);
    },
  );

  it("short-circuits unknown root-level file requests", async () => {
    const response = await worker.fetch(
      new Request(`${TENANTS.hr.siteUrl}/missing-icon.svg`),
      {},
      { waitUntil },
    );
    expect(response.status).toBe(404);
    expect(render).not.toHaveBeenCalled();
  });

  it("rejects an unknown host without loading or caching a tenant", async () => {
    const response = await worker.fetch(
      new Request("https://unknown.invalid/"),
      {},
      { waitUntil },
    );
    expect(response.status).toBe(404);
    expect(render).not.toHaveBeenCalled();
    expect(match).not.toHaveBeenCalled();
    expect(put).not.toHaveBeenCalled();
  });
});
