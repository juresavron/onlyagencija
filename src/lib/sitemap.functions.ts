// Client-safe sitemap RPCs. The XML generator itself is server-only and lives
// in sitemap.server.ts — do not import server modules at the top of this
// file: it is in the client graph via the admin pages, so server-only modules
// are loaded lazily inside the handler only.
import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { TENANTS, localizedPath } from "@/tenants";
import { submitIndexNow } from "@/lib/indexnow";

/**
 * Listing surfaces every roster change reorders, as INTERNAL route paths.
 *
 * "/best" belongs here for the same reason it belongs in the sitemap: it is a
 * ranked listicle surface a roster change reorders, and it was the one such
 * page this push never named. "/free" deliberately stays out — the sitemap
 * withholds it when nothing in the roster qualifies, and announcing a page
 * that may render "0" would contradict that same thin-page discipline.
 */
const INDEXNOW_LISTING_PATHS = ["/", "/creators", "/best", "/new", "/cities"];

/**
 * The URL list pushed to IndexNow for one tenant: its listing surfaces plus
 * one clean profile URL per changed slug.
 *
 * Profile URLs are built exactly as the sitemap builds them (localized
 * "/creator" base + slug) so the two agree on the canonical form — a push
 * naming a URL the sitemap does not is a contradiction a crawler has to
 * resolve. Source-suffixed variants never appear: they carry noindex and
 * canonical back here.
 */
export function indexNowUrls(
  t: (typeof TENANTS)[string],
  changedSlugs: string[],
): string[] {
  const creatorBase = `${t.siteUrl}${localizedPath(t, "/creator")}`;
  return [
    ...INDEXNOW_LISTING_PATHS.map((p) => `${t.siteUrl}${localizedPath(t, p)}`),
    ...changedSlugs.map((slug) => `${creatorBase}/${encodeURIComponent(slug)}`),
  ];
}

/**
 * How far back a profile counts as "just changed" for an IndexNow push.
 *
 * Every pingSearchEngines call site is a creator mutation firing immediately
 * after its write, so this only has to outlast the round trip — it is a window
 * on one admin action, not a catch-up sweep. Discovery of everything else is
 * the sitemap's job.
 */
const RECENT_CHANGE_MS = 10 * 60 * 1000;

/**
 * Ceiling on profiles pushed per ping, across the whole network. A bulk
 * visibility toggle is the widest real case; the protocol's own cap is 10k
 * per host, so this stays far inside it.
 */
const INDEXNOW_MAX_PROFILES = 2000;

export type SitemapCheckResult = {
  siteId: string;
  domain: string;
  sitemapUrl: string;
  status: number;
  urlCount: number;
  ok: boolean;
  skipped: boolean;
  error: string | null;
};

/**
 * Validate a tenant's sitemap IN-PROCESS by building the exact XML the route
 * serves and asserting it is well-formed and self-consistent. This replaces
 * the old approach of `fetch`-ing the worker's own public URL, which failed
 * 100% of the time with Cloudflare 522 (a worker sub-requesting its own zone
 * is an edge loopback) — so "Check sitemaps" always reported red even though
 * the served sitemap was fine. No network hop, no loopback, deterministic.
 */
async function validateSitemap(siteId: string): Promise<SitemapCheckResult> {
  const tenant = TENANTS[siteId];
  const siteUrl = tenant?.siteUrl ?? "";
  const result: SitemapCheckResult = {
    siteId,
    domain: tenant?.domain ?? siteId,
    sitemapUrl: `${siteUrl}/sitemap.xml`,
    status: 0,
    urlCount: 0,
    ok: false,
    skipped: false,
    error: null,
  };
  if (!tenant) {
    result.error = "unknown tenant (no SiteConfig)";
    return result;
  }
  try {
    const { buildSitemapXml } = await import("@/lib/sitemap.server");
    const { xml, ok } = await buildSitemapXml(tenant, {
      trackLastModified: true,
    });
    if (!ok) {
      result.status = 503;
      result.error =
        "sitemap data unavailable; retry before reporting freshness";
      return result;
    }
    // Well-formedness: XML declaration + a urlset envelope.
    if (!xml.startsWith("<?xml") || !xml.includes("<urlset")) {
      result.error = "malformed XML (missing declaration/urlset)";
      return result;
    }
    const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
    result.status = 200;
    result.urlCount = locs.length;
    if (locs.length === 0) {
      result.error = "no <loc> entries";
      return result;
    }
    // Every URL must live on the tenant's own canonical origin — a foreign
    // origin in a tenant sitemap means cross-tenant leakage.
    const foreign = locs.find(
      (loc) => loc !== siteUrl && !loc.startsWith(`${siteUrl}/`),
    );
    if (foreign) {
      result.error = `foreign URL: ${foreign.slice(0, 120)}`;
      return result;
    }
    result.ok = true;
    return result;
  } catch (err) {
    result.error = String((err as Error)?.message ?? err).slice(0, 200);
    return result;
  }
}

