// Per-tenant robots.txt, generated from the resolved SiteConfig. The static
// public/robots.txt was deleted: robots directives (localized creator-path
// disallows, sitemap URL) differ per tenant, so they must be computed from
// the request Host. Unknown production hosts 404 — never serve one tenant's
// robots policy on another tenant's (mis)configured domain.
import { createFileRoute } from "@tanstack/react-router";
import { resolveTenant } from "@/tenants";

export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const tenant = resolveTenant(
          new URL(request.url).hostname ?? request.headers.get("host"),
        );
        if (!tenant) return new Response("Not Found", { status: 404 });

        // Source-tracking creator variants (/creator/$slug/$src) are NOT
        // disallowed here on purpose: they carry noindex,follow + a canonical
        // to the clean profile, but a robots-blocked URL is never fetched, so
        // Google would never see that canonical and could never consolidate
        // link equity from shared social URLs onto the clean page. Let them
        // be crawled; the per-page meta handles them correctly.
        // /admin is deliberately NOT disallowed: a robots-blocked URL is
        // never fetched, so the unconditional x-robots-tag noindex header on
        // /admin (server.ts) would be invisible and admin URLs could linger
        // as URL-only index entries. Letting crawlers fetch /admin GUARANTEES
        // they see the noindex — same reasoning as the -$src variants above.
        // This is a public directory that WANTS AI + search visibility. AI
        // crawlers are listed EXPLICITLY (grouped so they share one rule set)
        // — not to restrict them, but so the "welcome" intent survives future
        // edits and nobody blocks them by accident. A named user-agent block
        // fully overrides `*`, so the /api disallow is repeated there; an
        // LLM index is published at /llms.txt.
        const body = `User-agent: *
Allow: /
Disallow: /api/

User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-Web
User-agent: anthropic-ai
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
User-agent: Amazonbot
User-agent: Bytespider
User-agent: Meta-ExternalAgent
User-agent: cohere-ai
Allow: /
Disallow: /api/

Sitemap: ${tenant.siteUrl}/sitemap.xml

# LLM index (llmstxt.org): ${tenant.siteUrl}/llms.txt
`;

        return new Response(body, {
          status: 200,
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            // CDN keys on the full URL (host + path), so per-host caching of
            // this per-tenant body is safe.
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      },
    },
  },
});
