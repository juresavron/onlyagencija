// Keep released-host coverage independent of the current production attachments.
vi.mock("./seo-release", () => ({
  INDEXABLE_AGENCY_MARKETS: [
    "argentina",
    "spain",
    "romania",
    "portugal",
    "poland",
    "greece",
  ],
}));

import { describe, expect, it, vi } from "vitest";
import { isAgencyDeployment, serveAgencyRequest } from "./production.server";
import { agencyMarkets } from "./markets";
import { AGENCY_ORIGIN, rewriteAgencyUrl } from "./hosts";
import { getAgencyLocale } from "./locales";
import { agencyEditorialHref, agencyEditorialRoutes } from "./editorial/paths";
import { isIndexableAgencyMarket } from "./seo";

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

  it("routes only the dedicated central admin API and keeps it private", async () => {
    const render = vi.fn(() => Response.json({ user: null }));
    const response = await serveAgencyRequest(
      new Request(`${origin}/api/agency-admin/session`),
      render,
    );
    expect(render).toHaveBeenCalledTimes(1);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect(response.headers.get("referrer-policy")).toBe("no-referrer");
  });

  it("redirects plaintext central admin pages but rejects plaintext API credentials", async () => {
    const render = vi.fn();
    const page = await serveAgencyRequest(
      new Request(origin.replace("https:", "http:") + "/agency-admin"),
      render,
    );
    expect(page.status).toBe(301);
    expect(page.headers.get("location")).toBe(origin + "/agency-admin");
    const login = await serveAgencyRequest(
      new Request(
        origin.replace("https:", "http:") + "/api/agency-admin/login",
        { method: "POST", body: "private credentials" },
      ),
      render,
    );
    expect(login.status).toBe(403);
    expect(render).not.toHaveBeenCalled();
  });

  it.each(agencyMarkets.filter((market) => market.directoryDomain))(
    "keeps $label admin pages and APIs unavailable for all methods",
    async (market) => {
      const render = vi.fn();
      for (const path of [
        "/agency-admin",
        "/api/agency-admin/login",
        "/api/agency-admin/session",
      ])
        for (const method of ["GET", "POST", "PATCH"])
          expect(
            (
              await serveAgencyRequest(
                new Request(`https://${market.directoryDomain}${path}`, {
                  method,
                }),
                render,
              )
            ).status,
          ).toBe(404);
      expect(render).not.toHaveBeenCalled();
    },
  );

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
      expect(response.headers.get("x-robots-tag")).toBe(
        isIndexableAgencyMarket(market) ? null : "noindex, nofollow",
      );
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
      for (const entry of [
        `https://www.${market.directoryDomain}/MARKETS/${market.id}/?service=content`,
        `http://www.${market.directoryDomain}/markets/${market.id}?service=content`,
        `http://${market.directoryDomain}/?service=content`,
      ]) {
        const canonical = await serveAgencyRequest(new Request(entry), render);
        expect(canonical.status).toBe(301);
        expect(canonical.headers.get("location")).toBe(
          `https://${market.directoryDomain}/?service=content`,
        );
        expect(canonical.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      }
      expect(render).not.toHaveBeenCalled();
    },
  );

  it("routes application and demo entry to the central agency with host market context", async () => {
    const render = vi.fn();
    for (const path of ["/apply", "/approach", "/demo", "/demo/apply"]) {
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

  it("serves country-specific machine identity without tenant metadata", async () => {
    const render = vi.fn();
    const manifest = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/site.webmanifest"),
      render,
    );
    expect((await manifest.json()).name).toBe("Onlytop Agency · Polska");
    const llms = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/llms.txt"),
      render,
    );
    expect(await llms.text()).toContain(getAgencyLocale("poland").description);
    const robots = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/robots.txt"),
      render,
    );
    const body = await robots.text();
    expect(body).toContain("Allow: /");
    expect(body).not.toMatch(/^Disallow:\s*\/$/m);
    expect(body).toContain("Sitemap: https://onlytoppoland.eu/sitemap.xml");
    const sitemap = await serveAgencyRequest(
      new Request("https://onlytoppoland.eu/sitemap.xml"),
      render,
    );
    expect(await sitemap.text()).not.toContain("greecefans");
    expect(render).not.toHaveBeenCalled();
  });
});

