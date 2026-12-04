// Server-only sitemap generation. Kept in a `.server.ts` module so client
// bundles (which import pingSearchEngines from sitemap.functions.ts) never
// pull in the server-only Supabase client through this graph.
import { supabasePublic } from "@/integrations/supabase/client-anon.server";
import { categorySlug } from "@/lib/category-slug";
import { MIN_CATEGORY_FOR_INDEX } from "@/lib/seo";
import { sanitizeCreatorEvidence } from "@/lib/creator-evidence";
import { localizedPath, type SiteConfig } from "@/tenants";
import { citiesForTenant } from "@/tenants/cities";
import { getBlog } from "@/tenants/content/blog";
import { listWeeklyBlogPosts } from "@/lib/weekly-blog.server";

// The marketing/directory pages, as INTERNAL route paths — each is
// localized through the tenant's routeSlugs at build time.
const STATIC_PATHS: { path: string; priority: string; changefreq: string }[] = [
  { path: "/", priority: "1.0", changefreq: "daily" },
  { path: "/creators", priority: "0.9", changefreq: "daily" },
  // The ranked landing page. It was reachable in the nav and carried
  // ItemList schema, but appeared in neither this registry nor
  // ALTERNATE_PATHS - so nineteen of the network's strongest
  // listicle-intent URLs were never submitted and never got alternates.
  { path: "/best", priority: "0.9", changefreq: "daily" },
  { path: "/cities", priority: "0.9", changefreq: "weekly" },
  { path: "/free", priority: "0.8", changefreq: "weekly" },
  { path: "/new", priority: "0.8", changefreq: "daily" },
  { path: "/faq", priority: "0.6", changefreq: "monthly" },
  { path: "/contact", priority: "0.4", changefreq: "monthly" },
  { path: "/add-profile", priority: "0.5", changefreq: "monthly" },
  { path: "/terms", priority: "0.2", changefreq: "yearly" },
  { path: "/privacy", priority: "0.2", changefreq: "yearly" },
  { path: "/dmca", priority: "0.2", changefreq: "yearly" },
];

