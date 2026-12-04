import { isAgencyPath } from "./identity";

/** Only this dedicated Worker opts in; the reference network stays unchanged. */
export function isAgencyDeployment(env: unknown): boolean {
  return (
    (env as { ONLYAGENCIJA_DEPLOYMENT?: string } | undefined)
      ?.ONLYAGENCIJA_DEPLOYMENT === "agency"
  );
}

export function isAgencyProductionHost(hostname: string): boolean {
  return (
    /^onlytop-agency\.[a-z0-9-]+\.workers\.dev$/i.test(hostname) ||
    hostname === "localhost" ||
    hostname === "127.0.0.1"
  );
}

function shield(response: Response): Response {
  const out = new Response(response.body, response);
  out.headers.set("x-robots-tag", "noindex, nofollow");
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

/** Keep the template's APIs, admin, crawlers and tenant canonicalization out
 * of the agency deployment. Custom domains are deliberately not attached yet. */
export async function serveAgencyRequest(
  request: Request,
  render: (request: Request) => Response | Promise<Response>,
): Promise<Response> {
  const url = new URL(request.url);
  if (!isAgencyProductionHost(url.hostname)) return shield(notFound());

  if (url.pathname === "/api/applications") {
    if (!["GET", "POST"].includes(request.method))
      return shield(
        new Response(null, { status: 405, headers: { allow: "GET, POST" } }),
      );
    return shield(await render(request));
  }
  if (!["GET", "HEAD"].includes(request.method))
    return shield(
      new Response(null, { status: 405, headers: { allow: "GET, HEAD" } }),
    );

  let machine: Response | undefined;
  switch (url.pathname) {
    case "/robots.txt":
      machine = new Response("User-agent: *\nDisallow: /\n", {
        headers: { "content-type": "text/plain; charset=utf-8" },
      });
      break;
    case "/sitemap.xml":
      machine = new Response(
        '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"/>',
        {
          headers: { "content-type": "application/xml; charset=utf-8" },
        },
      );
      break;
    case "/llms.txt":
      machine = new Response(
        "# Onlytop Agency\n\nCreator strategy, content planning, community and operations support. This initial workers.dev release is not intended for indexing.\n",
        {
          headers: { "content-type": "text/plain; charset=utf-8" },
        },
      );
      break;
    case "/site.webmanifest":
      machine = Response.json({
        name: "Onlytop Agency",
        short_name: "Onlytop",
        start_url: "/",
        display: "browser",
        icons: [
          { src: "/agency/mark.svg", sizes: "any", type: "image/svg+xml" },
        ],
      });
      break;
    case "/favicon.ico":
    case "/icon.svg":
      machine = new Response(null, {
        status: 302,
        headers: { location: "/agency/mark.svg" },
      });
  }
  if (machine) return shield(machine);
  // The agency uses its own JSON endpoint and no inherited server functions.
  if (
    !isAgencyPath(url.pathname) ||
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
  try {
    return shield(await render(request));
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
