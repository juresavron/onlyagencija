-- Operator-reported new-subscriber counts for managed creators, and the
-- 'subscribed' activity card they drive.
--
-- WHY THIS EXISTS. The live-activity feed only ever shows things the platform
-- can observe, and OnlyFans gives it no subscription data — no API, no
-- webhook, no postback. So a "someone subscribed" card cannot come from this
-- system's own telemetry. It CAN come from the operator, who represents these
-- creators and can read the real number off each creator's OnlyFans
-- dashboard. That is what this column is: a figure a human states, not one
-- the app invents.
--
-- WHAT KEEPS IT HONEST. The card shows while the count is > 0 and persists
-- until the operator changes it, so the copy states the count with NO
-- timeframe ("4 people subscribed to Lara") — a claim that stays true for as
-- long as those subscriptions really happened. It deliberately does NOT say
-- "today", which a persisted number would eventually falsify. Setting the
-- count to 0 turns the card off. subs_recent_at is trigger-stamped on every
-- change as the audit trail for where a displayed number came from.
alter table public.creators
  add column if not exists subs_recent integer not null default 0,
  add column if not exists subs_recent_at timestamptz;

alter table public.creators
  drop constraint if exists creators_subs_recent_sane;
-- A sanity ceiling, not a business rule: a typo'd 99999 on a card would be
-- self-evidently false and is worse than showing nothing.
alter table public.creators
  add constraint creators_subs_recent_sane
  check (subs_recent >= 0 and subs_recent <= 10000);

comment on column public.creators.subs_recent is
  'New subscribers reported by the operator from the '
  'creator''s OnlyFans dashboard. Drives the ''subscribed'' live-activity '
  'card. Must be a REAL figure — see the migration header.';
comment on column public.creators.subs_recent_at is
  'When subs_recent was last set (trigger-stamped). Shown in the admin panel '
  'as "last updated" and kept as the audit trail for a displayed number.';

-- Stamp the reporting time automatically, so the audit trail does not depend
-- on the admin UI remembering to send a second field.
create or replace function public.stamp_subs_recent()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    if new.subs_recent > 0 then new.subs_recent_at = now(); end if;
  elsif new.subs_recent is distinct from old.subs_recent then
    new.subs_recent_at = now();
  end if;
  return new;
end;
$$;

drop trigger if exists creators_stamp_subs_recent on public.creators;
create trigger creators_stamp_subs_recent
  before insert or update on public.creators
  for each row execute function public.stamp_subs_recent();

-- ---------------------------------------------------------------------------
-- live_activity gains the 'subscribed' kind, ranked ahead of clicks.
--
-- It carries no minutes_ago: it is an operator-reported total, not a
-- timestamped event, so the card shows no relative age. Inventing a minute
-- for it would be exactly the kind of false precision this feed avoids.
-- ---------------------------------------------------------------------------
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
           c.subs_recent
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
  select kind, slug, name, image, profile_url, handle, country,
         minutes_ago, total
  from (
    select 'subscribed'::text as kind, r.slug, r.name, r.image, r.profile_url,
           r.handle, null::text as country, null::int as minutes_ago,
           r.subs_recent as total
    from roster r
    where r.subs_recent > 0
    union all
    select 'click', c.slug, c.name, c.image, c.profile_url,
           c.handle, c.country, c.minutes_ago, null::int
    from (
      select * from clicks where rn <= 2 order by created_at desc limit 8
    ) c
  ) feed;
$$;

revoke all on function public.live_activity(text) from public;
grant execute on function public.live_activity(text) to anon, authenticated;
