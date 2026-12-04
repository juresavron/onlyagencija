import { beforeEach, describe, expect, it, vi } from "vitest";

const calls = vi.hoisted(() => ({
  render: vi.fn(),
  messages: vi.fn(),
  content: vi.fn(),
}));
vi.mock("./i18n", () => ({ loadMessages: calls.messages }));
vi.mock("./tenants/content", () => ({ loadContent: calls.content }));
vi.mock("@tanstack/react-start/server-entry", () => ({
  default: { fetch: calls.render },
}));

import worker, { isNonPageProbe } from "./server";
import { TENANTS, localizedPath } from "./tenants";
import { INDEXNOW_KEY } from "./lib/indexnow";

beforeEach(() => {
  vi.clearAllMocks();
  calls.render.mockImplementation(
    async () =>
      new Response("SSR", {
        headers: { "content-type": "text/html" },
      }),
  );
  calls.messages.mockResolvedValue(undefined);
  calls.content.mockResolvedValue(undefined);
});

describe("probe requests skip rendering", () => {
  it.each([
    "/firebase-key.json",
    "/firebase-adminsdk.json",
    "/keyfile.json",
    "/application_default_credentials.json",
    "/.git/config",
    "/.env",
    "/.env.production",
    "/.aws/credentials",
    "/.vscode/sftp.json",
    "/wp-login.php",
    "/wp-admin",
    "/wp-content/plugins/example/readme.txt",
  ])("returns 404 before loading app code for %s", async (path) => {
    const response = await worker.fetch(
      new Request(`https://norge-fans.com${path}`),
      {},
      {},
    );
    expect(response.status).toBe(404);
    expect(await response.text()).toBe("Not found");
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(calls.render).not.toHaveBeenCalled();
    expect(calls.messages).not.toHaveBeenCalled();
    expect(calls.content).not.toHaveBeenCalled();
  });

  it("keeps HEAD responses bodyless", async () => {
    const response = await worker.fetch(
      new Request("https://norge-fans.com/keyfile.json", { method: "HEAD" }),
      {},
      {},
    );
    expect(response.status).toBe(404);
    expect(await response.text()).toBe("");
    expect(calls.render).not.toHaveBeenCalled();
  });

  it("keeps every tenant's configured public paths and dynamic profile paths", () => {
    for (const tenant of Object.values(TENANTS)) {
      for (const path of Object.values(tenant.routeSlugs)) {
        expect(isNonPageProbe(path), `${tenant.key}: ${path}`).toBe(false);
      }
      for (const base of ["/creator", "/city", "/category"]) {
        const path = `${localizedPath(tenant, base)}/example.json`;
        expect(isNonPageProbe(path), `${tenant.key}: ${path}`).toBe(false);
      }
    }
  });

  it.each([
    "/",
    "/faq",
    "/robots.txt",
    "/sitemap.xml",
    "/llms.txt",
    "/admin",
    "/_serverFn/AbC.json",
    "/api/data.json",
  ])("leaves %s to its existing handler", async (path) => {
    const response = await worker.fetch(
      new Request(`https://uk-fans.com${path}`),
      {},
      {},
    );
    expect(response.status).toBe(200);
    expect(calls.render).toHaveBeenCalledOnce();
    expect(calls.render.mock.calls[0][0].url).toBe(
      `https://uk-fans.com${path}`,
    );
  });

  it("preserves IndexNow verification without rendering", async () => {
    const response = await worker.fetch(
      new Request(`https://uk-fans.com/${INDEXNOW_KEY}.txt`),
      {},
      {},
    );
    expect(response.status).toBe(200);
    expect(await response.text()).toBe(INDEXNOW_KEY);
    expect(calls.render).not.toHaveBeenCalled();
  });

  it.each([
    "/assets/app.json",
    "/icons/gr-192.png",
    "/fonts/Inter-var.woff2",
    "/_card-images/example.webp",
  ])("preserves framework and asset paths: %s", (path) => {
    expect(isNonPageProbe(path)).toBe(false);
  });
});
