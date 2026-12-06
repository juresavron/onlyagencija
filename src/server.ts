import "./lib/error-capture";

import startServerEntry from "@tanstack/react-start/server-entry";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorResponse } from "./lib/error-page";
import { INDEXNOW_KEY } from "./lib/indexnow";
import { serveCardImage } from "./lib/card-image.server";
import { CARD_IMAGE_PREFIX } from "./lib/card-image";
import { loadMessages } from "./i18n";
import { loadContent } from "./tenants/content";
import { htmlCacheKey } from "./lib/html-cache-key";
import { isAgencyPath } from "./agency/identity";
import {
  APPLICATION_RETENTION_CRON,
  runApplicationRetention,
} from "./agency/application-privacy.server";
import type { ApplicationStorageBindings } from "./agency/applications.server";
import { pruneAgencyAnalytics } from "./agency/analytics/collector.server";
import {
  isAgencyDeployment,
  serveAgencyRequest,
} from "./agency/production.server";
import {
  TENANTS,
  localizedPath,
  internalPath,
  resolveTenant,
  type SiteConfig,
} from "./tenants";

/**
 * Paths owned by the framework or the platform, which must pass through the
 * worker's canonicalization untouched. Case and slug rewriting here does not
 * make a prettier URL — it makes a 404 or a 500, because these are addresses
 * the client computed and expects back verbatim.
 */
export function isFrameworkPath(pathname: string): boolean {
  return (
    pathname.startsWith("/_") ||
    pathname.startsWith("/api/") ||
    pathname.startsWith("/assets/") ||
    pathname.startsWith("/fonts/") ||
    pathname.startsWith("/icons/")
  );
}

/** Missing file and CMS probes have no app route; avoid loading SSR for them. */
export function isNonPageProbe(pathname: string): boolean {
  if (
    isFrameworkPath(pathname) ||
    pathname.startsWith(CARD_IMAGE_PREFIX) ||
    isMachinePath(pathname) ||
    pathname === "/site.webmanifest" ||
    pathname === "/icon.svg" ||
    pathname === "/favicon.ico" ||
    pathname === `/${INDEXNOW_KEY}.txt`
  )
    return false;

  return (
    /^\/[^/]+\.[^/]+$/.test(pathname) ||
    /^\/(?:\.git|\.env(?:\.[^/]+)?|\.aws|\.vscode|wp-admin|wp-content|wp-includes)(?:\/|$)/i.test(
      pathname,
    )
  );
}

function brandedErrorResponse(): Response {
  return renderErrorResponse();
}

function isCatastrophicSsrErrorBody(
  body: string,
  responseStatus: number,
): boolean {
  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return false;
  }

  if (!payload || Array.isArray(payload) || typeof payload !== "object") {
    return false;
  }

  const fields = payload as Record<string, unknown>;
  const expectedKeys = new Set(["message", "status", "unhandled"]);
  if (!Object.keys(fields).every((key) => expectedKeys.has(key))) {
    return false;
  }

  return (
    fields.unhandled === true &&
    fields.message === "HTTPError" &&
    (fields.status === undefined || fields.status === responseStatus)
  );
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isCatastrophicSsrErrorBody(body, response.status)) {
    return response;
  }

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return brandedErrorResponse();
}

