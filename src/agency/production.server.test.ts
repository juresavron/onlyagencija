import { describe, expect, it, vi } from "vitest";
import { isAgencyDeployment, serveAgencyRequest } from "./production.server";
import { agencyMarkets } from "./markets";
import { AGENCY_ORIGIN, rewriteAgencyUrl } from "./hosts";

const origin = "https://onlytop-agency.example.workers.dev";

describe("dedicated agency deployment boundary", () => {
  it("requires the explicit deployment opt-in", () => {
    expect(isAgencyDeployment({})).toBe(false);
    expect(isAgencyDeployment({ ONLYAGENCIJA_DEPLOYMENT: "agency" })).toBe(
      true,
    );
  });

  it("cannot serve or change an inherited or unrelated domain", async () => {
    const render = vi.fn();
    for (const host of [
      "greecefans.com",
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

describe("country agency deployment boundary", () => {
  const countries = agencyMarkets.filter((market) => market.directoryDomain);

  it.each(countries)(
    "renders the $label root through its own agency route",
    async (market) => {
      const render = vi.fn((request: Request) => {
        const internal = rewriteAgencyUrl(new URL(request.url), "input");
        expect(internal?.pathname).toBe(`/markets/${market.id}`);
        return new Response(`Onlytop Agency / ${market.label}`, {
          headers: { "content-type": "text/html" },
        });
      });
      const response = await serveAgencyRequest(
        new Request(`https://${market.directoryDomain}/`),
        render,
      );
      expect(response.status).toBe(200);
      expect(await response.text()).toContain(market.label);
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      expect(render).toHaveBeenCalledTimes(1);
    },
  );

  it.each(countries)(
    "canonicalizes the $label www alias and internal market path",
    async (market) => {
      const render = vi.fn();
      const www = await serveAgencyRequest(
        new Request(`https://www.${market.directoryDomain}/`),
        render,
      );
      expect(www.status).toBe(301);
      expect(www.headers.get("location")).toBe(
        `https://${market.directoryDomain}/`,
      );
      const internal = await serveAgencyRequest(
        new Request(`https://${market.directoryDomain}/markets/${market.id}`),
        render,
      );
      expect(internal.status).toBe(301);
      expect(internal.headers.get("location")).toBe(
        `https://${market.directoryDomain}/`,
      );
      expect(render).not.toHaveBeenCalled();
    },
  );

  it("routes application and demo entry to the central agency with host market context", async () => {
    const render = vi.fn();
    for (const path of [
      "/apply",
      "/services",
      "/approach",
      "/demo",
      "/demo/apply",
    ]) {
      const response = await serveAgencyRequest(
        new Request(
          `https://onlytopspain.eu${path}?service=content&email=private@example.invalid`,
        ),
        render,
      );
      expect(response.status).toBe(302);
      expect(response.headers.get("location")).toBe(
        `${AGENCY_ORIGIN}${path}?market=spain&service=content`,
      );
    }
    expect(render).not.toHaveBeenCalled();
  });

  it("blocks country directory/admin/API paths and all country POSTs before rendering", async () => {
    const render = vi.fn();
    for (const path of [
      "/directory",
      "/directory/spain",
      "/directory/greece",
      "/admin",
      "/api/applications",
      "/_serverFn/abc",
      "/creators",
    ]) {
      const response = await serveAgencyRequest(
        new Request(`https://onlytopspain.eu${path}`),
        render,
      );
      expect(response.status).toBe(404);
    }
    expect(
      (
        await serveAgencyRequest(
          new Request("https://onlytopspain.eu/api/applications", {
            method: "POST",
            body: "private payload",
          }),
          render,
        )
      ).status,
    ).toBe(404);
    expect(
      (
        await serveAgencyRequest(
          new Request("https://onlytopspain.eu/", {
            method: "POST",
            body: "private payload",
          }),
          render,
        )
      ).status,
    ).toBe(405);
    expect(render).not.toHaveBeenCalled();
  });

  it("serves country-specific noindex machine identity without tenant metadata", async () => {
    const render = vi.fn();
    const manifest = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/site.webmanifest"),
      render,
    );
    expect((await manifest.json()).name).toBe("Onlytop Agency · Poland");
    const llms = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/llms.txt"),
      render,
    );
    expect(await llms.text()).toContain("Onlytop Agency / Poland");
    const robots = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/robots.txt"),
      render,
    );
    expect(await robots.text()).toContain("Disallow: /");
    const sitemap = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/sitemap.xml"),
      render,
    );
    expect(await sitemap.text()).not.toContain("greecefans");
    expect(render).not.toHaveBeenCalled();
  });
});
