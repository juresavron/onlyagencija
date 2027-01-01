import { publishedEquivalent } from "./market-links";
import { isAgencyPath } from "./identity";
import { countryAgencyRedirect, resolveAgencyHost } from "./hosts";
import { getAgencyLocale } from "./locales";
import {
  AGENCY_ROBOTS_NOINDEX,
  countryAgencyRobots,
  countryAgencySitemap,
  agencyPublicRobots,
  agencyPublicSitemap,
  isPublicAgencyHost,
  isPublicAgencyPage,
  isIndexableAgencyMarket,
  isCountryAgencyPage,
} from "./seo";
import { INDEXABLE_AGENCY_MARKETS } from "./seo-release";
import { agencyEditorialHref, resolveEditorialPath } from "./editorial/paths";
import { blogHref, resolveBlogPath } from "./blog/paths";
import { readPublishedBlogSummaries } from "./blog/public.server";

/** Only this dedicated Worker opts in; the reference network stays unchanged. */
export function isAgencyDeployment(env: unknown): boolean {
  return (
    (env as { ONLYAGENCIJA_DEPLOYMENT?: string } | undefined)
      ?.ONLYAGENCIJA_DEPLOYMENT === "agency"
  );
}

export function isAgencyProductionHost(hostname: string): boolean {
  return !!resolveAgencyHost(hostname);
}

function shield(response: Response, indexable = false): Response {
  const out = new Response(response.body, response);
  const successfulHtml =
    out.status === 200 &&
    out.headers.get("content-type")?.includes("text/html");
  if (indexable && successfulHtml) out.headers.delete("x-robots-tag");
  else out.headers.set("x-robots-tag", AGENCY_ROBOTS_NOINDEX);
  out.headers.set("x-content-type-options", "nosniff");
  out.headers.set("referrer-policy", "strict-origin-when-cross-origin");
  out.headers.set("cache-control", "no-store");
  if (out.headers.get("content-type")?.includes("text/html"))
    out.headers.set("content-security-policy", "frame-ancestors 'self'");
  return out;
}

