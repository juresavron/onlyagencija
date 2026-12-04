import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";

const db = new PGlite();
type Inventory = {
  total: number;
  summary: Record<string, number>;
  rows: { creator: { id: number }; stats: { views: number } | null }[];
};

async function inventory(
  site: string | null,
  query = "",
  filter = "all",
  sort = "name",
  direction = "asc",
  page = 0,
) {
  const result = await db.query<{ payload: Inventory }>(
    "select public.admin_creator_inventory($1, $2, $3, $4, $5, $6) as payload",
    [site, query, filter, sort, direction, page],
  );
  return result.rows[0].payload;
}

beforeAll(async () => {
  await db.exec(`
    create role anon;
    create role authenticated;
    create table public.creators (
      id integer primary key, site_id text, name text, handle text, city text,
      city_slug text, price numeric, verified boolean, trending boolean,
      free_trial boolean, is_visible boolean
    );
    create table public.fixture_stats (creator_id integer primary key, views integer);
    create view public.creator_stats with (security_invoker = true) as
      select * from public.fixture_stats;
    create function public.assert_admin() returns void language plpgsql as $$
    begin
      if current_setting('test.admin', true) is distinct from 'yes' then
        raise exception 'admin role required' using errcode = '42501';
      end if;
    end;
    $$;
    grant select on creators, fixture_stats, creator_stats to authenticated;
    insert into creators
      select id, case when id <= 1050 then 'gr' else 'it' end, 'Same Name',
        case when id = 1050 then '@last_100%' else '@creator-' || id end,
        'Athens', 'athens', id, id % 2 = 0, id % 3 = 0, id % 5 = 0, id % 10 <> 0
      from generate_series(1, 1051) id;
    insert into fixture_stats values (1050, 100), (1051, 200);
  `);
  await db.exec(
    readFileSync(
      new URL(
        "../../../supabase/migrations/20261118090000_admin_creator_inventory.sql",
        import.meta.url,
      ),
      "utf8",
    ),
  );
});

beforeEach(async () => {
  await db.exec("reset role; set role authenticated; set test.admin = 'yes'");
});

afterAll(async () => {
  await db.close();
});

describe("admin creator inventory", () => {
  it("requires an authenticated admin", async () => {
    await db.exec("set role anon");
    await expect(inventory(null)).rejects.toThrow(/permission denied/);
    await db.exec("set role authenticated; set test.admin = 'no'");
    await expect(inventory(null)).rejects.toThrow(/admin role required/);
  });

  it("counts past the API row cap and breaks name ties by ID between pages", async () => {
    const first = await inventory("gr");
    const last = await inventory("gr", "", "all", "name", "asc", 41);
    const pastLast = await inventory("gr", "", "all", "name", "asc", 42);
    expect(first.summary).toEqual({
      total: 1050,
      verified: 525,
      trending: 350,
      free: 210,
      hidden: 105,
      cities: 1,
    });
    expect(first.rows.map(({ creator }) => creator.id)).toEqual(
      Array.from({ length: 25 }, (_, i) => i + 1),
    );
    expect(last.rows.map(({ creator }) => creator.id)).toEqual(
      Array.from({ length: 25 }, (_, i) => i + 1026),
    );
    expect(pastLast).toMatchObject({ total: 1050, rows: [] });
    const partial = await inventory(null, "", "all", "name", "asc", 42);
    expect(partial.total).toBe(1051);
    expect(partial.rows.map(({ creator }) => creator.id)).toEqual([1051]);
  });

  it("combines scope, literal case-insensitive search, and flags before paging", async () => {
    const match = await inventory("gr", " @LAST_100% ", "hidden");
    expect(match.total).toBe(1);
    expect(match.rows[0].creator.id).toBe(1050);
    expect(match.summary.total).toBe(1050);
    expect((await inventory("it", "_100%", "hidden")).total).toBe(0);
    expect((await inventory("gr", "athens", "verified")).total).toBe(525);
  });

  it("sorts performance and price across the roster before slicing", async () => {
    const views = await inventory(null, "", "all", "views", "desc");
    expect(views.rows.slice(0, 3).map(({ creator }) => creator.id)).toEqual([
      1051, 1050, 1,
    ]);
    expect(views.rows[0].stats?.views).toBe(200);
    const prices = await inventory("gr", "", "all", "price", "desc", 1);
    expect(prices.rows[0].creator.id).toBe(1025);
  });
});
