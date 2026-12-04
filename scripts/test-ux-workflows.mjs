// Isolated PostgreSQL regression checks; no credentials or production connection.
// The fixture models the pre-migration columns touched here, not the entire database.
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const db = new PGlite();
await db.exec(`
set timezone = 'UTC';
create role anon; create role authenticated;
create schema auth; create table auth.users(id uuid primary key);
create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid',true),'')::uuid $$;
grant usage on schema public,auth to anon,authenticated;
grant execute on function auth.uid() to anon,authenticated;
create type public.app_role as enum('admin','user');
create function public.has_role(id uuid,r public.app_role) returns boolean language sql stable as $$ select id='00000000-0000-0000-0000-000000000001'::uuid and r='admin' $$;
create function public.assert_admin() returns void language plpgsql as $$ begin if not coalesce(public.has_role(auth.uid(),'admin'),false) then raise exception 'admin role required'; end if; end $$;
insert into auth.users values ('00000000-0000-0000-0000-000000000001'),('00000000-0000-0000-0000-000000000002');
create table public.creators(id uuid primary key default gen_random_uuid(),site_id text,slug text,name text,handle text,profile_url text,city text,city_slug text,bio text,bio_long text,description text,instagram text,tiktok text,subscribers text,is_visible boolean,verified boolean);
create table public.contact_messages(id uuid primary key default gen_random_uuid(),site_id text,name text,email text,subject text,message text,read boolean default false,created_at timestamptz default now());
create table public.removal_requests(id uuid primary key default gen_random_uuid(),site_id text,handled boolean default false);
create table public.promo_orders(id uuid primary key default gen_random_uuid(),site_id text,name text,email text,package text,price_eur numeric,status text default 'new',created_at timestamptz default now());
create table public.page_events(site_id text,visitor_id text,created_at timestamptz,page_type text,is_preview boolean default false);
grant all on all tables in schema public to authenticated;
grant insert on public.contact_messages,public.removal_requests,public.promo_orders to anon;
`);
for (const table of [
  "creators",
  "contact_messages",
  "removal_requests",
  "promo_orders",
  "page_events",
]) {
  await db.exec(
    `alter table public.${table} enable row level security; create policy admin on public.${table} for all to authenticated using (public.has_role(auth.uid(),'admin')) with check(public.has_role(auth.uid(),'admin'));`,
  );
}
for (const table of ["contact_messages", "removal_requests", "promo_orders"])
  await db.exec(
    `create policy intake on public.${table} for insert to anon,authenticated with check(true);`,
  );
await db.exec(
  readFileSync(
    new URL(
      "../supabase/migrations/20261011133510_ux_workflows_and_website_visitors.sql",
      import.meta.url,
    ),
    "utf8",
  ),
);
await db.exec(
  `set role authenticated; set test.uid='00000000-0000-0000-0000-000000000001';`,
);
const msg = (
  await db.query(
    `insert into contact_messages(site_id,name,email,message,kind,submission) values ('at','Creator','test@example.invalid','About this creator','submission','{"handle":"ux-test","bio":"A neutral biography"}') returning id`,
  )
).rows[0].id;
const create = () =>
  db.query(`select admin_convert_submission($1,'ux-test') as id`, [msg]);
const cid = (await create()).rows[0].id;
assert.equal((await create()).rows[0].id, cid, "conversion is idempotent");
assert.equal(
  (await db.query("select is_visible from creators where id=$1", [cid])).rows[0]
    .is_visible,
  false,
);
await db.query("update creators set is_visible=true where id=$1", [cid]);
const removal = (
  await db.query(
    `insert into removal_requests(site_id) values ('at') returning id`,
  )
).rows[0].id;
await db.query(
  `select admin_resolve_removal($1,$2,'hidden','Verified ownership request')`,
  [removal, cid],
);
assert.equal(
  (await db.query("select is_visible from creators where id=$1", [cid])).rows[0]
    .is_visible,
  false,
);
assert.equal(
  (
    await db.query("select handled from removal_requests where id=$1", [
      removal,
    ])
  ).rows[0].handled,
  true,
);
await db.query(
  `insert into page_events values ('at','a','2026-10-10 12:00Z','home',false),('at','a','2026-10-10 13:00Z','creator',false),('at','b','2026-10-10 14:00Z','home',false),('at','bot','2026-10-10 15:00Z','home',true),('de','a','2026-10-10 15:00Z','home',false)`,
);
const sums = (
  await db.query(
    `select * from analytics_page_summary('2026-10-10','2026-10-11',true,'at')`,
  )
).rows[0];
assert.equal(Number(sums.page_views), 3);
assert.equal(Number(sums.unique_visitors), 2);
const series = (
  await db.query(
    `select * from analytics_website_series('2026-10-09','2026-10-11',true,'at','day','UTC')`,
  )
).rows;
assert.equal(
  series.length,
  2,
  "exclusive end must not create an extra empty interval",
);
assert.equal(Number(series[0].visitors), 0);
assert.equal(Number(series[1].visitors), 2);
const order = (
  await db.query(
    `insert into promo_orders(site_id,name,email,package,price_eur,status) values('at','Buyer','test@example.invalid','starter',99,'new') returning id`,
  )
).rows[0].id;
await assert.rejects(
  () => db.query(`update promo_orders set status='live' where id=$1`, [order]),
  /delivery|payment/,
);
await db.query(`update promo_orders set status='paid' where id=$1`, [order]);
await assert.rejects(
  () =>
    db.query(
      `select admin_complete_promotion($1,$2,'https://example.invalid/profile',now(),now()+interval '30 days','Reviewed one site placement')`,
      [order, cid],
    ),
  /published/,
);
await db.query("update creators set is_visible=true where id=$1", [cid]);
await db.query(
  `select admin_complete_promotion($1,$2,'https://example.invalid/profile',now(),now()+interval '30 days','Reviewed one site placement')`,
  [order, cid],
);
assert.equal(
  (await db.query("select status from promo_orders where id=$1", [order]))
    .rows[0].status,
  "live",
);
assert.ok(
  Number(
    (await db.query("select count(*) as count from admin_workflow_events"))
      .rows[0].count,
  ) >= 4,
);
await db.exec(`set test.uid='00000000-0000-0000-0000-000000000002'`);
await assert.rejects(() => create(), /admin role/);
await assert.rejects(
  () =>
    db.query(
      `select * from analytics_website_series('2026-10-09','2026-10-11')`,
    ),
  /admin role/,
);
await db.exec("reset role; set role anon;");
await assert.rejects(() => create(), /permission denied/);
await assert.rejects(
  () =>
    db.query(
      `insert into contact_messages(site_id,name,email,message,workflow_status) values('at','Bad','bad@example.invalid','test','archived')`,
    ),
  /row-level security/,
);
console.log(
  "PASS: migration, idempotent hidden drafts, atomic removals, delivery validation, audit history, visitor deduplication/preview exclusion/zero intervals, non-admin and anonymous protections.",
);
await db.close();