export default {
  async scheduled(
    controller: { cron: string; scheduledTime: number },
    env: unknown,
  ) {
    if (
      !isAgencyDeployment(env) ||
      controller.cron !== APPLICATION_RETENTION_CRON
    )
      return;
    const cleanup = await Promise.allSettled([
      runApplicationRetention(env as ApplicationStorageBindings, {
        now: new Date(controller.scheduledTime),
      }),
      pruneAgencyAnalytics(),
    ]);
    const failed = cleanup.find((result) => result.status === "rejected");
    if (failed?.status === "rejected") throw failed.reason;
  },
  async fetch(request: Request, env: unknown, ctx: unknown) {
    if (isAgencyDeployment(env))
      return serveAgencyRequest(request, (agencyRequest) =>
        startServerEntry.fetch(agencyRequest),
      );
    try {
      const url = new URL(request.url);
      // Unknown host = hard 404 at the edge, before the router ever runs.
      // A misconfigured domain must never render (or cache) any tenant's
      // content — this is the strongest cross-tenant leakage guarantee.
      const tenant = resolveTenant(url.hostname);
      if (!tenant) {
        return new Response("Not found", {
          status: 404,
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      }
      // Host + trailing-slash normalization: one canonical URL form per page.
      //
      // NOTE: http → https is deliberately NOT done here. A worker-level
      // scheme redirect is an outage risk — any environment where the worker
      // observes "http:" for a request the client made over HTTPS turns into
      // an infinite redirect loop, and we cannot verify that observation
      // across every Cloudflare SSL mode. The zone's "Always Use HTTPS"
      // setting does the same job at the edge, before the worker runs (see
      // DEPLOY.md section D).
      const isProdHost = isTenantProductionHost(url.hostname, tenant);
      // Resolve host, case, trailing slash and localized slug in one hop.
      // Keep framework path casing intact: /_serverFn is case-sensitive.
      const canonicalUrl = new URL(url);
      if (url.hostname.toLowerCase() === `www.${tenant.domain}`) {
        canonicalUrl.hostname = tenant.domain;
        canonicalUrl.protocol = "https:";
      }
      const cleanPath = url.pathname.replace(/\/+$/, "") || "/";
      if (isFrameworkPath(url.pathname)) {
        canonicalUrl.pathname = cleanPath;
      } else {
        const normalizedPath = cleanPath.toLowerCase();
        canonicalUrl.pathname =
          !isProdHost && isAgencyPath(normalizedPath)
            ? normalizedPath
            : localizedPath(tenant, internalPath(tenant, normalizedPath));
      }
      if (canonicalUrl.href !== url.href) {
        return new Response(null, {
          status: 301,
          headers: { location: canonicalUrl.href },
        });
      }
      // IndexNow key file — the protocol verifies a submission by fetching
      // this exact path back from the submitting host (src/lib/indexnow.ts).
      if (url.pathname === `/${INDEXNOW_KEY}.txt`) {
        return new Response(INDEXNOW_KEY, {
          status: 200,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=86400",
          },
        });
      }
      // Pre-live gate: a tenant with live=false serves 503 + noindex on its
      // REAL domain until its launch gates pass, so a freshly attached domain
      // can never be crawled early. Dev/preview hosts (workers.dev etc.)
      // bypass the gate, and the owner can browse the real domain via the
      // secret ?preview link (sets a cookie for the rest of the session).
      const previewToken = (env as { PREVIEW_TOKEN?: string } | undefined)
        ?.PREVIEW_TOKEN;
      const gated = applyPreLiveGate(request, url, tenant, previewToken);
      if (gated) return gated;

      if (url.pathname.startsWith(CARD_IMAGE_PREFIX)) {
        return applySecurityHeaders(
          await serveCardImage(request, getEdgeCache(), ctx),
          isProdHost,
        );
      }

      if (isNonPageProbe(url.pathname)) {
        return applySecurityHeaders(
          new Response(request.method === "HEAD" ? null : "Not found", {
            status: 404,
            headers: {
              "content-type": "text/plain; charset=utf-8",
              "cache-control": "no-store",
            },
          }),
          isProdHost,
        );
      }

      // Real edge cache: a Worker on a custom domain runs IN FRONT of
      // Cloudflare's cache, so s-maxage alone never populates anything — the
      // Worker must use the Cache API itself. Keyed on the full request URL
      // (scheme + host + path), so per-host tenant isolation is preserved.
      // Anonymous requests only: any cookie (preview, future auth) bypasses.
      const edgeCache = getEdgeCache();
      const edgeKey = htmlCacheKey(request, isMachinePath(url.pathname));
      const cacheable =
        request.method === "GET" &&
        !request.headers.has("cookie") &&
        !request.headers.has("authorization") &&
        isProdHost &&
        url.search === "" &&
        cacheTtlFor(url.pathname) !== null;
      if (edgeCache && cacheable) {
        // A cache lookup is an OPTIMIZATION: it must never be able to fail
        // the request. This whole block used to be unguarded, and one
        // throw inside it 500'd every page on every production domain.
        try {
          const hit = await edgeCache.match(edgeKey);
          if (hit) return hit;
        } catch (err) {
          console.error("edge cache: lookup failed", err);
        }
      }

      // Warm the tenant's message catalog + content pack before rendering.
      // Both load on demand (one chunk per language / per tenant) so they stay
      // out of the client bundle, but getMessages()/getContent() are
      // synchronous — every route head() and component downstream depends on
      // these caches being populated. Content-pack failures must not 500 the
      // page; i18n already falls back to `en` internally.
      await Promise.all([
        loadMessages(tenant.locale.lang),
        loadContent(tenant.key).catch((err) => {
          console.error("content: preload failed", err);
        }),
      ]);

      // Initialize the framework with the Worker, rather than importing and
      // evaluating its server bundle inside the first request's CPU budget.
      const response = await startServerEntry.fetch(request);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      const cached = applyPublicCacheHeaders(request, normalized);
      // The admin panel must never be indexable on ANY host — it bypasses the
      // pre-live gate on real domains, so it needs its own unconditional
      // shield (robots.txt disallow is advisory only).
      if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
        const shielded = new Response(cached.body, cached);
        shielded.headers.set("x-robots-tag", "noindex, nofollow");
        return applySecurityHeaders(shielded, isProdHost);
      }
      // Dev/preview hosts (workers.dev, netlify.app, …) serve the DEV_TENANT
      // as a fully browsable mirror — they must never be indexable, or Google
      // indexes the mirror while the real domain is still gated and the
      // launch starts out fighting its own duplicate.
      if (!isProdHost) {
        const shielded = new Response(cached.body, cached);
        shielded.headers.set("x-robots-tag", "noindex, nofollow");
        return applySecurityHeaders(shielded, false);
      }
      const final = applySecurityHeaders(cached, true);
      if (
        edgeCache &&
        cacheable &&
        final.status === 200 &&
        !final.headers.has("set-cookie") &&
        ((final.headers.get("content-type") ?? "").includes("text/html") ||
          isMachinePath(url.pathname))
      ) {
        try {
          const store = edgeCache.put(edgeKey, final.clone()).catch(() => {
            // Cache writes are best-effort; a rejected put must not surface.
          });
          // waitUntil MUST be invoked as a method of the execution context.
          // Destructuring it (`const w = ctx.waitUntil; w(...)`) loses the
          // `this` binding and workerd throws "Illegal invocation" — which
          // took every production domain down, because this branch only
          // runs when isProdHost is true and so never fired in dev testing.
          const execCtx = ctx as
            | { waitUntil?: (p: Promise<unknown>) => void }
            | undefined;
          if (typeof execCtx?.waitUntil === "function") {
            execCtx.waitUntil(store);
          }
        } catch (err) {
          console.error("edge cache: store failed", err);
        }
      }
      return final;
    } catch (error) {
      console.error(error);
      return brandedErrorResponse();
    }
  },
};