describe("country indexing release policy", () => {
  const active = ["spain"];
  const html = () =>
    new Response("<h1>Agencia OnlyFans en España</h1>", {
      headers: { "content-type": "text/html; charset=utf-8" },
    });

  it.each(agencyMarkets.filter((market) => isIndexableAgencyMarket(market)))(
    "allows crawlers to read $label robots and sitemap without indexing restrictions",
    async (market) => {
      const render = vi.fn();
      for (const path of ["/robots.txt", "/sitemap.xml"])
        for (const method of ["GET", "HEAD"]) {
          const response = await serveAgencyRequest(
            new Request(`https://${market.directoryDomain}${path}`, { method }),
            render,
          );
          expect(response.status).toBe(200);
          expect(
            response.headers.has("x-robots-tag"),
            `${method} ${path}`,
          ).toBe(false);
          expect(response.headers.get("content-type")).toContain(
            path === "/sitemap.xml" ? "application/xml" : "text/plain",
          );
          expect(response.headers.get("cache-control")).toBe("no-store");
          expect(response.headers.get("x-content-type-options")).toBe(
            "nosniff",
          );
        }
      expect(render).not.toHaveBeenCalled();
    },
  );

  it("keeps central and staged crawler files noindexed and honours the explicit release gate", async () => {
    const render = vi.fn();
    for (const host of [origin, "https://onlytopukraine.eu"])
      for (const path of ["/robots.txt", "/sitemap.xml"])
        for (const method of ["GET", "HEAD"]) {
          const response = await serveAgencyRequest(
            new Request(host + path, { method }),
            render,
          );
          expect(response.status).toBe(200);
          expect(response.headers.get("x-robots-tag")).toBe(
            "noindex, nofollow",
          );
        }
    for (const path of ["/robots.txt", "/sitemap.xml"]) {
      const unreleased = await serveAgencyRequest(
        new Request(`https://onlytopspain.eu${path}`),
        render,
        [],
      );
      expect(unreleased.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      const redirect = await serveAgencyRequest(
        new Request(`http://www.onlytopspain.eu${path}`),
        render,
      );
      expect(redirect.status).toBe(301);
      expect(redirect.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
    expect(render).not.toHaveBeenCalled();
  });

  it("keeps every staged country noindexed, including Ukraine", async () => {
    for (const market of agencyMarkets.filter((item) => item.directoryDomain)) {
      const response = await serveAgencyRequest(
        new Request(`https://${market.directoryDomain}/`),
        html,
        [],
      );
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
  });

  it("removes noindex only from an explicitly active country HTML 200 homepage", async () => {
    for (const method of ["GET", "HEAD"]) {
      const response = await serveAgencyRequest(
        new Request("https://onlytopspain.eu/", { method }),
        html,
        active,
      );
      expect(response.status).toBe(200);
      expect(response.headers.has("x-robots-tag")).toBe(false);
      expect(response.headers.get("x-content-type-options")).toBe("nosniff");
      expect(response.headers.get("content-security-policy")).toBe(
        "frame-ancestors 'self'",
      );
    }
    const inactive = await serveAgencyRequest(
      new Request("https://onlytopargentina.eu/"),
      html,
      active,
    );
    expect(inactive.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("keeps preview, demo and central market pages shielded when a country activates", async () => {
    for (const path of [
      "/",
      "/demo",
      "/demo/apply",
      "/markets/spain",
      "/apply?market=spain",
      "/privacy?market=spain",
      "/terms?market=spain",
    ]) {
      const response = await serveAgencyRequest(
        new Request(origin + path),
        html,
        active,
      );
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
  });

  it("shields redirects, errors, non-HTML output and auxiliary routes even on an active country", async () => {
    const render = vi.fn(html);
    for (const path of [
      "/markets/spain",
      "/apply",
      "/privacy",
      "/terms",
      "/does-not-exist",
      "/llms.txt",
      "/site.webmanifest",
      "/favicon.ico",
      "/agency/mark.svg",
    ]) {
      const response = await serveAgencyRequest(
        new Request(`https://onlytopspain.eu${path}`),
        render,
        active,
      );
      expect(response.headers.get("x-robots-tag"), path).toBe(
        "noindex, nofollow",
      );
    }
    const www = await serveAgencyRequest(
      new Request("https://www.onlytopspain.eu/"),
      render,
      active,
    );
    expect(www.status).toBe(301);
    expect(www.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    for (const status of [301, 404, 500, 503]) {
      const response = await serveAgencyRequest(
        new Request("https://onlytopspain.eu/"),
        () =>
          new Response("Failure", {
            status,
            headers: { "content-type": "text/html" },
          }),
        active,
      );
      expect(response.headers.get("x-robots-tag"), String(status)).toBe(
        "noindex, nofollow",
      );
    }
    const json = await serveAgencyRequest(
      new Request("https://onlytopspain.eu/"),
      () => Response.json({ error: "failure" }),
      active,
    );
    expect(json.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("keeps thrown SSR failures noindexed on an active country", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const failed = await serveAgencyRequest(
        new Request("https://onlytopspain.eu/"),
        () => {
          throw new Error("SSR failed");
        },
        active,
      );
      expect(failed.status).toBe(503);
      expect(failed.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    } finally {
      quiet.mockRestore();
    }
  });

  it("keeps thrown central application errors shielded without exposing a receipt", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    try {
      const failed = await serveAgencyRequest(
        new Request(origin + "/api/applications", {
          method: "POST",
          body: "private payload",
        }),
        () => {
          throw new Error("Application handler failed");
        },
        active,
      );
      expect(failed.status).toBe(503);
      expect(failed.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      expect(failed.headers.get("cache-control")).toBe("no-store");
      expect(await failed.text()).not.toContain("OA-");
    } finally {
      quiet.mockRestore();
    }
  });

  it("keeps seventeen source pages and the blog index discoverable when CMS configuration is unavailable", async () => {
    const render = vi.fn(() => {
      throw new Error("Machine routes must not render");
    });
    const robots = await serveAgencyRequest(
      new Request("https://onlytopspain.eu/robots.txt"),
      render,
      active,
    );
    expect(await robots.text()).toContain(
      "Sitemap: https://onlytopspain.eu/sitemap.xml",
    );
    const sitemap = await serveAgencyRequest(
      new Request("https://onlytopspain.eu/sitemap.xml"),
      render,
      active,
    );
    const xml = await sitemap.text();
    expect(sitemap.headers.get("content-type")).toContain("application/xml");
    expect(xml.match(/<loc>/g)).toHaveLength(18);
    expect(xml).toContain("<loc>https://onlytopspain.eu/insights</loc>");
    expect(xml).toContain("<loc>https://onlytopspain.eu/</loc>");
    expect(xml).not.toMatch(
      /directory|creator|city|privacy|apply|lastmod|greecefans|workers\.dev/,
    );
    const inactive = await serveAgencyRequest(
      new Request("https://onlytopukraine.eu/sitemap.xml"),
      render,
      active,
    );
    expect(await inactive.text()).not.toContain("<loc>");
    const central = await serveAgencyRequest(
      new Request(origin + "/robots.txt"),
      render,
      active,
    );
    expect(await central.text()).toContain("Disallow: /");
    expect(render).not.toHaveBeenCalled();
  });
});

describe("native country guide and service request boundary", () => {
  const countries = agencyMarkets.filter((market) => market.directoryDomain);
  const html = () =>
    new Response("Native agency content", {
      headers: { "content-type": "text/html; charset=utf-8" },
    });

  it.each(countries)(
    "renders all sixteen registered $label pages in their own market context",
    async (market) => {
      for (const page of agencyEditorialRoutes(market.id)) {
        const path = agencyEditorialHref(market.id, page.kind, page.id)!;
        const render = vi.fn((request: Request) => {
          const internal = rewriteAgencyUrl(new URL(request.url), "input");
          expect(internal?.pathname).toBe(
            agencyEditorialHref(market.id, page.kind, page.id, false),
          );
          return html();
        });
        const response = await serveAgencyRequest(
          new Request(`https://${market.directoryDomain}${path}`),
          render,
        );
        expect(response.status, path).toBe(200);
        expect(response.headers.has("x-robots-tag"), path).toBe(
          market.id === "ukraine",
        );
        expect(render).toHaveBeenCalledTimes(1);
      }
    },
  );

  it("canonicalizes legacy aliases, internal routes, casing and www/HTTP in one hop", async () => {
    const render = vi.fn(html);
    for (const [source, target] of [
      ["/blog", "/guias"],
      ["/blog/fees", "/guias/precios-agencia-onlyfans"],
      ["/services", "/servicios"],
      ["/services/content", "/servicios/planificacion-contenido"],
      ["/markets/spain/guides/fees", "/guias/precios-agencia-onlyfans"],
      ["/markets/spain/services/content", "/servicios/planificacion-contenido"],
      ["/GUIAS/PRECIOS-AGENCIA-ONLYFANS/", "/guias/precios-agencia-onlyfans"],
    ]) {
      for (const origin of [
        "https://onlytopspain.eu",
        "http://www.onlytopspain.eu",
      ]) {
        const response = await serveAgencyRequest(
          new Request(`${origin}${source}?service=content`),
          render,
        );
        expect(response.status, source).toBe(301);
        expect(response.headers.get("location")).toBe(
          `https://onlytopspain.eu${target}?service=content`,
        );
        expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      }
    }
    expect(render).not.toHaveBeenCalled();
  });

  it("rejects unknown guide/service slugs and foreign-market internal routes before rendering", async () => {
    const render = vi.fn(html);
    for (const path of [
      "/guias/unknown",
      "/servicios/unknown",
      "/blog/unknown",
      "/services/unknown",
      "/markets/poland/guides/fees",
      "/markets/spain/guides/unknown",
      "/guias/precios-agencia-onlyfans/extra",
    ]) {
      const response = await serveAgencyRequest(
        new Request(`https://onlytopspain.eu${path}`),
        render,
      );
      expect(response.status, path).toBe(404);
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
    expect(render).not.toHaveBeenCalled();
  });

  it("keeps editorial preview pages and staged countries noindexed", async () => {
    for (const page of agencyEditorialRoutes("spain")) {
      const central = agencyEditorialHref("spain", page.kind, page.id, false)!;
      const preview = await serveAgencyRequest(
        new Request(origin + central),
        html,
      );
      expect(preview.status).toBe(200);
      expect(preview.headers.get("x-robots-tag")).toBe("noindex, nofollow");
      const stagedPath = agencyEditorialHref("ukraine", page.kind, page.id)!;
      const staged = await serveAgencyRequest(
        new Request(`https://onlytopukraine.eu${stagedPath}`),
        html,
      );
      expect(staged.status).toBe(200);
      expect(staged.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
  });

  it("does not expose the inherited blog or relax error/private API controls", async () => {
    const render = vi.fn(html);
    for (const path of ["/blog", "/blog/fees", "/admin", "/api/legacy"]) {
      expect(
        (await serveAgencyRequest(new Request(origin + path), render)).status,
      ).toBe(404);
    }
    const url = "https://onlytopspain.eu/guias/precios-agencia-onlyfans";
    for (const status of [301, 404, 500, 503]) {
      const response = await serveAgencyRequest(
        new Request(url),
        () =>
          new Response("Failure", {
            status,
            headers: { "content-type": "text/html" },
          }),
      );
      expect(response.headers.get("x-robots-tag")).toBe("noindex, nofollow");
    }
    expect(
      (
        await serveAgencyRequest(
          new Request(url, { method: "POST", body: "private payload" }),
          render,
        )
      ).status,
    ).toBe(405);
    expect(render).not.toHaveBeenCalled();
  });
});