function escapeXml(s: string) {
  return s.replace(
    /[<>&'"]/g,
    (c) =>
      ({
        "<": "&lt;",
        ">": "&gt;",
        "&": "&amp;",
        "'": "&apos;",
        '"': "&quot;",
      })[c]!,
  );
}

// lastmod is OPTIONAL and only ever a real content date (creator updated_at).
// Stamping "today" on every generation teaches crawlers the field is noise.
function urlEntry(
  loc: string,
  lastmod: string | null,
  changefreq: string,
  priority: string,
) {
  const lm = lastmod ? `<lastmod>${lastmod}</lastmod>` : "";
  return `  <url><loc>${escapeXml(loc)}</loc>${lm}<changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
}

/**
 * Build one tenant's public sitemap XML: the localized static pages, one
 * localized city page per distinct city of a visible creator, one localized
 * category page per category with >=1 visible creator, and every visible
 * creator profile — all absolute on `tenant.siteUrl` and scoped to
 * `site_id = tenant.key`.
 *
 * Creator profiles ARE enumerated (with real updated_at lastmod): they are
 * the long-tail ranking surface ("{name} onlyfans") and holding them out
 * only slowed discovery + lost lastmod-driven recrawl. Source-suffixed
 * -$src variants stay excluded (they carry noindex + canonical). Empty
 * curated city pages stay out until populated (they also serve
 * noindex,follow until then — the page-level signal now matches this
 * sitemap policy).
 *
 * When `trackLastModified` is set, creator updates and blog publication are folded
 * into the returned `lastModified` (used for the `Last-Modified` response
 * header); otherwise it stays "now".
 */
export async function buildSitemapXml(
  tenant: SiteConfig,
  {
    trackLastModified,
  }: {
    trackLastModified: boolean;
  },
): Promise<{ xml: string; lastModified: Date | null; ok: boolean }> {
  const lines: string[] = [];

  const cityBase = `${tenant.siteUrl}${localizedPath(tenant, "/city")}`;
  const creatorBase = `${tenant.siteUrl}${localizedPath(tenant, "/creator")}`;
  const categoryBase = `${tenant.siteUrl}${localizedPath(tenant, "/category")}`;

  let lastModified = new Date(0);
  // Only cities that actually have >=1 visible creator go in the sitemap. A
  // curated city with zero creators is a thin, near-empty "0 profiles" page —
  // pushing ~100 such interchangeable pages across 13 template-identical
  // domains at first crawl is a doorway/thin-content signal, so they are held
  // out of the sitemap until populated (still reachable, just not advertised).
  const cityLastmod = new Map<string, string>();
  const categoryLastmod = new Map<string, string>();
  // Visible creators per category slug. Categories are the one listing
  // surface that had no population floor, so this is what MIN_CATEGORY_FOR_INDEX
  // is checked against below — kept in step with the page-level noindex in
  // src/routes/category.$cat.tsx.
  const categoryCount = new Map<string, number>();
  const profileEntries: { slug: string; lastmod: string }[] = [];
  let fetchOk = false;
  // Match the public roster: a paid profile qualifies through a trial only
  // when mapCreatorRow can validate its saved trial evidence.
  let freeCount = 0;
  try {
    const { data: rows, error } = await supabasePublic
      .from("creators")
      .select(
        "slug, city_slug, categories, updated_at, price, free_trial, fact_evidence, handle, profile_url, instagram, tiktok, telegram",
      )
      .eq("site_id", tenant.key)
      .eq("is_visible", true);

    // postgrest-js does NOT reject on a query error unless throwOnError is set:
    // it resolves with { data: null, error }. Destructuring only `data` made
    // the catch below — and the curated-city fallback it guards — unreachable
    // dead code, and every failure silently produced a sitemap containing just
    // the static marketing paths, served as a cacheable 200. Rethrowing is what
    // makes the rest of this function's error handling real.
    if (error) throw error;
    fetchOk = true;
    const creators = rows ?? [];
    for (const c of creators) {
      const d = c.updated_at
        ? new Date(c.updated_at).toISOString().slice(0, 10)
        : "";
      if (c.slug) profileEntries.push({ slug: c.slug, lastmod: d });
      if (c.city_slug) {
        const prev = cityLastmod.get(c.city_slug);
        if (prev === undefined || (d && d > prev)) {
          cityLastmod.set(c.city_slug, d);
        }
      }
      for (const label of (c.categories as string[] | null) ?? []) {
        const slug = categorySlug(label);
        if (!slug) continue;
        categoryCount.set(slug, (categoryCount.get(slug) ?? 0) + 1);
        const prev = categoryLastmod.get(slug);
        if (prev === undefined || (d && d > prev)) {
          categoryLastmod.set(slug, d);
        }
      }
      if (
        Number(c.price) <= 0 ||
        (c.free_trial && sanitizeCreatorEvidence(c.fact_evidence, c).freeTrial)
      )
        freeCount++;
      if (trackLastModified && c.updated_at) {
        const u = new Date(c.updated_at);
        if (u > lastModified) lastModified = u;
      }
    }
  } catch (err) {
    console.error("sitemap: failed to load creators", err);
  }
  // On a DB failure, fall back to the curated city set so the landing pages
  // still appear rather than vanishing entirely from the sitemap.
  if (!fetchOk) {
    for (const c of citiesForTenant(tenant.key)) {
      if (!cityLastmod.has(c.slug)) cityLastmod.set(c.slug, "");
    }
  }

  // Static paths are emitted AFTER the fetch so /free can be withheld when the
  // roster is known to contain nothing free — advertising it at priority 0.8
  // while the page renders "0" is the same thin-page signal the empty city
  // pages are already held back for. Only skipped when the count is TRUSTED:
  // on a failed fetch freeCount is meaningless, so the path stays.
  for (const p of STATIC_PATHS) {
    if (p.path === "/free" && fetchOk && freeCount === 0) continue;
    lines.push(
      urlEntry(
        `${tenant.siteUrl}${localizedPath(tenant, p.path)}`,
        null,
        p.changefreq,
        p.priority,
      ),
    );
  }

  const [blog, weeklyPosts] = await Promise.all([
    getBlog(tenant.key),
    listWeeklyBlogPosts(tenant.key),
  ]);
  if (blog) {
    const blogUrl = `${tenant.siteUrl}${localizedPath(tenant, "/blog")}`;
    lines.push(urlEntry(blogUrl, null, "weekly", "0.6"));
    for (const post of weeklyPosts) {
      lines.push(urlEntry(`${blogUrl}/${post.slug}`, null, "monthly", "0.6"));
      if (trackLastModified && post.weekly) {
        const publishedAt = new Date(post.weekly.publishedAt);
        if (publishedAt > lastModified) lastModified = publishedAt;
      }
    }
    for (const post of blog.posts) {
      lines.push(urlEntry(`${blogUrl}/${post.slug}`, null, "monthly", "0.6"));
    }
  }

  for (const [slug, lm] of cityLastmod) {
    lines.push(urlEntry(`${cityBase}/${slug}`, lm || null, "weekly", "0.8"));
  }
  // Category landing pages, only when populated past MIN_CATEGORY_FOR_INDEX
  // (same thin-page discipline as cities). Listing a below-floor category
  // here would advertise at priority 0.7 a URL that category.$cat.tsx serves
  // with noindex — the contradiction empty city pages are already held back
  // to avoid. Gated on fetchOk for the same reason /free is: on a failed
  // fetch the counts are meaningless, so nothing is withheld on bad data.
  for (const [slug, lm] of categoryLastmod) {
    if (fetchOk && (categoryCount.get(slug) ?? 0) < MIN_CATEGORY_FOR_INDEX) {
      continue;
    }
    lines.push(
      urlEntry(`${categoryBase}/${slug}`, lm || null, "weekly", "0.7"),
    );
  }
  // Clean creator profile URLs with real content lastmod. -$src variants
  // never appear here.
  for (const p of profileEntries) {
    lines.push(
      urlEntry(`${creatorBase}/${p.slug}`, p.lastmod || null, "weekly", "0.7"),
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${lines.join("\n")}
</urlset>`;

  // `ok` lets the route refuse to serve a degraded sitemap as a cacheable 200.
  return {
    xml,
    lastModified: lastModified.getTime() === 0 ? null : lastModified,
    ok: fetchOk,
  };
}