// ---------------------------------------------------------------------------
// Pre-live gate
// ---------------------------------------------------------------------------
// QA bypass token comes from the PREVIEW_TOKEN worker secret (never from
// code). No secret configured = no bypass (fail closed). Usage: open
// https://<domain>/?preview=<token> once — a cookie is set and the full site
// becomes browsable on that device.
const PREVIEW_COOKIE = "fn_preview";

/** Exported for src/server.prelive.test.ts — not part of the worker's API. */
export function isTenantProductionHost(
  hostname: string,
  t: SiteConfig,
): boolean {
  const bare = hostname.toLowerCase();
  return bare === t.domain || bare === `www.${t.domain}`;
}

function hasPreviewCookie(request: Request, token: string): boolean {
  const cookies = request.headers.get("cookie") ?? "";
  return cookies
    .split(";")
    .some((c) => c.trim() === `${PREVIEW_COOKIE}=${token}`);
}

/** Exported for src/server.prelive.test.ts — not part of the worker's API. */
export function applyPreLiveGate(
  request: Request,
  url: URL,
  tenant: SiteConfig,
  previewToken: string | undefined,
): Response | null {
  if (tenant.live) return null;
  if (!isTenantProductionHost(url.hostname, tenant)) return null;

  // The admin panel stays reachable on pre-live domains: it is auth-gated in
  // the app and force-noindexed at the edge (see fetch), and the owner
  // manages each country from its own /admin. Everything else stays behind
  // the coming-soon gate.
  if (url.pathname === "/admin" || url.pathname.startsWith("/admin/"))
    return null;

  // ?preview=<token> → set the bypass cookie and redirect to the clean URL.
  if (previewToken && url.searchParams.get("preview") === previewToken) {
    const clean = new URL(url);
    clean.searchParams.delete("preview");
    return new Response(null, {
      status: 302,
      headers: {
        location: clean.toString(),
        "set-cookie": `${PREVIEW_COOKIE}=${previewToken}; Path=/; Max-Age=2592000; Secure; HttpOnly; SameSite=Lax`,
        "x-robots-tag": "noindex, nofollow",
        "cache-control": "no-store",
      },
    });
  }

  if (previewToken && hasPreviewCookie(request, previewToken)) return null;

  return new Response(
    `<!doctype html><html lang="${tenant.locale.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>${tenant.name}</title><style>body{margin:0;display:grid;place-items:center;min-height:100vh;background:#0c0d10;color:#e8e9ec;font:16px/1.6 system-ui,sans-serif}main{text-align:center;padding:2rem}h1{font-size:1.5rem;letter-spacing:-0.02em}p{color:#9a9ca3;font-size:0.9rem}</style></head><body><main><h1>${tenant.name}</h1><p>Coming soon.</p></main></body></html>`,
    {
      status: 503,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
        "retry-after": "86400",
        "cache-control": "no-store",
      },
    },
  );
}

