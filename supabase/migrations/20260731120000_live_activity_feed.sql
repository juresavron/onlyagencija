-- Live activity feed: the "happening now" toasts shown bottom-right on every
-- public page (see src/components/LiveActivityToaster.tsx).
--
-- Two rules shape this function:
--
-- 1. REAL EVENTS ONLY. Every row it returns is backed by something that
--    actually happened in creator_events (a real outbound OnlyFans click, a
--    real profile view) or in creators (a genuinely recent listing). The
--    network operates consumer sites across ~20 EU jurisdictions where
--    fabricated social-proof notifications ("X just subscribed") are a
--    blacklisted unfair commercial practice — so the feed never invents an
--    event, never invents a timestamp, and a site with no traffic shows no
--    toasts rather than fake ones. The widget's liveness is the traffic's
--    liveness.
--
-- 2. MANAGED CREATORS ONLY, decided HERE. Same doctrine as /best and the
--    similar-creators trio (see 20260726200000 and creators.functions.ts):
--    the feed is a promo surface for operator-represented creators, and that
--    placement decision must not be readable in the browser. The client
--    receives "recent activity" rows with no way to tell why these creators
--    are the ones featured; is_managed itself is never serialized.
--
-- Privacy: rows expose the visitor's ISO country code only (rendered as
-- "Someone from Austria…", localized client-side via Intl.DisplayNames) —
-- never the city, visitor_id, or anything finer. Counts are aggregates.
--
-- Row kinds:
--   click       — a real outbound OnlyFans click, ≤ 48h old (top 2/creator)
--   view        — a real profile view, ≤ 8h old (freshest 1 per creator)
--   views_today — today's (UTC) view count per creator, only when ≥ 5 so a
--                 quiet day is silence, not an embarrassing "1 person viewed"
--   joined      — creator listed within the last 14 days
create or replace function public.live_activity(p_site_id text)
returns table (
  kind text,
  slug text,
  name text,
  image text,
  profile_url text,
  handle text,
  country text,
  minutes_ago integer,
  total integer
)
language sql
stable
security definer
set search_path = public
as $$
  with roster as (
    select c.id, c.slug, c.name, c.image, c.profile_url, c.handle,
           c.created_at
    from public.creators c
    where c.site_id = p_site_id
      and c.is_visible
      and c.is_managed
  ),
  clicks as (
    select
      r.slug, r.name, r.image, r.profile_url, r.handle, e.country,
      greatest(1, floor(extract(epoch from (now() - e.created_at)) / 60))::int
        as minutes_ago,
      e.created_at,
      row_number() over (
        partition by e.creator_id order by e.created_at desc
      ) as rn
    from public.creator_events e
    join roster r on r.id = e.creator_id
    where e.event_type = 'click'
      and e.link_type = 'onlyfans'
      and e.is_preview = false
      and e.created_at > now() - interval '48 hours'
  ),
  views as (
    select
      r.slug, r.name, r.image, r.profile_url, r.handle, e.country,
      greatest(1, floor(extract(epoch from (now() - e.created_at)) / 60))::int
        as minutes_ago,
      e.created_at,
      row_number() over (
        partition by e.creator_id order by e.created_at desc
      ) as rn
    from public.creator_events e
    join roster r on r.id = e.creator_id
    where e.event_type = 'view'
      and e.is_preview = false
      and e.created_at > now() - interval '8 hours'
  )
  select kind, slug, name, image, profile_url, handle, country,
         minutes_ago, total
  from (
    select 'click' as kind, c.slug, c.name, c.image, c.profile_url,
           c.handle, c.country, c.minutes_ago, null::int as total,
           c.created_at
    from (select * from clicks where rn <= 2
          order by created_at desc limit 6) c
    union all
    select 'view', v.slug, v.name, v.image, v.profile_url, v.handle,
           v.country, v.minutes_ago, null::int, v.created_at
    from (select * from views where rn = 1
          order by created_at desc limit 6) v
    union all
    select 'views_today', t.slug, t.name, t.image, t.profile_url,
           t.handle, null, null::int, t.total, now()
    from (
      select r.slug, r.name, r.image, r.profile_url, r.handle,
             count(*)::int as total
      from public.creator_events e
      join roster r on r.id = e.creator_id
      where e.event_type = 'view'
        and e.is_preview = false
        and e.created_at >= date_trunc('day', now())
      group by r.slug, r.name, r.image, r.profile_url, r.handle
      having count(*) >= 5
      order by count(*) desc
      limit 4
    ) t
    union all
    select 'joined', j.slug, j.name, j.image, j.profile_url, j.handle,
           null, null::int, null::int, j.created_at
    from (
      select r.slug, r.name, r.image, r.profile_url, r.handle,
             r.created_at
      from roster r
      where r.created_at > now() - interval '14 days'
      order by r.created_at desc
      limit 3
    ) j
  ) feed;
$$;

-- Publicly callable on purpose: the widget renders for anonymous visitors,
-- and the function exposes only what those visitors' own browsing already
-- generates (coarse, aggregated, country-level). Explicit ACL so a future
-- default-privileges change can't silently break the feed or widen it.
revoke all on function public.live_activity(text) from public;
grant execute on function public.live_activity(text) to anon, authenticated;
