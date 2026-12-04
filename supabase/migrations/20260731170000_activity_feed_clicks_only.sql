-- Reduce the live-activity feed to ONE card type: a real outbound OnlyFans
-- click.
--
-- The feed used to carry four kinds. Three of them were weak and are gone:
--   * 'joined'      — "{name} is new here". A listing date is not activity;
--                     it sat under a LIVE eyebrow and gave no reason to act.
--   * 'view'        — "someone is checking out {name}'s profile". A view an
--                     hour ago is not a signal worth interrupting anyone for.
--   * 'views_today' — an aggregate, weaker than a single real intent event.
--
-- What remains is the strongest thing the network actually observes: a
-- visitor clicking through to the creator's OnlyFans. That is a genuine
-- intent-to-subscribe event, recorded with its real timestamp and the
-- visitor's country.
--
-- NOTE for whoever reads this next: the feed deliberately does NOT claim a
-- subscription completed. OnlyFans gives this platform no subscription data —
-- no API, no webhook, no postback — so "someone subscribed" would be an
-- invented purchase claim shown to consumers, which is a blacklisted unfair
-- commercial practice in the network's markets (EU UCPD Annex I / Omnibus).
-- The click is the last event we can honestly observe, and it is what the
-- copy describes.
--
-- Window: 6 hours, mirrored by MAX_EVENT_AGE_MIN in src/lib/activity-feed.ts.
-- The card labels ages coarsely ("Now" / "in the last hour" / "a few hours
-- ago") rather than counting minutes, and 6h is the point past which the last
-- of those stops being a fair description.
--
-- Consequence, deliberately accepted: a site with no outbound click in the
-- last 6h shows NOTHING. The widget's liveness is the traffic's liveness.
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
    select c.id, c.slug, c.name, c.image, c.profile_url, c.handle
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
      and e.created_at > now() - interval '6 hours'
  )
  select 'click'::text as kind, c.slug, c.name, c.image, c.profile_url,
         c.handle, c.country, c.minutes_ago, null::int as total
  from (
    select * from clicks where rn <= 2 order by created_at desc limit 8
  ) c;
$$;

revoke all on function public.live_activity(text) from public;
grant execute on function public.live_activity(text) to anon, authenticated;
