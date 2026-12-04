-- A dated edition preserves the selection while profile visibility stays live.
create table public.weekly_creator_editions (
  site_id text not null references public.sites (id),
  week_start date not null check (extract(isodow from week_start) = 7),
  published_at timestamptz not null,
  creator_ids uuid[] not null check (cardinality(creator_ids) between 3 and 5),
  recorded_likes bigint[] not null,
  primary key (site_id, week_start),
  check (cardinality(creator_ids) = cardinality(recorded_likes))
);

alter table public.weekly_creator_editions enable row level security;
revoke all on public.weekly_creator_editions from public, anon, authenticated;

-- Use the same eligibility at publication and on every read of an old edition.
create view public.weekly_creator_candidates as
select
  c.id,
  c.site_id,
  c.slug,
  c.name,
  c.handle,
  case
    when btrim(c.likes) ~* '^[0-9]{1,9}(\.[0-9]{1,3})?[km]?$' then
      round(regexp_replace(btrim(c.likes), '[km]$', '', 'i')::numeric *
        case right(lower(btrim(c.likes)), 1)
          when 'k' then 1000
          when 'm' then 1000000
          else 1
        end)::bigint
  end as likes
from public.creators c
join public.sites s on s.id = c.site_id and s.is_live
where c.site_id in ('it', 'hr', 'ch', 'de')
  and c.is_visible
  and c.age >= 18
  and c.slug ~ '^[a-z0-9]+([_-][a-z0-9]+)*$'
  and nullif(btrim(c.name), '') is not null
  and c.handle ~ '^[a-zA-Z0-9_.]+$'
  and c.profile_url ~* '^https://(www[.])?onlyfans[.]com/[a-z0-9_.]+/?$'
  and lower(c.handle) = lower(regexp_replace(trim(trailing '/' from c.profile_url), '^.*/', ''));

revoke all on public.weekly_creator_candidates from public, anon, authenticated;

create function public.publish_weekly_creator_editions()
returns integer
language sql
set search_path = ''
as $$
  with publication as (
    select now() as published_at,
      date_trunc('week', (now() at time zone 'UTC') + interval '1 day')::date - 1 as week_start
  ),
  last_featured as (
    select e.site_id, featured.creator_id, max(e.week_start) as featured_on
    from public.weekly_creator_editions e
    cross join lateral unnest(e.creator_ids) featured(creator_id)
    cross join publication p
    where e.week_start < p.week_start
    group by e.site_id, featured.creator_id
  ),
  unique_accounts as (
    select distinct on (c.site_id, lower(c.handle)) c.*, f.featured_on
    from public.weekly_creator_candidates c
    left join last_featured f on f.site_id = c.site_id and f.creator_id = c.id
    order by c.site_id, lower(c.handle), c.likes desc nulls last, c.id
  ),
  ranked as (
    select c.*,
      row_number() over (partition by c.site_id
        order by c.featured_on asc nulls first, c.likes desc nulls last, lower(c.handle), c.id) as pick
    from unique_accounts c
  ),
  selections as (
    select site_id, array_agg(id order by pick) as creator_ids, array_agg(likes order by pick) as recorded_likes
    from ranked
    where pick <= 5
    group by site_id
    having count(*) >= 3
  ),
  inserted as (
    insert into public.weekly_creator_editions (site_id, week_start, published_at, creator_ids, recorded_likes)
    select s.site_id, p.week_start, p.published_at, s.creator_ids, s.recorded_likes
    from selections s
    cross join publication p
    where not exists (
      select 1 from public.weekly_creator_editions previous
      where previous.site_id = s.site_id
        and previous.week_start = (
          select max(e.week_start)
          from public.weekly_creator_editions e
          where e.site_id = s.site_id and e.week_start < p.week_start
        )
        and previous.creator_ids @> s.creator_ids
        and s.creator_ids @> previous.creator_ids
    )
    on conflict (site_id, week_start) do nothing
    returning 1
  )
  select count(*)::integer from inserted;
$$;

revoke all on function public.publish_weekly_creator_editions() from public, anon, authenticated, service_role;

create function public.get_weekly_creator_profiles(p_site_id text, p_week_start date default null)
returns table (week_start date, published_at timestamptz, slug text, name text, handle text, recorded_likes bigint)
language sql
stable
set search_path = ''
as $$
  with editions as (
    select e.*
    from public.weekly_creator_editions e
    where e.site_id = p_site_id
      and (p_week_start is null or e.week_start = p_week_start)
      and e.published_at <= now()
    order by e.week_start desc
    limit 52
  )
  select e.week_start, e.published_at, c.slug, c.name, c.handle, featured.likes
  from editions e
  cross join lateral unnest(e.creator_ids, e.recorded_likes) with ordinality featured(creator_id, likes, pick)
  join public.weekly_creator_candidates c on c.site_id = e.site_id and c.id = featured.creator_id
  order by e.week_start desc, featured.pick;
$$;

revoke all on function public.get_weekly_creator_profiles(text, date) from public, anon, authenticated;
grant select on public.weekly_creator_editions, public.weekly_creator_candidates to service_role;
grant execute on function public.get_weekly_creator_profiles(text, date) to service_role;
