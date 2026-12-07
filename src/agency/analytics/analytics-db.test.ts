import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { analyticsData } from "./contracts";
import { GUIDE_IDS } from "../editorial/types";

const migration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261206133848_onlyagencija_daily_analytics.sql",
    import.meta.url,
  ),
  "utf8",
);
const db = new PGlite();
const expandedGuidesMigration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261206173649_onlyagencija_analytics_expanded_guides.sql",
    import.meta.url,
  ),
  "utf8",
);
const onlyworldSourcesMigration = readFileSync(
  new URL(
    "../../../supabase/migrations/20261207120000_onlyagencija_onlyworld_referrals.sql",
    import.meta.url,
  ),
  "utf8",
);
async function asRole<T>(
  role: string,
  sql: string,
  parameters: unknown[] = [],
) {
  await db.exec(`set role ${role}`);
  try {
    return await db.query<T>(sql, parameters);
  } finally {
    await db.exec("reset role");
  }
}
const record = (
  site = "global",
  market = "global",
  page = "home",
  source = "direct",
) =>
  asRole(
    "service_role",
    "select public.onlyagencija_record_pageview($1,$2,$3,$4)",
    [site, market, page, source],
  );
async function summary(
  days = 7,
  market: string | null = null,
  site: string | null = null,
) {
  const result = await asRole<{ data: unknown }>(
    "service_role",
    "select public.onlyagencija_analytics_summary($1,$2,$3) as data",
    [days, market, site],
  );
  return analyticsData.parse(result.rows[0].data);
}
beforeAll(async () => {
  await db.exec(`create role anon; create role authenticated; create role service_role bypassrls;
    grant usage on schema public to anon,authenticated,service_role;
    create table public.onlyagencija_applications(id uuid primary key default gen_random_uuid(),created_at timestamptz not null default now(),market text not null);
    alter table public.onlyagencija_applications enable row level security;
    grant select on public.onlyagencija_applications to service_role;`);
  await db.exec(migration);
  await db.exec(expandedGuidesMigration);
  await db.exec(onlyworldSourcesMigration);
}, 20_000);
beforeEach(async () => {
  await db.exec(
    "reset role; truncate public.onlyagencija_analytics_daily,public.onlyagencija_applications;",
  );
});
afterAll(async () => {
  await db.close();
});

