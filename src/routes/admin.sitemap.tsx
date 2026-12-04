import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  CheckCircle2,
  ExternalLink,
  Loader2,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import {
  pingSearchEngines,
  type SitemapCheckResult,
} from "@/lib/sitemap.functions";
import { PageHeader } from "@/components/admin/PageHeader";
import { TENANTS } from "@/tenants";

export const Route = createFileRoute("/admin/sitemap")({
  component: AdminSitemap,
});

// Operator tool spanning every tenant site — copy is intentionally English,
// not per-tenant localized.
function AdminSitemap() {
  const [checking, setChecking] = useState(false);
  const [results, setResults] = useState<SitemapCheckResult[] | null>(null);

  async function handleValidate() {
    setChecking(true);
    try {
      const res = await pingSearchEngines();
      setResults(res.results);
      toast[res.ok ? "success" : "error"](
        res.ok ? "All sitemaps are healthy" : "Some sitemaps need attention",
      );
    } catch {
      toast.error("Couldn't check sitemaps");
    } finally {
      setChecking(false);
    }
  }

  const byId = new Map((results ?? []).map((r) => [r.siteId, r]));

  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Sitemaps"
        description="A sitemap tells search engines which pages a site has. Every site has its own, and it updates automatically."
        actions={
          <button
            onClick={handleValidate}
            disabled={checking}
            className="btn btn-primary btn-sm"
          >
            {checking ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4" />
            )}
            Check sitemaps
          </button>
        }
      />

      <div className="card-base p-5 shadow-[var(--shadow-1)] md:p-6">
        <div className="microlabel mb-3">Sites</div>
        <ul className="divide-y divide-border">
          {Object.values(TENANTS).map((t) => {
            const r = byId.get(t.key);
            const sitemapUrl = `${t.siteUrl}/sitemap.xml`;
            return (
              <li
                key={t.key}
                className="flex flex-col gap-1.5 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    {t.name}
                    {!t.live && <span className="tag">Not live</span>}
                  </div>
                  <code className="caption block truncate text-xs">
                    {sitemapUrl}
                  </code>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {r &&
                    (r.skipped ? (
                      <span className="caption text-xs">Not checked</span>
                    ) : r.ok ? (
                      <span className="stat inline-flex items-center gap-1 text-xs font-medium text-[var(--success)]">
                        <CheckCircle2 className="h-4 w-4" /> {r.urlCount} pages
                      </span>
                    ) : (
                      <span
                        title={r.error ?? `HTTP ${r.status}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-destructive"
                      >
                        <XCircle className="h-4 w-4" />{" "}
                        {r.error ?? `HTTP ${r.status} — needs attention`}
                      </span>
                    ))}
                  <a
                    href={sitemapUrl}
                    target="_blank"
                    rel="noopener"
                    className="btn btn-secondary btn-sm"
                  >
                    <ExternalLink className="h-4 w-4" /> Open
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="card-base p-5 shadow-[var(--shadow-1)] md:p-6">
        <div className="microlabel mb-3">How this works</div>
        <div className="caption space-y-3 text-foreground/80">
          <p>
            Each site's sitemap lists its pages — the home page, city pages, and
            every visible creator profile — so search engines like Google can
            find and list them.
          </p>
          <p>
            You don't need to update anything by hand. Sitemaps refresh
            automatically whenever you add, edit, or remove a creator.
          </p>
          <p>
            Use "Check sitemaps" to confirm each live site's sitemap is
            reachable and up to date. To help search engines find them, add each
            sitemap link once in Google Search Console and Bing Webmaster Tools.
          </p>
        </div>
      </div>
    </main>
  );
}
