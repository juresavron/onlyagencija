// Per-tenant web app manifest, generated from the resolved SiteConfig. The
// static public/site.webmanifest was deleted: it hard-coded "HrvatskaFans" +
// the Croatian theme color, so every tenant shipped a manifest naming the
// wrong brand — the exact cross-tenant identity leak the rest of the app
// prevents by construction. Unknown production hosts 404.
import { createFileRoute } from "@tanstack/react-router";
import { resolveTenant } from "@/tenants";

export const Route = createFileRoute("/site.webmanifest")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const tenant = resolveTenant(
          new URL(request.url).hostname ?? request.headers.get("host"),
        );
        if (!tenant) return new Response("Not Found", { status: 404 });

        const manifest = {
          name: tenant.name,
          short_name: tenant.name,
          icons: [
            // Per-tenant vector mark (wordmark initials + accent), so the PWA /
            // Android install icon is the site's own, not the shared PNG.
            {
              src: "/icon.svg",
              sizes: "any",
              type: "image/svg+xml",
              purpose: "any",
            },
            // Per-tenant rasters (scripts/generate-brand-assets.mjs) — the
            // old /favicon-192.png and /favicon.png were ONE shared "HF"
            // HrvatskaFans mark served identically on all 25 domains.
            {
              src: `/icons/${tenant.key}-192.png`,
              sizes: "192x192",
              type: "image/png",
              purpose: "any",
            },
            {
              src: `/icons/${tenant.key}-512.png`,
              sizes: "512x512",
              type: "image/png",
              purpose: "any maskable",
            },
          ],
          theme_color: tenant.themeColor,
          background_color: "#ffffff",
          display: "standalone",
          start_url: "/",
        };

        return new Response(JSON.stringify(manifest), {
          status: 200,
          headers: {
            "Content-Type": "application/manifest+json; charset=utf-8",
            // CDN keys on host + path, so per-host caching is safe.
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      },
    },
  },
});
