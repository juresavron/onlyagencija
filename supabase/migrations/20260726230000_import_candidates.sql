-- Staging area for scraped/imported creator candidates (Apify and anything
-- later), reviewed by a human before anything reaches `creators`.
--
-- The review step is NOT optional politeness. Every site states in its hero
-- and in its llms.txt — the summary AI assistants quote — that "every profile
-- is reviewed manually before it is published". A direct scrape-to-publish
-- pipeline would make that claim false on 19 domains simultaneously, and it is
-- the claim that separates this network from the scraped-content directories
-- it competes with. So imports land here, and only an explicit approval writes
-- a `creators` row.
--
-- Two more reasons a staging table beats inserting straight into `creators`:
--
--  * The network-wide unique indexes on profile_url/handle reject a creator
--    already listed on ANOTHER country's site. Discovering that as a failed
--    insert mid-batch is useless; the review UI needs to say "already on
--    nederlandfans" BEFORE the operator spends time on the row.
--  * `creators` has a dozen NOT NULL columns (city, bio_long, description,
--    cover, subscribers, …) that a scrape does not supply. Staging keeps the
--    raw record intact and lets the operator fill the gaps.

create table if not exists public.import_candidates (
  id uuid primary key default gen_random_uuid(),

  -- Provenance, so a bad batch can be found and dropped wholesale.
  source text not null default 'apify',
  source_run_id text,
  source_dataset_id text,

  -- Normalized identity. external_key is the dedupe handle for the source.
  external_key text not null,
  handle text,
  name text,
  profile_url text,
  avatar_url text,
  bio text,
  location_raw text,
  instagram text,
  tiktok text,
  twitter text,
  fansly text,
  subscribers_raw text,
  likes_raw text,
  price numeric,

  -- The untouched source record. Field mappings change as scrapers change;
  -- keeping the original means re-mapping never needs a re-scrape (and a
  -- re-scrape costs money per run).
  raw jsonb not null default '{}'::jsonb,

  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected', 'imported')),
  -- Country the operator assigns; null until reviewed.
  target_site_id text,
  -- Set once approved and written through to creators.
  created_creator_id uuid references public.creators (id) on delete set null,
  review_note text,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Re-running the same Apify dataset must not duplicate the queue.
create unique index if not exists import_candidates_source_key_unique
  on public.import_candidates (source, external_key);

create index if not exists import_candidates_status_idx
  on public.import_candidates (status, created_at desc);
create index if not exists import_candidates_run_idx
  on public.import_candidates (source_run_id);

create trigger import_candidates_updated_at
  before update on public.import_candidates
  for each row execute function public.update_updated_at_column();

alter table public.import_candidates enable row level security;

-- Admins review; the edge function writes with the service role, which
-- bypasses RLS — so there is deliberately no anon-reachable policy.
drop policy if exists "Admins manage import candidates" on public.import_candidates;
create policy "Admins manage import candidates"
  on public.import_candidates for all
  to authenticated
  using (has_role(auth.uid(), 'admin'::app_role))
  with check (has_role(auth.uid(), 'admin'::app_role));

-- Collision report, computed at READ time rather than stamped at import time.
-- A candidate that was clean last week may collide today because the same
-- person was added to another country in the meantime; a stored flag would go
-- stale and the operator would hit the unique index anyway.
create or replace view public.import_candidates_review as
select
  ic.*,
  c.id       as collides_with_creator_id,
  c.site_id  as collides_with_site_id,
  c.name     as collides_with_name
from public.import_candidates ic
left join lateral (
  select c.id, c.site_id, c.name
  from public.creators c
  where c.is_managed = false
    and (
      (coalesce(ic.handle, '') <> ''
        and lower(trim(c.handle)) = lower(trim(ic.handle)))
      or (coalesce(ic.profile_url, '') <> ''
        and lower(trim(c.profile_url)) = lower(trim(ic.profile_url)))
    )
  limit 1
) c on true;

comment on table public.import_candidates is
  'Scraped creator candidates awaiting manual review. Nothing here is public; approval writes a hidden creators row.';
