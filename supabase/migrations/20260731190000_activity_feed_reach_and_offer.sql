-- Live-activity feed v5: network-wide clicks, a Featured fallback, and the
-- real offer on every card.
--
-- Three changes, all reach/honesty work — none of them invents anything:
--
-- 1. NETWORK-WIDE CLICKS. A managed creator is ONE person listed on many
--    country sites (see 20260726200000). Her real OnlyFans click on
--    deutschland-fans.com was invisible on her 16 other sites even though
--    "Someone headed to {name}'s OnlyFans" is equally true everywhere — the
--    copy has never claimed the click happened on THIS site, and the client
--    eyebrow is being changed from "Live on {site}" to plain "Live" in the
--    same release so no surface implies site-locality. Clicks now match the
--    person (normalized handle) across all her rows. Measured effect: click-
--    card availability was 23.5% of page views; this multiplies it.
--
-- 2. FEATURED FALLBACK. One row per managed creator, always emitted, carrying
--    ONLY static real facts (price, free trial, verified). The client ranks
--    it strictly below real activity and renders it with no live dot, no age,
--    no recency claim — an editorial recommendation, not a manufactured
--    event. This takes the promo surface from ~6 of 19 sites to all of them
--    without loosening a single honesty rule.
--
-- 3. THE REAL OFFER. price / free_trial / verified ride along on every row.
--    A stated price (€3.30/mo) is the strongest honest hook the network owns,
--    and it is exactly the disclosure consumer law prefers.
--
-- RETURNS TABLE changes shape, so this must DROP then CREATE (CREATE OR
-- REPLACE cannot change output columns).
drop function if exists public.live_activity(text);

create function public.live_activity(p_site_id text)
returns table (
  kind text,
  slug text,
  name text,
  image text,
  profile_url text,
  handle text,
  country text,
  minutes_ago integer,
  total integer,
  price numeric,
  free_trial boolean,
  verified boolean
)
language sql
stable
security definer
set search_path = public
as $$
  with roster as (
    select c.id, c.slug, c.name, c.image, c.profile_url, c.handle,
           c.subs_recent, c.price, c.free_trial, c.verified
    from public.creators c
    where c.site_id = p_site_id
      and c.is_visible
      and c.is_managed
  ),
  clicks as (
    -- The person's clicks across the WHOLE network: any creators row sharing
    -- the roster row's normalized handle (managed handles are normalized and
    -- unique per site; '' is the unset default and must never join).
    select
      r.slug, r.name, r.image, r.profile_url, r.handle,
      r.price, r.free_trial, r.verified, e.country,
      greatest(1, floor(extract(epoch from (now() - e.created_at)) / 60))::int
        as minutes_ago,
      e.created_at,
      row_number() over (
        partition by r.id order by e.created_at desc
      ) as rn
    from public.creator_events e
    join public.creators c2
      on c2.id = e.creator_id
     and c2.is_managed
    join roster r
      on lower(trim(r.handle)) = lower(trim(c2.handle))
     and coalesce(trim(r.handle), '') <> ''
    where e.event_type = 'click'
      and e.link_type = 'onlyfans'
      and e.is_preview = false
      and e.created_at > now() - interval '6 hours'
  )
  select kind, slug, name, image, profile_url, handle, country,
         minutes_ago, total, price, free_trial, verified
  from (
    select 'subscribed'::text as kind, r.slug, r.name, r.image, r.profile_url,
           r.handle, null::text as country, null::int as minutes_ago,
           r.subs_recent as total, r.price, r.free_trial, r.verified
    from roster r
    where r.subs_recent > 0
    union all
    select 'click', c.slug, c.name, c.image, c.profile_url,
           c.handle, c.country, c.minutes_ago, null::int,
           c.price, c.free_trial, c.verified
    from (
      select * from clicks where rn <= 2 order by created_at desc limit 8
    ) c
    union all
    -- Always present, ranked last client-side: static real facts only.
    select 'featured', r.slug, r.name, r.image, r.profile_url,
           r.handle, null::text, null::int, null::int,
           r.price, r.free_trial, r.verified
    from roster r
  ) feed;
$$;

revoke all on function public.live_activity(text) from public;
grant execute on function public.live_activity(text) to anon, authenticated;