function notFound(): Response {
  return new Response("Onlytop Agency — page not found.", {
    status: 404,
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

/** Inspect decoded aliases before the framework has a chance to match them.
 * Public Unicode paths are not blanket-rejected; only malformed/control
 * encodings and aliases of private, inherited or framework roots are denied.
 */
function decodedBoundaryPath(pathname: string): string | undefined {
  let decoded = pathname;
  for (let attempt = 0; attempt < 4; attempt++) {
    // Encoded separators can change the path hierarchy after routing.
    if (/%(?:2f|5c)/i.test(decoded)) return undefined;
    let next: string;
    try {
      next = decodeURIComponent(decoded);
    } catch {
      return undefined;
    }
    if (
      next.includes("\\") ||
      next.includes("?") ||
      next.includes("#") ||
      [...next].some(
        (character) =>
          character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127,
      )
    )
      return undefined;
    if (next === decoded) return decoded.replace(/\/{2,}/g, "/");
    decoded = next;
  }
  return undefined;
}

async function renderShielded(
  request: Request,
  render: (request: Request) => Response | Promise<Response>,
  indexable = false,
): Promise<Response> {
  try {
    return shield(await render(request), indexable);
  } catch (error) {
    console.error("Agency request failed", error);
    return shield(
      new Response(
        "Onlytop Agency is temporarily unavailable. Please try again.",
        {
          status: 503,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "retry-after": "60",
          },
        },
      ),
    );
  }
}

/** Keep the template's APIs, admin, crawlers and tenant canonicalization out
 * of the dedicated deployment. Country hosts expose only their own agency
 * home and registered native editorial/service pages. */
export async function serveAgencyRequest(
  request: Request,
  render: (request: Request) => Response | Promise<Response>,
  indexableMarkets: readonly string[] = INDEXABLE_AGENCY_MARKETS,
): Promise<Response> {
  const url = new URL(request.url);
  const host = resolveAgencyHost(url.hostname);
  if (!host) return shield(notFound());
  const boundaryPath = decodedBoundaryPath(url.pathname);
  if (
    boundaryPath === undefined ||
    (boundaryPath !== url.pathname &&
      (!isAgencyPath(boundaryPath.toLowerCase()) ||
        boundaryPath.startsWith("/_") ||
        /^\/(?:agency-admin|admin)(?:\/|$)/i.test(boundaryPath)))
  )
    return shield(notFound());
  // The only country-host APIs are public, bounded analytics writes and
  // published blog reads. Private admin and inherited APIs remain central-only.
  if (url.pathname === "/api/agency-events")
    return renderShielded(request, render);
  if (url.pathname === "/api/agency-blog") {
    if (!["GET", "HEAD"].includes(request.method))
      return shield(
        new Response(null, {
          status: 405,
          headers: { allow: "GET, HEAD" },
        }),
      );
    return renderShielded(request, render);
  }
  if (host.kind === "country") {
    if (
      url.pathname.startsWith("/api/") ||
      /^\/(?:agency-admin|admin)(?:\/|$)/i.test(url.pathname)
    )
      return shield(notFound());
    if (!["GET", "HEAD"].includes(request.method))
      return shield(
        new Response(null, { status: 405, headers: { allow: "GET, HEAD" } }),
      );
    const clean = url.pathname.toLowerCase().replace(/\/+$/, "") || "/";
    const ownMarketPath = clean === `/markets/${host.market.id}`;
    const editorialPage = resolveEditorialPath(host.market.id, clean);
    const blogPage = resolveBlogPath(host.market.id, clean);
    const editorialPath = editorialPage
      ? agencyEditorialHref(
          host.market.id,
          editorialPage.kind,
          editorialPage.id,
        )
      : undefined;
    const canonicalPath = ownMarketPath
      ? "/"
      : (editorialPath ??
        (blogPage
          ? blogHref(host.market.id, blogPage.slug, true)
          : url.pathname));
    if (
      url.hostname !== host.canonicalHostname ||
      url.protocol !== "https:" ||
      url.pathname !== canonicalPath
    ) {
      url.hostname = host.canonicalHostname;
      url.protocol = "https:";
      url.pathname = canonicalPath;
      return shield(
        new Response(null, { status: 301, headers: { location: url.href } }),
      );
    }
  }

  if (
    host.kind === "agency" &&
    isPublicAgencyHost(host) &&
    ["GET", "HEAD"].includes(request.method)
  ) {
    const target = publishedEquivalent(url.pathname);
    if (target)
      return shield(
        new Response(null, {
          status: 301,
          headers: { location: target, "referrer-policy": "no-referrer" },
        }),
      );
  }
  const privateAdminPath =
    /^\/(?:agency-admin|admin)(?:\/|$)/.test(url.pathname) ||
    url.pathname.startsWith("/api/agency-admin/");
  if (
    isPublicAgencyHost(host) &&
    ["GET", "HEAD"].includes(request.method) &&
    (url.hostname !== host.canonicalHostname || url.protocol !== "https:")
  ) {
    url.hostname = host.canonicalHostname;
    url.protocol = "https:";
    const response = shield(
      new Response(null, { status: 301, headers: { location: url.href } }),
    );
    if (privateAdminPath)
      response.headers.set("referrer-policy", "no-referrer");
    return response;
  }
  if (
    host.kind === "agency" &&
    privateAdminPath &&
    url.protocol !== "https:" &&
    !["localhost", "127.0.0.1"].includes(url.hostname)
  ) {
    if (
      /^\/(?:agency-admin|admin)(?:\/|$)/.test(url.pathname) &&
      ["GET", "HEAD"].includes(request.method)
    ) {
      url.protocol = "https:";
      const response = shield(
        new Response(null, { status: 301, headers: { location: url.href } }),
      );
      response.headers.set("referrer-policy", "no-referrer");
      return response;
    }
    const response = shield(
      Response.json(
        { error: "Use the secure HTTPS admin website.", code: "forbidden" },
        { status: 403 },
      ),
    );
    response.headers.set("referrer-policy", "no-referrer");
    return response;
  }

  // Only the central agency exposes its dedicated authenticated API. Country
  // hosts already reject every API above; inherited /admin subroutes and server functions
  // stay blocked. The handler itself verifies its host and each private request.
  if (host.kind === "agency" && url.pathname.startsWith("/api/agency-admin/")) {
    const response = await renderShielded(request, render);
    response.headers.set("referrer-policy", "no-referrer");
    return response;
  }

  if (
    host.kind === "agency" &&
    /^\/(?:agency-admin\/?|admin\/)$/.test(url.pathname)
  ) {
    url.pathname = "/admin";
    const response = shield(
      new Response(null, {
        status: 301,
        headers: { location: url.href },
      }),
    );
    response.headers.set("referrer-policy", "no-referrer");
    return response;
  }
  if (/^\/agency-admin\//.test(url.pathname)) return shield(notFound());
  if (
    host.kind === "agency" &&
    /^\/admin\/?$/.test(url.pathname) &&
    !["GET", "HEAD"].includes(request.method)
  ) {
    const response = shield(
      new Response(null, { status: 405, headers: { allow: "GET, HEAD" } }),
    );
    response.headers.set("referrer-policy", "no-referrer");
    return response;
  }

  if (url.pathname === "/api/applications") {
    if (!["GET", "POST"].includes(request.method))
      return shield(
        new Response(null, { status: 405, headers: { allow: "GET, POST" } }),
      );
    return renderShielded(request, render);
  }
  if (url.pathname === "/api/application-withdrawal") {
    const response =
      request.method === "POST"
        ? await renderShielded(request, render)
        : shield(
            new Response(null, { status: 405, headers: { allow: "POST" } }),
          );
    response.headers.set("referrer-policy", "no-referrer");
    return response;
  }
  if (!["GET", "HEAD"].includes(request.method))
    return shield(
      new Response(null, { status: 405, headers: { allow: "GET, HEAD" } }),
    );

  let machine: Response | undefined;
  switch (url.pathname) {
    case "/robots.txt":
      machine = new Response(
        host.kind === "country"
          ? countryAgencyRobots(host.market, indexableMarkets)
          : isPublicAgencyHost(host)
            ? agencyPublicRobots()
            : "User-agent: *\nDisallow: /\n",
        {
          headers: { "content-type": "text/plain; charset=utf-8" },
        },
      );
      break;
    case "/sitemap.xml": {
      let blogPosts: Awaited<ReturnType<typeof readPublishedBlogSummaries>> =
        [];
      if (
        (host.kind === "country" &&
          isIndexableAgencyMarket(host.market, indexableMarkets)) ||
        isPublicAgencyHost(host)
      ) {
        try {
          blogPosts = await readPublishedBlogSummaries(
            host.kind === "country" ? host.market.id : "global",
          );
        } catch {
          /* Existing source URLs remain discoverable during a CMS outage. */
        }
      }
      machine = new Response(
        host.kind === "country"
          ? countryAgencySitemap(host.market, indexableMarkets, blogPosts)
          : isPublicAgencyHost(host)
            ? agencyPublicSitemap(blogPosts)
            : '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>',
        {
          headers: { "content-type": "application/xml; charset=utf-8" },
        },
      );
      break;
    }
    case "/llms.txt":
      machine = new Response(
        host.kind === "country"
          ? `# ${getAgencyLocale(host.market.id).hero.eyebrow}\n\n${getAgencyLocale(host.market.id).description}\n\n- [${getAgencyLocale(host.market.id).nav.homeLabel}](https://${host.canonicalHostname}/)\n`
          : isPublicAgencyHost(host)
            ? "# Onlytop Agency\n\nCreator strategy, content planning, community and operations support.\n"
            : "# Onlytop Agency\n\nCreator strategy, content planning, community and operations support. This workers.dev preview is not intended for indexing.\n",
        {
          headers: { "content-type": "text/plain; charset=utf-8" },
        },
      );
      break;
    case "/site.webmanifest":
      machine = Response.json({
        name:
          host.kind === "country"
            ? `Onlytop Agency · ${getAgencyLocale(host.market.id).countryName}`
            : "Onlytop Agency",
        short_name: "Onlytop",
        start_url: "/",
        display: "browser",
        icons: [
          { src: "/agency/mark.svg", sizes: "any", type: "image/svg+xml" },
          { src: "/agency/mark-192.png", sizes: "192x192", type: "image/png" },
          { src: "/agency/mark-512.png", sizes: "512x512", type: "image/png" },
        ],
      });
      break;
    case "/favicon.ico":
      machine = new Response(null, {
        status: 302,
        headers: { location: "/agency/mark-192.png" },
      });
      break;
    case "/icon.svg":
      machine = new Response(null, {
        status: 302,
        headers: { location: "/agency/mark.svg" },
      });
  }
  if (machine) {
    const response = shield(machine);
    if (
      ((host.kind === "country" &&
        isIndexableAgencyMarket(host.market, indexableMarkets)) ||
        isPublicAgencyHost(host)) &&
      ["/robots.txt", "/sitemap.xml"].includes(url.pathname) &&
      response.status === 200
    )
      response.headers.delete("x-robots-tag");
    return response;
  }
  if (host.kind === "country") {
    const isAsset = /^\/(?:assets|fonts|agency)\//.test(url.pathname);
    if (
      url.pathname !== "/" &&
      !isAsset &&
      !resolveEditorialPath(host.market.id, url.pathname) &&
      !resolveBlogPath(host.market.id, url.pathname)
    ) {
      const target = countryAgencyRedirect(url, host.market);
      return shield(
        target
          ? new Response(null, {
              status: 302,
              headers: { location: target.href },
            })
          : notFound(),
      );
    }
  }
  // The agency uses its own JSON endpoint and no inherited server functions.
  if (
    (!isAgencyPath(url.pathname) &&
      !(
        host.kind === "country" &&
        (resolveEditorialPath(host.market.id, url.pathname) ||
          resolveBlogPath(host.market.id, url.pathname))
      )) ||
    url.pathname.startsWith("/_") ||
    url.pathname === "/design-language"
  )
    return shield(notFound());

  const isAsset = /^\/(?:assets|fonts|agency)\//.test(url.pathname);
  if (!isAsset) {
    const clean = url.pathname.toLowerCase().replace(/\/+$/, "") || "/";
    if (clean !== url.pathname) {
      url.pathname = clean;
      return shield(
        new Response(null, { status: 301, headers: { location: url.href } }),
      );
    }
  }
  const response = await renderShielded(
    request,
    render,
    (host.kind === "country" &&
      isCountryAgencyPage(host, url.pathname) &&
      isIndexableAgencyMarket(host.market, indexableMarkets)) ||
      isPublicAgencyPage(host, url.pathname),
  );
  const blogMarket =
    host.kind === "country"
      ? host.market.id
      : (url.pathname.match(/^\/markets\/([^/]+)\//)?.[1] ?? "global");
  if (response.status >= 500 && resolveBlogPath(blogMarket, url.pathname)) {
    return shield(
      new Response("Articles are temporarily unavailable. Please try again.", {
        status: 503,
        headers: {
          "content-type": "text/plain; charset=utf-8",
          "retry-after": "60",
        },
      }),
    );
  }
  if (/^\/(?:agency-admin|admin)(?:\/|$)/.test(url.pathname))
    response.headers.set("referrer-policy", "no-referrer");
  return response;
}
