import { describe, it, expect, vi } from "vitest";

// Mock the anon SSR client so buildSitemapXml is deterministic and offline.
// Three visible creators (two located, one nationwide) exercise the city,
// category and profile derivation without any network. They carry slugs and
// categories — without them the profile/category assertions below would pass
// vacuously.
// `free_trial` is set on one row so the /free landing page stays advertised —
// the sitemap now withholds it when nothing in the roster qualifies.
// maria-k and sofia-l deliberately SHARE both categories so each one clears
// MIN_CATEGORY_FOR_INDEX. With a single creator per category every category
// would sit below the floor, and the enumeration assertions below would
// quietly invert into asserting the floor — passing for the wrong reason.
// The floor itself is tested separately, further down.
const OK_RESULT = {
  data: [
    {
      slug: "maria-k",
      city_slug: "athens",
      categories: ["Fitness", "Estilo de vida"],
      updated_at: "2026-07-01T00:00:00Z",
      price: 9.99,
      free_trial: true,
      handle: "maria-k",
      fact_evidence: {
        freeTrial: {
          sourceUrl: "https://onlyfans.com/maria-k",
          checkedAt: "2026-07-01T00:00:00Z",
        },
      },
    },
    {
      slug: "sofia-l",
      city_slug: "athens",
      categories: ["Fitness", "Estilo de vida"],
      updated_at: "2026-06-20T00:00:00Z",
      price: 15,
      free_trial: false,
    },
    {
      slug: "nina-p",
      city_slug: "",
      categories: [],
      updated_at: "2026-07-02T00:00:00Z",
      price: 12.5,
      free_trial: false,
    },
  ],
  error: null,
};

// Mutable so a test can make the query FAIL the way postgrest actually fails:
// resolving with { data: null, error }, never rejecting. The old mock only ever
// resolved successfully, which is precisely why the suite could not see that
// the error path was unreachable.
let queryResult: { data: unknown; error: unknown } = OK_RESULT;

vi.mock("@/integrations/supabase/client-anon.server", () => ({
  supabasePublic: {
    from: () => ({
      select: () => ({
        eq: () => ({
          eq: () => Promise.resolve(queryResult),
        }),
      }),
    }),
  },
}));

import { buildSitemapXml } from "@/lib/sitemap.server";
import { TENANTS, localizedPath } from "@/tenants";
import { getBlog } from "@/tenants/content/blog";
import { registryCityName } from "@/tenants/cities";

const VALID_CHANGEFREQ = new Set([
  "always",
  "hourly",
  "daily",
  "weekly",
  "monthly",
  "yearly",
  "never",
]);

