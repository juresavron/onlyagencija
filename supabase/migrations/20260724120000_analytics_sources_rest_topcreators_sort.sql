-- Analytics accuracy improvements.
--
-- 1. analytics_sources now returns rest_count — the sum of source views beyond
--    the top _limit — so the Traffic-sources "% of total" denominator reflects
--    ALL source traffic (mirrors analytics_countries). Return-type change, so
--    the function is dropped and recreated.
--
-- 2. analytics_top_creators now sorts server-side by a chosen metric (_sort in
--    views|unique|clicks|ctr, _dir in asc|desc), so the top-N reflects the
--    selected sort network-wide instead of re-sorting only the top-N-by-views
--    on the client. New params carry defaults (views/desc) so the currently
--    deployed worker, which omits them, keeps its existing behaviour.
--
-- Both are SECURITY DEFINER + assert_admin(), matching the originals.

-- ---------------------------------------------------------------------------
-- analytics_sources: add rest_count
-- ---------------------------------------------------------------------------
drop function if exists public.analytics_sources(timestamptz, timestamptz, uuid, boolean, int, text);
create function public.analytics_sources(
  _from timestamptz,
  _to timestamptz,
  _creator_id uuid default null,
  _hide_preview boolean default true,
  _limit int default 12,
  _site_id text default null
)
returns table(source text, views bigint, unique_views bigint, rest_count bigint)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  with rolled as (
    select
      coalesce(nullif(ce.source, ''), 'direct') as source,
      sum(1)::bigint as views,
      count(distinct ce.visitor_id)::bigint as unique_views
    from public.creator_events ce
    where ce.event_type = 'view'
      and ce.created_at >= _from and ce.created_at <= _to
      and (not _hide_preview or ce.is_preview = false)
      and (_creator_id is null or ce.creator_id = _creator_id)
      and (_site_id is null or ce.site_id = _site_id)
    group by 1
  ),
  ranked as (
    select r.source, r.views, r.unique_views,
           row_number() over (order by r.views desc) as rn
    from rolled r
  )
  select
    r.source, r.views, r.unique_views,
    coalesce((select sum(k.views) from ranked k where k.rn > greatest(_limit, 1)), 0)::bigint
  from ranked r
  where r.rn <= greatest(_limit, 1)
  order by r.views desc;
end;
$$;
revoke all on function public.analytics_sources(timestamptz, timestamptz, uuid, boolean, int, text) from public;
grant execute on function public.analytics_sources(timestamptz, timestamptz, uuid, boolean, int, text) to authenticated;

-- ---------------------------------------------------------------------------
-- analytics_top_creators: server-side sort
-- ---------------------------------------------------------------------------
drop function if exists public.analytics_top_creators(timestamptz, timestamptz, int, boolean, text);
create function public.analytics_top_creators(
  _from timestamptz,
  _to timestamptz,
  _limit int default 10,
  _hide_preview boolean default true,
  _site_id text default null,
  _sort text default 'views',
  _dir text default 'desc'
)
returns table(creator_id uuid, name text, slug text, image text, views bigint, unique_views bigint, clicks bigint, ctr int)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  with rolled as (
    select
      ce.creator_id,
      sum(case when ce.event_type = 'view' then 1 else 0 end)::bigint as views,
      count(distinct case when ce.event_type = 'view' then ce.visitor_id end)::bigint as unique_views,
      sum(case when ce.event_type = 'click' then 1 else 0 end)::bigint as clicks
    from public.creator_events ce
    where ce.created_at >= _from and ce.created_at <= _to
      and (not _hide_preview or ce.is_preview = false)
      and (_site_id is null or ce.site_id = _site_id)
    group by ce.creator_id
  ),
  scored as (
    select
      r.creator_id, c.name, c.slug, nullif(c.image, '') as image,
      r.views, r.unique_views, r.clicks,
      case when r.views > 0 then round((r.clicks::numeric / r.views) * 100)::int else 0 end as ctr
    from rolled r
    join public.creators c on c.id = r.creator_id
  )
  select s.creator_id, s.name, s.slug, s.image, s.views, s.unique_views, s.clicks, s.ctr
  from scored s
  order by
    case when _dir = 'asc' then
      case _sort
        when 'unique' then s.unique_views
        when 'clicks' then s.clicks
        when 'ctr'    then s.ctr::bigint
        else s.views
      end
    end asc nulls last,
    case when _dir <> 'asc' then
      case _sort
        when 'unique' then s.unique_views
        when 'clicks' then s.clicks
        when 'ctr'    then s.ctr::bigint
        else s.views
      end
    end desc nulls last,
    s.views desc, s.clicks desc
  limit greatest(_limit, 1);
end;
$$;
revoke all on function public.analytics_top_creators(timestamptz, timestamptz, int, boolean, text, text, text) from public;
grant execute on function public.analytics_top_creators(timestamptz, timestamptz, int, boolean, text, text, text) to authenticated;
