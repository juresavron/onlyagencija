-- Page-level traffic events (homepage, listings, static pages).
--
-- creator_events cannot carry these: its creator_id is NOT NULL, and every row
-- there is by definition about one creator. A homepage visit has no creator,
-- so until now the only measurable traffic was profile views and outbound
-- clicks — the directory could not answer "how many people landed on the site
-- at all", which is also the denominator every funnel question needs.
--
-- Same enrichment columns as creator_events, populated by the same edge
-- function (origin -> site, geo, source attribution, bot + preview filtering),
-- so the two tables aggregate together and mean the same thing.

create table if not exists public.page_events (
  id uuid primary key default gen_random_uuid(),
  site_id text not null,
  -- Internal (English) route path, NOT the tenant's localized slug: '/creators'
  -- for every tenant, so one query aggregates across all 20 domains. Localized
  -- paths would fragment the same page into 16 different strings.
  path text not null,
  -- Coarse bucket for grouping; 'home' is the one this table was added for.
  page_type text not null,
  visitor_id text not null default '',
  event_id uuid,
  referrer text,
  user_agent text,
  country text,
  country_name text,
  city text,
  source text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  landing_path text,
  is_preview boolean not null default false,
  created_at timestamptz not null default now()
);

-- The admin panel always filters by site + a time range, and usually also by
-- is_preview. Matching the access pattern keeps the range scans index-only.
create index if not exists page_events_site_created_idx
  on public.page_events (site_id, created_at desc);
create index if not exists page_events_site_type_created_idx
  on public.page_events (site_id, page_type, created_at desc);
create index if not exists page_events_created_idx
  on public.page_events (created_at desc);
-- Unique-visitor counts group by visitor within a window.
create index if not exists page_events_site_visitor_idx
  on public.page_events (site_id, visitor_id);

alter table public.page_events enable row level security;

-- Mirrors creator_events exactly: admins read and delete; nobody inserts
-- through RLS. The edge function writes with the service-role key, which
-- bypasses RLS — so there is deliberately no INSERT policy, and the anon key
-- cannot forge traffic.
drop policy if exists "Admins can view page events" on public.page_events;
create policy "Admins can view page events"
  on public.page_events for select
  to authenticated
  using (has_role(auth.uid(), 'admin'::app_role));

drop policy if exists "Admins can delete page events" on public.page_events;
create policy "Admins can delete page events"
  on public.page_events for delete
  to authenticated
  using (has_role(auth.uid(), 'admin'::app_role));

comment on table public.page_events is
  'Page-level traffic (homepage/listings/static). Creator-scoped events live in creator_events.';
comment on column public.page_events.path is
  'Internal English route path, not the tenant-localized slug.';