// Edge-cache anonymous HTML for public pages so repeat visits hit the zone
// cache instead of re-rendering. Skips admin, API, query-carrying URLs,
// cookie-carrying requests, and any response with a Set-Cookie.
//
// Matchers are built at module init from EVERY tenant's localized public
// paths (source-suffixed creator variants deliberately excluded). The union
// spans all tenants: a path from tenant A requested on tenant B's host
// either 404s (never cached — the 200 check) or is the same page under an
// identical slug, so the union is safe.
function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Two cache tiers: listing/detail pages change with the roster (short TTL);
// marketing/legal pages are static per deploy (long TTL). Both matchers are
// built from every tenant's localized paths.
const LISTING_TTL = "public, s-maxage=60, stale-while-revalidate=600";
const STATIC_TTL = "public, s-maxage=3600, stale-while-revalidate=86400";

const LISTING_HTML_PATHS: RegExp[] = (() => {
  const exactPaths = new Set<string>();
  const detailPrefixes = new Set<string>();
  for (const t of Object.values(TENANTS)) {
    exactPaths.add(localizedPath(t, "/creators"));
    exactPaths.add(localizedPath(t, "/cities"));
    exactPaths.add(localizedPath(t, "/free"));
    exactPaths.add(localizedPath(t, "/new"));
    // /best was missing here, so it shipped with NO Cache-Control at all while
    // being footer-linked site-wide, submitted at priority 0.9/daily, and
    // re-running its ranking query on every single request.
    exactPaths.add(localizedPath(t, "/best"));
    detailPrefixes.add(localizedPath(t, "/city"));
    detailPrefixes.add(localizedPath(t, "/creator"));
    detailPrefixes.add(localizedPath(t, "/category"));
  }
  return [
    /^\/$/,
    ...[...exactPaths].map((p) => new RegExp(`^${escapeRegExp(p)}/?$`)),
    ...[...detailPrefixes].map(
      (p) => new RegExp(`^${escapeRegExp(p)}/[^/]+/?$`),
    ),
  ];
})();