/**
 * Validate every live site's sitemap, record the outcome + freshness, and
 * notify IndexNow.
 *
 * The name is kept for the existing fire-and-forget call sites (admin creator
 * mutations). Google retired sitemap ping (June 2023) so its discovery stays
 * robots.txt `Sitemap:` + Search Console — but Bing/DuckDuckGo/Yandex/Seznam
 * take IndexNow pushes, so every content change submits the changed tenant's
 * key listing URLs there (src/lib/indexnow.ts; the per-host key file is
 * served by server.ts). In-process it also re-validates the sitemap, stamps
 * `sitemap_meta` (last_refreshed_at + url_count) so the admin shows real
 * freshness, and logs outcomes to `sitemap_pings`. Failures are logged, not
 * swallowed.
 */
export const pingSearchEngines = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async () => {
    const { supabaseAdmin } =
      await import("@/integrations/supabase/client.server");

    const { data: sites, error } = await supabaseAdmin
      .from("sites")
      .select("id, domain, is_live");
    if (error) throw error;

    // Pre-live sites have no attached public domain yet; report them skipped.
    const results = await Promise.all(
      (sites ?? []).map((s): Promise<SitemapCheckResult> => {
        if (!s.is_live) {
          return Promise.resolve({
            siteId: s.id,
            domain: s.domain,
            sitemapUrl: `${TENANTS[s.id]?.siteUrl ?? `https://${s.domain}`}/sitemap.xml`,
            status: 0,
            urlCount: 0,
            ok: true,
            skipped: true,
            error: null,
          });
        }
        return validateSitemap(s.id);
      }),
    );

    const checked = results.filter((r) => !r.skipped);
    if (checked.length > 0) {
      const { error: pingError } = await supabaseAdmin
        .from("sitemap_pings")
        .insert(
          checked.map((r) => ({
            site_id: r.siteId,
            engine: "self-validate",
            status_code: r.status || null,
            url_count: r.urlCount,
            error: r.error,
          })),
        );
      if (pingError) {
        console.error("sitemap: failed to record validation", pingError);
      }

      // Stamp freshness for the sites that validated cleanly, so the admin
      // panel shows a real "last refreshed" instead of nothing.
      const fresh = checked.filter((r) => r.ok);
      if (fresh.length > 0) {
        const nowIso = new Date().toISOString();
        const { error: metaError } = await supabaseAdmin
          .from("sitemap_meta")
          .upsert(
            fresh.map((r) => ({
              site_id: r.siteId,
              last_refreshed_at: nowIso,
              last_url_count: r.urlCount,
            })),
            { onConflict: "site_id" },
          );
        if (metaError) {
          console.error("sitemap: failed to update sitemap_meta", metaError);
        }
      }
    }

    // IndexNow: push each live tenant's listing surfaces (the pages any
    // roster mutation changes) PLUS the profiles that actually changed.
    // Fire-and-forget per site; outcomes logged alongside the self-validate
    // rows.
    const liveTenants = (sites ?? [])
      .filter((s) => s.is_live)
      .map((s) => TENANTS[s.id])
      .filter((t): t is NonNullable<typeof t> => Boolean(t));

    // The rows this ping is about. Every call site is a creator mutation that
    // has just written updated_at, so "changed in the last few minutes" is the
    // set of profiles worth announcing — one query for the whole network
    // rather than a per-tenant round trip.
    //
    // A hidden or deleted profile is deliberately NOT here: its row is gone or
    // no longer visible, so there is nothing to look up. Those removals travel
    // via the listing pages below and the profile's disappearance from the
    // sitemap, which is what tells a crawler to drop it.
    const changedBySite = new Map<string, string[]>();
    const { data: changed, error: changedError } = await supabaseAdmin
      .from("creators")
      .select("site_id, slug")
      .eq("is_visible", true)
      .gte("updated_at", new Date(Date.now() - RECENT_CHANGE_MS).toISOString())
      .limit(INDEXNOW_MAX_PROFILES);
    if (changedError) {
      // Never fatal: the listing push below is still worth making.
      console.error("sitemap: failed to load changed creators", changedError);
    }
    for (const c of changed ?? []) {
      if (!c.slug) continue;
      const list = changedBySite.get(c.site_id);
      if (list) list.push(c.slug);
      else changedBySite.set(c.site_id, [c.slug]);
    }

    const indexNowRows = await Promise.all(
      liveTenants.map(async (t) => {
        const urls = indexNowUrls(t, changedBySite.get(t.key) ?? []);
        const r = await submitIndexNow(t.domain, urls);
        return {
          site_id: t.key,
          engine: "indexnow",
          status_code: r.status,
          url_count: urls.length,
          error: r.ok ? null : (r.error ?? `status ${r.status}`),
        };
      }),
    );
    if (indexNowRows.length > 0) {
      const { error: inError } = await supabaseAdmin
        .from("sitemap_pings")
        .insert(indexNowRows);
      if (inError) console.error("sitemap: failed to record indexnow", inError);
    }

    return { ok: results.every((r) => r.ok), results };
  });
