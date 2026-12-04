-- Impression/dismiss telemetry for the live-activity card.
--
-- A SEPARATE table on purpose — impressions must NOT go into creator_events:
--   * its CHECK constrains event_type to ('view','click'),
--   * the trending score counts views + 3x clicks (20260723080000,
--     20260728120000) and would silently absorb toast impressions,
--   * every analytics RPC aggregates that table and would need exclusion
--     clauses forever.
-- One narrow table keeps the blast radius at zero.
--
-- Written ONLY by the track-event edge function (service role — bypasses
-- RLS), which applies the same origin allowlist, bot filter and preview drop
-- as creator_events rows. The browser never writes here directly; admins
-- read it.
--
-- What it answers (the two numbers every banner decision needs):
--   CTR   = activity_toast clicks in creator_events / impressions here
--   mute  = dismiss rows / impressions, and how fast (ms_visible)
--
-- Weekly digest (run in the SQL editor — at 40-140 impressions/day a
-- dashboard would be noise):
--   select site_id, kind,
--          count(*) filter (where event = 'impression') as impressions,
--          count(*) filter (where event = 'dismiss')    as dismissals,
--          round(avg(ms_visible) filter (where event = 'dismiss'))
--            as avg_ms_to_dismiss
--   from public.activity_impressions
--   where created_at > now() - interval '7 days'
--   group by 1, 2 order by impressions desc;
create table public.activity_impressions (
  id uuid primary key default gen_random_uuid(),
  site_id text not null references public.sites (id),
  creator_id uuid not null references public.creators (id) on delete cascade,
  kind text not null check (kind in ('click', 'subscribed', 'featured')),
  event text not null check (event in ('impression', 'dismiss')),
  visitor_id text not null default '',
  -- dismiss rows only: how long the card was on screen before the X.
  ms_visible integer check (ms_visible is null or ms_visible >= 0),
  created_at timestamptz not null default now()
);

alter table public.activity_impressions enable row level security;

-- No anon/authenticated INSERT policy: service_role bypasses RLS, and that is
-- the only writer (mirrors the creator_events lockdown, 20260721091000).
create policy "Admins can view impressions"
  on public.activity_impressions for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));

create index activity_impressions_site_created_idx
  on public.activity_impressions (site_id, created_at desc);
create index activity_impressions_kind_event_idx
  on public.activity_impressions (kind, event);