describe("private daily analytics migration", () => {
  it("upgrades referral counters without reclassifying history or widening access", async () => {
    const existing = new PGlite();
    try {
      await existing.exec(`create role anon;create role authenticated;create role service_role bypassrls;
        create table public.onlyagencija_applications(created_at timestamptz,market text);`);
      await existing.exec(migration);
      await existing.exec(
        "select public.onlyagencija_record_pageview('global','global','home','other')",
      );
      await expect(
        existing.exec(
          "select public.onlyagencija_record_pageview('global','global','home','onlyworld')",
        ),
      ).rejects.toThrow(/constraint/);
      await existing.exec(onlyworldSourcesMigration);
      await existing.exec(
        "select public.onlyagencija_record_pageview('global','global','home','onlyworld')",
      );
      await existing.exec(onlyworldSourcesMigration);
      expect(
        (
          await existing.query(
            "select source,views::int from public.onlyagencija_analytics_daily order by source",
          )
        ).rows,
      ).toEqual([
        { source: "onlyworld", views: 1 },
        { source: "other", views: 1 },
      ]);
      expect(
        (
          await existing.query(
            "select relrowsecurity from pg_class where oid='public.onlyagencija_analytics_daily'::regclass",
          )
        ).rows[0],
      ).toEqual({ relrowsecurity: true });
      for (const role of ["anon", "authenticated"]) {
        expect(
          (
            await existing.query<{ permitted: boolean }>(
              "select has_function_privilege($1,'public.onlyagencija_record_pageview(text,text,text,text)','execute') as permitted",
              [role],
            )
          ).rows[0].permitted,
        ).toBe(false);
        expect(
          (
            await existing.query<{ permitted: boolean }>(
              "select has_table_privilege($1,'public.onlyagencija_analytics_daily','select,insert,update,delete') as permitted",
              [role],
            )
          ).rows[0].permitted,
        ).toBe(false);
      }
    } finally {
      await existing.close();
    }
  }, 20_000);
  it("returns the Onlyworld aggregate through the existing private summary", async () => {
    await record("global", "global", "home", "onlyworld");
    await record("global", "global", "home", "onlyworld");
    expect((await summary()).sources).toEqual([
      { source: "onlyworld", views: 2 },
    ]);
    await expect(
      record("global", "global", "home", "https://greecefans.com/profile"),
    ).rejects.toThrow(/constraint/);
  });
  it("counts every registered guide and still denies arbitrary guide keys", async () => {
    for (const id of GUIDE_IDS) await record("spain", "spain", `guide:${id}`);
    const data = await summary();
    expect(data.pageViews).toBe(10);
    expect(new Set(data.pages.map((row) => row.page))).toEqual(
      new Set(GUIDE_IDS.map((id) => `guide:${id}`)),
    );
    await expect(
      record("spain", "spain", "guide:unregistered-page"),
    ).rejects.toThrow(/constraint/);
  });
  it("upgrades the five-guide database without changing existing counters or access controls", async () => {
    const existing = new PGlite();
    try {
      await existing.exec(`create role anon;create role authenticated;create role service_role bypassrls;
        create table public.onlyagencija_applications(created_at timestamptz,market text);`);
      await existing.exec(migration);
      await existing.exec(
        "select public.onlyagencija_record_pageview('global','global','guide:fees','direct')",
      );
      await expect(
        existing.exec(
          "select public.onlyagencija_record_pageview('global','global','guide:content-pricing','direct')",
        ),
      ).rejects.toThrow(/constraint/);
      await existing.exec(expandedGuidesMigration);
      await existing.exec(
        "select public.onlyagencija_record_pageview('global','global','guide:content-pricing','direct')",
      );
      await existing.exec(expandedGuidesMigration);
      expect(
        (
          await existing.query(
            "select page,views::int from public.onlyagencija_analytics_daily order by page",
          )
        ).rows,
      ).toEqual([
        { page: "guide:content-pricing", views: 1 },
        { page: "guide:fees", views: 1 },
      ]);
      expect(
        (
          await existing.query(
            "select relrowsecurity from pg_class where oid='public.onlyagencija_analytics_daily'::regclass",
          )
        ).rows[0],
      ).toEqual({ relrowsecurity: true });
      for (const role of ["anon", "authenticated"]) {
        expect(
          (
            await existing.query<{ permitted: boolean }>(
              "select has_function_privilege($1,'public.onlyagencija_record_pageview(text,text,text,text)','execute') as permitted",
              [role],
            )
          ).rows[0].permitted,
        ).toBe(false);
      }
    } finally {
      await existing.close();
    }
  }, 20_000);
  it("counts only registered published articles in the exact market, after CMS exists", async () => {
    // Analytics migration intentionally precedes the CMS migration. Non-blog
    // counters work already; blog keys fail closed without that dependency.
    await expect(
      record("global", "global", "blog:published-post"),
    ).rejects.toThrow(/Unregistered public article/);
    await db.exec(`create table public.onlyagencija_blog_posts(market text,slug text,published jsonb,published_at timestamptz);
      alter table public.onlyagencija_blog_posts enable row level security;
      grant select on public.onlyagencija_blog_posts to service_role;
      insert into public.onlyagencija_blog_posts values
        ('global','published-post','{"market":"global","slug":"published-post"}',statement_timestamp()),
        ('spain','articulo-publico','{"market":"spain","slug":"articulo-publico"}',statement_timestamp()),
        ('global','draft-post',null,null),
        ('global','future-post','{"market":"global","slug":"future-post"}',statement_timestamp()+interval '1 day');`);
    try {
      await record("global", "global", "blog:published-post");
      await record("spain", "spain", "blog:articulo-publico");
      for (const [site, market, page] of [
        ["global", "global", "blog:draft-post"],
        ["global", "global", "blog:future-post"],
        ["global", "global", "blog:unregistered-post"],
        ["global", "spain", "blog:published-post"],
        ["spain", "spain", "blog:published-post"],
      ])
        await expect(record(site, market, page)).rejects.toThrow(
          /Unregistered public article/,
        );
      const data = await summary();
      expect(data.pageViews).toBe(2);
      expect(data.pages.map((row) => row.page)).toEqual([
        "blog:articulo-publico",
        "blog:published-post",
      ]);
      await db.exec(
        "update public.onlyagencija_blog_posts set published=null where slug='published-post'",
      );
      await expect(
        record("global", "global", "blog:published-post"),
      ).rejects.toThrow(/Unregistered public article/);
      expect((await summary()).pageViews).toBe(2);
    } finally {
      await db.exec("drop table public.onlyagencija_blog_posts");
    }
  });
  it("keeps only dimensional daily totals, with RLS and no public policies", async () => {
    const columns = await db.query<{ column_name: string }>(
      "select column_name from information_schema.columns where table_schema='public' and table_name='onlyagencija_analytics_daily' order by ordinal_position",
    );
    expect(columns.rows.map((row) => row.column_name)).toEqual([
      "day",
      "site",
      "market",
      "page",
      "source",
      "views",
      "first_seen_at",
    ]);
    const rls = await db.query<{ relrowsecurity: boolean }>(
      "select relrowsecurity from pg_class where oid='public.onlyagencija_analytics_daily'::regclass",
    );
    expect(rls.rows[0].relrowsecurity).toBe(true);
    expect(
      (
        await db.query(
          "select * from pg_policies where tablename='onlyagencija_analytics_daily'",
        )
      ).rows,
    ).toHaveLength(0);
    for (const role of ["anon", "authenticated"]) {
      await expect(
        asRole(role, "select * from public.onlyagencija_analytics_daily"),
      ).rejects.toThrow(/permission denied/);
      await expect(
        asRole(
          role,
          "select public.onlyagencija_record_pageview('global','global','home','direct')",
        ),
      ).rejects.toThrow(/permission denied/);
      await expect(
        asRole(role, "select public.onlyagencija_analytics_summary()"),
      ).rejects.toThrow(/permission denied/);
      await expect(
        asRole(role, "select public.onlyagencija_prune_analytics()"),
      ).rejects.toThrow(/permission denied/);
    }
  });
  it("uses only invoker RPCs and enforces underlying service grants", async () => {
    const rows = await db.query<{ prosecdef: boolean; proconfig: string[] }>(
      "select prosecdef,proconfig from pg_proc where proname in ('onlyagencija_record_pageview','onlyagencija_analytics_summary','onlyagencija_prune_analytics')",
    );
    expect(rows.rows).toHaveLength(3);
    for (const row of rows.rows) {
      expect(row.prosecdef).toBe(false);
      expect(row.proconfig).toContain("search_path=pg_catalog");
    }
    await db.exec(
      "revoke insert on public.onlyagencija_analytics_daily from service_role",
    );
    try {
      await expect(record()).rejects.toThrow(/permission denied/);
    } finally {
      await db.exec(
        "grant insert on public.onlyagencija_analytics_daily to service_role",
      );
    }
  });
  it("increments one row atomically without inventing users or event records", async () => {
    await record();
    await record();
    await record("spain", "spain", "guide:fees", "google");
    const data = await summary();
    expect(data.pageViews).toBe(3);
    expect(data.series).toHaveLength(7);
    expect(data.series.reduce((sum, row) => sum + row.views, 0)).toBe(3);
    expect(data.pages).toEqual([
      { page: "home", views: 2 },
      { page: "guide:fees", views: 1 },
    ]);
    expect(data.trafficStartedAt).not.toBeNull();
    expect(
      (await db.query("select * from public.onlyagencija_analytics_daily"))
        .rows,
    ).toHaveLength(2);
  });
  it("rejects arbitrary dimensions and a mismatched native market", async () => {
    for (const dimensions of [
      ["fans", "global", "home", "direct"],
      ["global", "global", "/apply?private", "direct"],
      ["global", "global", "home", "person@example.invalid"],
      ["spain", "poland", "home", "direct"],
    ])
      await expect(record(...dimensions)).rejects.toThrow(/constraint/);
    expect((await summary()).pageViews).toBe(0);
  });
  it("provides real empty dates and rejects unbounded date ranges", async () => {
    const data = await summary(90);
    expect(data.series).toHaveLength(90);
    expect(data.pageViews).toBe(0);
    expect(data.applications).toBe(0);
    expect(data.trafficStartedAt).toBeNull();
    expect(data.pages).toEqual([]);
    await expect(summary(365)).rejects.toThrow(/Invalid analytics/);
    await expect(summary(7, "unknown")).rejects.toThrow(/Invalid analytics/);
  });
  it("filters market counters and counts only actually retained application records", async () => {
    await record("spain", "spain");
    await record("global", "poland", "apply", "internal");
    await db.exec(
      "insert into public.onlyagencija_applications(market) values('spain'),('poland');",
    );
    expect((await summary()).applications).toBe(2);
    const spain = await summary(7, "spain");
    expect(spain.pageViews).toBe(1);
    expect(spain.applications).toBe(1);
    expect(spain.markets).toEqual([
      { market: "spain", views: 1, applications: 1 },
    ]);
    await db.exec(
      "delete from public.onlyagencija_applications where market='spain'",
    );
    expect((await summary(7, "spain")).applications).toBe(0);
    expect((await summary(7, "spain")).pageViews).toBe(1);
  });
  it("excludes older page counters from the selected range and deletes 12-month aggregates", async () => {
    await record();
    await db.exec(`insert into public.onlyagencija_analytics_daily(day,site,market,page,source,views)
      values ((now() at time zone 'UTC')::date-40,'global','global','home','direct',5),
      (((now() at time zone 'UTC')::date-interval '12 months')::date,'global','global','home','direct',10);`);
    expect((await summary(30)).pageViews).toBe(1);
    expect((await summary(90)).pageViews).toBe(6);
    await asRole(
      "service_role",
      "select public.onlyagencija_prune_analytics()",
    );
    expect(
      (await db.query("select * from public.onlyagencija_analytics_daily"))
        .rows,
    ).toHaveLength(2);
    expect((await summary(90)).pageViews).toBe(6);
  });
});