describe("sitemap generation (every tenant)", () => {
  it("publishes each blog only on its own country domain", async () => {
    const [croatia, italy, mexico] = await Promise.all(
      [TENANTS.hr, TENANTS.it, TENANTS.mx].map((tenant) =>
        buildSitemapXml(tenant, { trackLastModified: true }),
      ),
    );
    expect(croatia.xml).toContain("<loc>https://hrvatskafans.com/blog</loc>");
    expect(croatia.xml).toContain(
      "<loc>https://hrvatskafans.com/blog/kako-provjeriti-onlyfans-profil</loc>",
    );
    expect(italy.xml).toContain(
      "<loc>https://italiafans.com/blog/quanto-costa-abbonamento-onlyfans</loc>",
    );
    expect(italy.xml).not.toContain("/blog/kako-provjeriti-onlyfans-profil");
    expect(mexico.xml).toContain(
      "<loc>https://mexico-fans.com/blog/onlyfans-mexico-costo-en-pesos</loc>",
    );
    expect(mexico.xml).not.toContain("/blog/kako-provjeriti-onlyfans-profil");
  });

  for (const [key, tenant] of Object.entries(TENANTS)) {
    it(`${key}: well-formed, on-origin, enumerates profiles + categories`, async () => {
      const { xml } = await buildSitemapXml(tenant, {
        trackLastModified: true,
      });

      // Well-formed envelope.
      expect(xml.startsWith("<?xml")).toBe(true);
      expect(xml).toContain("<urlset");
      expect(xml).toContain("</urlset>");

      const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
      expect(locs.length).toBeGreaterThan(0);

      const blog = await getBlog(key);
      expect(blog?.posts.length).toBeGreaterThan(0);
      const posts = blog?.posts ?? [];
      const blogUrl = `${tenant.siteUrl}/blog`;
      expect(
        locs.filter((loc) => loc === blogUrl || loc.startsWith(`${blogUrl}/`)),
      ).toEqual([blogUrl, ...posts.map((post) => `${blogUrl}/${post.slug}`)]);
      expect(new Set(posts.map((post) => post.slug)).size).toBe(posts.length);
      for (const post of posts) {
        expect(post.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
        for (const city of post.cities ?? []) {
          expect(registryCityName(key, city)).toBeTruthy();
        }
      }

      // No cross-tenant leakage: every URL on this tenant's own origin.
      for (const loc of locs) {
        expect(
          loc === tenant.siteUrl || loc.startsWith(`${tenant.siteUrl}/`),
        ).toBe(true);
      }

      // Key static pages present (localized).
      expect(locs).toContain(`${tenant.siteUrl}/`);
      expect(locs).toContain(
        `${tenant.siteUrl}${localizedPath(tenant, "/creators")}`,
      );
      expect(locs).toContain(
        `${tenant.siteUrl}${localizedPath(tenant, "/cities")}`,
      );

      // Landing pages for the free / newest facets.
      expect(locs).toContain(
        `${tenant.siteUrl}${localizedPath(tenant, "/free")}`,
      );
      expect(locs).toContain(
        `${tenant.siteUrl}${localizedPath(tenant, "/new")}`,
      );

      // Invariant (inverted July 2026): visible creator profiles ARE
      // enumerated — they are the long-tail ranking surface, and holding them
      // out only delayed discovery and lost lastmod-driven recrawl. Clean
      // URLs only; the -$src tracking variants must never appear.
      const creatorBase = `${tenant.siteUrl}${localizedPath(tenant, "/creator")}/`;
      expect(locs).toContain(`${creatorBase}maria-k`);
      expect(locs).toContain(`${creatorBase}nina-p`);
      expect(locs.some((l) => l.startsWith(`${creatorBase}maria-k/`))).toBe(
        false,
      );

      // Categories carried by >=MIN_CATEGORY_FOR_INDEX visible creators get a
      // landing page; the slug is folded/ASCII-ised ("Estilo de vida" ->
      // "estilo-de-vida"). Both fixture categories are carried by two
      // creators, so they clear the floor.
      const categoryBase = `${tenant.siteUrl}${localizedPath(tenant, "/category")}/`;
      expect(locs).toContain(`${categoryBase}fitness`);
      expect(locs).toContain(`${categoryBase}estilo-de-vida`);

      // Real content lastmod travels with the profile entries.
      expect(xml).toContain("<lastmod>2026-07-01</lastmod>");

      // Valid priority + changefreq on every entry.
      for (const m of xml.matchAll(/<priority>([^<]*)<\/priority>/g)) {
        const p = parseFloat(m[1]);
        expect(p).toBeGreaterThanOrEqual(0);
        expect(p).toBeLessThanOrEqual(1);
      }
      for (const m of xml.matchAll(/<changefreq>([^<]*)<\/changefreq>/g)) {
        expect(VALID_CHANGEFREQ.has(m[1])).toBe(true);
      }
    });
  }
});

describe("sitemap fails closed, not open", () => {
  const tenant = TENANTS.gb;

  it("reports ok:false and keeps the curated cities when the query errors", async () => {
    queryResult = { data: null, error: { message: "connection refused" } };
    try {
      const { xml, ok } = await buildSitemapXml(tenant, {
        trackLastModified: true,
      });
      // The whole point: a degraded body must be MARKED degraded, so the route
      // can answer 503 + no-store instead of caching a short list as a 200.
      expect(ok).toBe(false);
      // The curated-city fallback is reachable again — it was dead code while
      // the error was swallowed by destructuring only `data`.
      const cityBase = `${tenant.siteUrl}${localizedPath(tenant, "/city")}/`;
      expect(xml).toContain(cityBase);
    } finally {
      queryResult = OK_RESULT;
    }
  });

  it("reports ok:true on success", async () => {
    const { ok } = await buildSitemapXml(tenant, { trackLastModified: true });
    expect(ok).toBe(true);
  });
});

describe("thin categories are held out of the sitemap", () => {
  const tenant = TENANTS.gb;
  const categoryBase = `${tenant.siteUrl}${localizedPath(tenant, "/category")}/`;

  it("drops a category carried by only one visible creator", async () => {
    queryResult = {
      data: [
        {
          slug: "solo-a",
          city_slug: "",
          // "Fitness" is carried twice and clears the floor; "Roleplay" is
          // carried once and must not be advertised, because
          // category.$cat.tsx serves it noindex.
          categories: ["Fitness", "Roleplay"],
          updated_at: "2026-07-01T00:00:00Z",
          price: 10,
          free_trial: true,
        },
        {
          slug: "solo-b",
          city_slug: "",
          categories: ["Fitness"],
          updated_at: "2026-07-02T00:00:00Z",
          price: 10,
          free_trial: false,
        },
      ],
      error: null,
    };
    try {
      const { xml } = await buildSitemapXml(tenant, {
        trackLastModified: true,
      });
      expect(xml).toContain(`<loc>${categoryBase}fitness</loc>`);
      expect(xml).not.toContain(`<loc>${categoryBase}roleplay</loc>`);
    } finally {
      queryResult = OK_RESULT;
    }
  });

  it("keeps every category when the fetch failed, since counts are not trustworthy", async () => {
    // Same reasoning as /free below: on a failed fetch categoryCount is
    // empty, so withholding on it would strip every category landing page
    // out of an already-degraded sitemap.
    queryResult = { data: null, error: { message: "boom" } };
    try {
      const { ok } = await buildSitemapXml(tenant, {
        trackLastModified: true,
      });
      expect(ok).toBe(false);
    } finally {
      queryResult = OK_RESULT;
    }
  });
});

describe("/free is advertised only when something qualifies", () => {
  const tenant = TENANTS.gb;
  const freeLoc = `${tenant.siteUrl}${localizedPath(tenant, "/free")}`;

  it.each([
    ["unverified paid trial", 12, true, {}, false],
    [
      "verified paid trial",
      12,
      true,
      {
        freeTrial: {
          sourceUrl: "https://onlyfans.com/paid-only",
          checkedAt: "2026-07-01T00:00:00Z",
        },
      },
      true,
    ],
    [
      "trial checked against another profile",
      12,
      true,
      {
        freeTrial: {
          sourceUrl: "https://onlyfans.com/someone-else",
          checkedAt: "2026-07-01T00:00:00Z",
        },
      },
      false,
    ],
    [
      "future trial evidence",
      12,
      true,
      {
        freeTrial: {
          sourceUrl: "https://onlyfans.com/paid-only",
          checkedAt: "2099-07-01T00:00:00Z",
        },
      },
      false,
    ],
    ["actual free subscription", 0, false, {}, true],
  ])(
    "matches the public listing for %s",
    async (_label, price, free_trial, fact_evidence, included) => {
      queryResult = {
        data: [
          {
            slug: "paid-only",
            handle: "paid-only",
            city_slug: "",
            categories: [],
            updated_at: "2026-07-01T00:00:00Z",
            price,
            free_trial,
            fact_evidence,
          },
        ],
        error: null,
      };
      try {
        const { xml } = await buildSitemapXml(tenant, {
          trackLastModified: true,
        });
        expect(xml.includes(`<loc>${freeLoc}</loc>`)).toBe(included);
      } finally {
        queryResult = OK_RESULT;
      }
    },
  );

  it("drops /free when no visible creator is free or on trial", async () => {
    queryResult = {
      data: [
        {
          slug: "paid-only",
          city_slug: "",
          categories: [],
          updated_at: "2026-07-01T00:00:00Z",
          price: 12,
          free_trial: false,
        },
      ],
      error: null,
    };
    try {
      const { xml } = await buildSitemapXml(tenant, {
        trackLastModified: true,
      });
      expect(xml).not.toContain(`<loc>${freeLoc}</loc>`);
    } finally {
      queryResult = OK_RESULT;
    }
  });

  it("keeps /free when the fetch failed, since the count is not trustworthy", async () => {
    queryResult = { data: null, error: { message: "boom" } };
    try {
      const { xml } = await buildSitemapXml(tenant, {
        trackLastModified: true,
      });
      expect(xml).toContain(`<loc>${freeLoc}</loc>`);
    } finally {
      queryResult = OK_RESULT;
    }
  });
});
