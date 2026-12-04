import { createFileRoute } from "@tanstack/react-router";
import { buildSitemapXml } from "@/lib/sitemap.server";
import { resolveTenant } from "@/tenants";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const tenant = resolveTenant(
          new URL(request.url).hostname ?? request.headers.get("host"),
        );
        if (!tenant) return new Response("Not Found", { status: 404 });

        const { xml, lastModified, ok } = await buildSitemapXml(tenant, {
          trackLastModified: true,
        });

        // A sitemap that lost its creators, cities and categories is worse
        // than no sitemap: served as 200 it tells crawlers the short list is
        // authoritative, and the 300s cache below (plus the Worker Cache API
        // in server.ts) pins that answer well past the outage. 503 + no-store
        // makes it a retryable blip instead.
        if (!ok) {
          return new Response("Sitemap temporarily unavailable", {
            status: 503,
            headers: {
              "Content-Type": "text/plain; charset=utf-8",
              "Cache-Control": "no-store",
              "Retry-After": "300",
            },
          });
        }

        return new Response(xml, {
          status: 200,
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            // Per-tenant body; the CDN keys on the full URL (host + path),
            // so s-maxage never bleeds one tenant's sitemap onto another.
            "Cache-Control": "public, max-age=300, s-maxage=300",
            ...(lastModified
              ? { "Last-Modified": lastModified.toUTCString() }
              : {}),
          },
        });
      },
    },
  },
});
