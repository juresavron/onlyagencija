import { describe, expect, it, vi } from "vitest";
import { isAgencyDeployment, serveAgencyRequest } from "./production.server";

const origin = "https://onlytop-agency.example.workers.dev";

describe("dedicated agency deployment boundary", () => {
  it("requires the explicit deployment opt-in", () => {
    expect(isAgencyDeployment({})).toBe(false);
    expect(isAgencyDeployment({ ONLYAGENCIJA_DEPLOYMENT: "agency" })).toBe(
      true,
    );
  });

  it("cannot serve or change an inherited or purchased domain", async () => {
    const render = vi.fn();
    for (const host of [
      "greecefans.com",
      "onlytopgreece.eu",
      "other.example.workers.dev",
      "onlytop-agency.example.workers.dev.attacker.com",
    ]) {
      expect(
        (await serveAgencyRequest(new Request(`https://${host}/`), render))
          .status,
      ).toBe(404);
    }
    expect(render).not.toHaveBeenCalled();
  });

  it("blocks inherited routes and server-function calls before rendering", async () => {
    const render = vi.fn();
    for (const path of [
      "/admin",
      "/admin/orders",
      "/creators",
      "/blog",
      "/api/legacy",
      "/_serverFn/abc",
      "/design-language",
    ]) {
      expect(
        (await serveAgencyRequest(new Request(origin + path), render)).status,
      ).toBe(404);
    }
    expect(render).not.toHaveBeenCalled();
  });

  it("returns agency machine identity without template rendering", async () => {
    const render = vi.fn();
    const robots = await serveAgencyRequest(
      new Request(origin + "/robots.txt"),
      render,
    );
    expect(await robots.text()).toContain("Disallow: /");
    const manifest = await serveAgencyRequest(
      new Request(origin + "/site.webmanifest"),
      render,
    );
    expect((await manifest.json()).name).toBe("Onlytop Agency");
    const sitemap = await serveAgencyRequest(
      new Request(origin + "/sitemap.xml"),
      render,
    );
    expect(await sitemap.text()).not.toContain("greecefans");
    expect(render).not.toHaveBeenCalled();
  });

  it("preserves application POST bodies and private headers", async () => {
    const request = new Request(origin + "/api/applications", {
      method: "POST",
      body: "private payload",
    });
    const render = vi.fn(async (received: Request) => {
      expect(received).toBe(request);
      expect(await received.text()).toBe("private payload");
      return Response.json({ reference: "OA-example" }, { status: 201 });
    });
    const response = await serveAgencyRequest(request, render);
    expect(response.status).toBe(201);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("normalizes agency URLs without Greek localized slugs or losing intent", async () => {
    const response = await serveAgencyRequest(
      new Request(origin + "/Services/?market=spain"),
      vi.fn(),
    );
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      origin + "/services?market=spain",
    );
  });

  it("renders agency pages and shields unexpected failures", async () => {
    const render = vi.fn(
      async () =>
        new Response("Onlytop Agency", {
          headers: { "content-type": "text/html" },
        }),
    );
    const page = await serveAgencyRequest(
      new Request(origin + "/apply"),
      render,
    );
    expect(page.status).toBe(200);
    expect(page.headers.get("content-security-policy")).toBe(
      "frame-ancestors 'self'",
    );
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const failed = await serveAgencyRequest(
      new Request(origin + "/apply"),
      async () => {
        throw new Error("SSR failed");
      },
    );
    expect(failed.status).toBe(503);
    expect(await failed.text()).toContain("Onlytop Agency");
    quiet.mockRestore();
  });
});
