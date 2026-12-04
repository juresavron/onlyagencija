// Per-tenant llms.txt (llmstxt.org): a concise, LLM-friendly Markdown index of
// the site, generated from the resolved SiteConfig. Points AI assistants at
// the main sections + the sitemap so they can navigate the directory without
// scraping chrome. Per-tenant (host-scoped, localized slugs); unknown hosts
// 404.
//
// LOCALIZED, deliberately: this used to be one hardcoded English template on
// all 20 tenants, which spliced the local-language country token into English
// prose ("a directory of verified adult creators in Ελλάδα"). It is the one
// file written specifically for AI assistants, so its text must be in the
// language of the questions it is meant to help answer. All strings come from
// the tenant's message catalog, which src/server.ts preloads before any
// handler runs, so getMessages() is synchronous here.
//
// Still DB-free — a static index that can never fail to render. City links
// come from the curated registry (src/tenants/cities.ts), not the roster, so
// this route keeps working even when Supabase does not.
import { createFileRoute } from "@tanstack/react-router";
import { localizedPath, resolveTenant } from "@/tenants";
import { citiesForTenant } from "@/tenants/cities";
import { getMessages, msg, tenantParams, type MessageKey } from "@/i18n";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const tenant = resolveTenant(
          new URL(request.url).hostname ?? request.headers.get("host"),
        );
        if (!tenant) return new Response("Not Found", { status: 404 });

        const m = getMessages(tenant.locale.lang);
        const tp = tenantParams(tenant);
        const t = (key: MessageKey) => msg(m, key, tp);
        const u = (path: string) =>
          `${tenant.siteUrl}${localizedPath(tenant, path)}`;

        // Per-city entries: the directory's core differentiator and the
        // shape of the most valuable question ("OnlyFans Θεσσαλονίκη"), which
        // previously had no direct URL in this index at all.
        const cityBase = `${tenant.siteUrl}${localizedPath(tenant, "/city")}`;
        const cityLines = citiesForTenant(tenant.key)
          .map((c) => `- [OnlyFans ${c.name}](${cityBase}/${c.slug})`)
          .join("\n");

        const citySection = cityLines
          ? `\n## ${t("llms.sectionCities")}\n\n${cityLines}\n`
          : "";

        const body = `# ${t("llms.title")}

> ${t("llms.summary")}

${t("llms.pricingNote")}

## ${t("llms.sectionMain")}

- [${t("dir.creators.h1")}](${u("/creators")}): ${t("llms.linkCreators")}
- [${t("dir.best.h1")}](${u("/best")}): ${t("llms.linkBest")}
- [${t("dir.free.h1")}](${u("/free")}): ${t("llms.linkFree")}
- [${t("dir.new.h1")}](${u("/new")}): ${t("llms.linkNew")}
- [${t("dir.cities.h1")}](${u("/cities")}): ${t("llms.linkCities")}
- [${t("shared.addProfile")}](${u("/add-profile")}): ${t("llms.linkAddProfile")}
- [${t("nav.faq")}](${u("/faq")}): ${t("llms.linkFaq")}
- [${t("nav.contact")}](${u("/contact")}): ${t("llms.linkContact")}
${citySection}
## ${t("llms.sectionLegal")}

- [${t("shared.footer.linkTerms")}](${u("/terms")})
- [${t("shared.footer.linkPrivacy")}](${u("/privacy")})
- [${t("shared.footer.linkDmca")}](${u("/dmca")})

## ${t("llms.sectionMachine")}

- [Sitemap](${tenant.siteUrl}/sitemap.xml): ${t("llms.linkSitemap")}
`;

        return new Response(body, {
          status: 200,
          headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            // CDN keys on host+path, so per-tenant caching of this per-host
            // body is safe. The worker also stores it in the Cache API — see
            // MACHINE_PATHS in src/server.ts.
            "Cache-Control": "public, max-age=3600, s-maxage=3600",
          },
        });
      },
    },
  },
});