const STATIC_HTML_PATHS: RegExp[] = (() => {
  const exactPaths = new Set<string>();
  for (const t of Object.values(TENANTS)) {
    exactPaths.add(localizedPath(t, "/faq"));
    exactPaths.add(localizedPath(t, "/contact"));
    exactPaths.add(localizedPath(t, "/add-profile"));
    exactPaths.add(localizedPath(t, "/terms"));
    exactPaths.add(localizedPath(t, "/privacy"));
    exactPaths.add(localizedPath(t, "/dmca"));
  }
  return [...exactPaths].map((p) => new RegExp(`^${escapeRegExp(p)}/?$`));
})();

// Machine-readable routes. These are hit hardest by exactly the crawlers we
// want (search + AI), and sitemap.xml runs a full creators query per request,
// so leaving them uncached made every crawl a database round trip. They are
// not text/html, so the HTML cache path skips them — they get their own
// content-type-agnostic branch below.
const MACHINE_PATHS: RegExp[] = [
  /^\/sitemap\.xml$/,
  /^\/robots\.txt$/,
  /^\/llms\.txt$/,
];
const MACHINE_TTL = "public, s-maxage=300, stale-while-revalidate=3600";

/** Cache-Control value for a public path, or null when the path is uncached. */
function cacheTtlFor(pathname: string): string | null {
  if (LISTING_HTML_PATHS.some((re) => re.test(pathname))) return LISTING_TTL;
  if (STATIC_HTML_PATHS.some((re) => re.test(pathname))) return STATIC_TTL;
  if (MACHINE_PATHS.some((re) => re.test(pathname))) return MACHINE_TTL;
  return null;
}

/** True for the machine-readable routes, which cache without being HTML. */
function isMachinePath(pathname: string): boolean {
  return MACHINE_PATHS.some((re) => re.test(pathname));
}

/**
 * The Workers Cache API handle, absent outside the Workers runtime (vite
 * dev, tests). `caches.default` is the zone cache; entries are keyed on the
 * full request URL, so host isolation is inherent.
 */
function getEdgeCache(): Cache | null {
  if (typeof caches === "undefined") return null;
  return (caches as unknown as { default?: Cache }).default ?? null;
}

/**
 * Baseline security headers on every response. HSTS only on real tenant
 * domains (dev mirrors live under third-party HSTS policies already).
 */
function applySecurityHeaders(response: Response, prodHost: boolean): Response {
  const out = new Response(response.body, response);
  out.headers.set("x-content-type-options", "nosniff");
  out.headers.set("referrer-policy", "strict-origin-when-cross-origin");
  const ct = out.headers.get("content-type") ?? "";
  if (ct.includes("text/html"))
    out.headers.set("content-security-policy", "frame-ancestors 'self'");
  if (prodHost)
    out.headers.set(
      "strict-transport-security",
      "max-age=31536000; includeSubDomains",
    );
  return out;
}

// This function only SETS Cache-Control headers; storage happens in fetch()
// via caches.default (a Worker on a custom domain runs in front of the CDN
// cache, so headers alone cache nothing — the match/put pair in fetch is the
// actual cache). Keying is the full request URL, per-host by construction.
function applyPublicCacheHeaders(
  request: Request,
  response: Response,
): Response {
  if (response.status !== 200) return response;
  if (request.headers.has("cookie") || request.headers.has("authorization")) {
    const headers = new Headers(response.headers);
    headers.set("cache-control", "private, no-store");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  const pathname = new URL(request.url).pathname;
  const ct = response.headers.get("content-type") ?? "";
  // Machine-readable routes set their own Cache-Control and are not HTML;
  // they still take part in the Cache API path above.
  if (!ct.includes("text/html") && !isMachinePath(pathname)) return response;
  if (response.headers.has("set-cookie")) return response;
  if (response.headers.has("cache-control")) return response;
  const ttl = cacheTtlFor(pathname);
  if (!ttl) return response;
  const headers = new Headers(response.headers);
  headers.set("cache-control", ttl);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
