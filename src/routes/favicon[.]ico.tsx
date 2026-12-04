// Per-tenant /favicon.ico.
//
// Google's favicon crawler requests this exact path directly, independently of
// whatever <link rel="icon"> the HTML declares — and until now it 404'd on
// every domain in the network. A 404 does not make Google drop what it already
// has, so it kept serving the favicon cached from the era when every tenant
// shipped one shared "HF" PNG, which is why ItaliaFans showed HrvatskaFans'
// mark in the SERP.
//
// It redirects rather than embedding bytes: /icons/{key}-192.png is already
// generated per tenant (scripts/generate-brand-assets.mjs), already 192x192
// (comfortably over Google's 48x48 floor), and already served as a cached
// static asset. Both browsers and Googlebot follow favicon redirects, so the
// alternative — inlining a second copy of every mark into the worker bundle —
// would buy nothing and drift from the PNGs the rest of the head points at.
import { createFileRoute } from "@tanstack/react-router";
import { resolveTenant } from "@/tenants";

export const Route = createFileRoute("/favicon.ico")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const tenant = resolveTenant(url.hostname ?? request.headers.get("host"));
        // Unknown production hosts 404 rather than falling back to a default —
        // serving one tenant's mark on another's domain is the exact bug this
        // route exists to end.
        if (!tenant) return new Response("Not Found", { status: 404 });

        return new Response(null, {
          status: 301,
          headers: {
            location: `/icons/${tenant.key}-192.png`,
            // Deliberately shorter than the static asset's own TTL: this is
            // the mapping host -> mark, and it should re-resolve reasonably
            // soon after a rebrand rather than being pinned for a year.
            "Cache-Control": "public, max-age=86400",
          },
        });
      },
    },
  },
});
