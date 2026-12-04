import { describe, expect, it, vi } from "vitest";
import { TENANTS, localizedPath } from "@/tenants";
import { indexNowUrls } from "./sitemap.functions";
import { buildSitemapXml } from "./sitemap.server";

// Two visible creators, so the sitemap agreement test below compares against a
// real roster. Without this the generator's fetch fails, it falls back to the
// curated-city set with zero profile entries, and the comparison passes by
// iterating nothing.
vi.mock("@/integrations/supabase/client-anon.server", () => ({
  supabasePublic: {
    from: () => ({
      select: () => ({
        eq: () => ({
          eq: () =>
            Promise.resolve({
              data: [
                {
                  slug: "lara",
                  city_slug: "zagreb",
                  categories: ["Fitness"],
                  updated_at: "2026-08-01T00:00:00Z",
                  price: 9.99,
                  free_trial: false,
                },
                {
                  slug: "marija-zadravec",
                  city_slug: "",
                  categories: [],
                  updated_at: "2026-08-02T00:00:00Z",
                  price: 12.5,
                  free_trial: false,
                },
              ],
              error: null,
            }),
        }),
      }),
    }),
  },
}));

/**
 * IndexNow is the network's only push channel — Google retired sitemap ping,
 * so Bing/DuckDuckGo/Yandex/Seznam are the engines that learn about a change
 * the moment it happens rather than at the next crawl.
 *
 * It used to push four listing URLs per tenant and never the profile that
 * actually changed, which meant the long-tail ranking surface — the page an
 * admin had just edited — was the one page never announced. These tests pin
 * that the changed profiles are named, and named in the same canonical form
 * the sitemap uses, since a push that disagrees with the sitemap is a
 * contradiction a crawler has to resolve.
 */

const hr = TENANTS.hr;
const gr = TENANTS.gr;

describe("indexNowUrls", () => {
  it("names the listing surfaces, localized per tenant", () => {
    const urls = indexNowUrls(gr, []);
    for (const p of ["/", "/creators", "/best", "/new", "/cities"]) {
      expect(urls).toContain(`${gr.siteUrl}${localizedPath(gr, p)}`);
    }
    expect(urls).toHaveLength(5);
  });

  /** The regression this exists for: profiles were never pushed at all. */
  it("names every changed profile", () => {
    const urls = indexNowUrls(hr, ["lara", "marija-zadravec"]);
    expect(urls).toContain(
      `${hr.siteUrl}${localizedPath(hr, "/creator")}/lara`,
    );
    expect(urls).toContain(
      `${hr.siteUrl}${localizedPath(hr, "/creator")}/marija-zadravec`,
    );
  });

  it("uses the tenant's own localized creator base, never English", () => {
    // hr's profile route is /kreatorica/{slug} — a push to /creator/{slug}
    // would name a URL that redirects, wasting the announcement.
    const [url] = indexNowUrls(hr, ["lara"]).slice(-1);
    expect(url).toBe(`${hr.siteUrl}/kreatorica/lara`);
    expect(url).not.toContain("/creator/");
  });

  it("builds profile URLs the way the sitemap does", async () => {
    const { xml, ok } = await buildSitemapXml(hr, { trackLastModified: false });
    // Guard the comparison against passing vacuously on a failed fetch.
    expect(ok).toBe(true);
    const base = `${hr.siteUrl}${localizedPath(hr, "/creator")}/`;
    const inSitemap = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
      .map((m) => m[1])
      .filter((u) => u.startsWith(base));
    expect(inSitemap.length).toBeGreaterThan(0);
    const slugs = inSitemap.map((u) => u.slice(base.length));
    // Every profile the sitemap advertises is reachable, character for
    // character, through the push builder.
    expect(indexNowUrls(hr, slugs)).toEqual(expect.arrayContaining(inSitemap));
  });

  it("emits only the listings when nothing changed", () => {
    expect(indexNowUrls(hr, [])).toHaveLength(5);
  });

  /** Slugs are ASCII by convention, but the push is a JSON body, not a URL bar. */
  it("percent-encodes a slug that is not URL-safe", () => {
    const [url] = indexNowUrls(hr, ["a b"]).slice(-1);
    expect(url).toBe(`${hr.siteUrl}/kreatorica/a%20b`);
  });
});
