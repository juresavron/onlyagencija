-- Daily counters only: no visitor/session/request identifiers, URLs, query
-- strings, IP addresses, user agents or application fields are recorded.
create table if not exists public.onlyagencija_analytics_daily (
  day date not null,
  site text not null check (site = any(array['global','argentina','spain','ukraine','romania','portugal','poland','greece','united-kingdom'])),
  market text not null check (market = any(array['global','argentina','spain','ukraine','romania','portugal','poland','greece','united-kingdom'])),
  page text not null check (page = any(array['home','services','approach','markets','apply','guides','insights','privacy','terms','guide:choose-agency','guide:fees','guide:contracts','guide:account-ownership','guide:starting-out','service:strategy','service:content','service:community','service:operations']) or (length(page) between 8 and 105 and page ~ '^blog:[a-z0-9]+(-[a-z0-9]+)*$')),
  source text not null check (source = any(array['direct','internal','google','bing','duckduckgo','instagram','facebook','tiktok','youtube','x','telegram','reddit','other'])),
  views bigint not null default 1 check (views > 0 and views <= 9007199254740991),
  first_seen_at timestamptz not null default statement_timestamp(),
  primary key (day,site,market,page,source),
  constraint onlyagencija_analytics_native_market check (site = 'global' or market = site)
);
alter table public.onlyagencija_analytics_daily enable row level security;
revoke all on public.onlyagencija_analytics_daily from public,anon,authenticated,service_role;
grant select,insert,update,delete on public.onlyagencija_analytics_daily to service_role;
comment on table public.onlyagencija_analytics_daily is 'Private anonymous daily counts; no raw events or identity data. Automatically removed after 12 months.';

create or replace function public.onlyagencija_record_pageview(p_site text,p_market text,p_page text,p_source text)
returns void language plpgsql security invoker set search_path = pg_catalog as $$
declare published_post boolean;
begin
  if p_page like 'blog:%' then
    if length(p_page) not between 8 and 105 or p_page !~ '^blog:[a-z0-9]+(-[a-z0-9]+)*$'
      or pg_catalog.to_regclass('public.onlyagencija_blog_posts') is null then
      raise exception 'Unregistered public article' using errcode = '22023';
    end if;
    -- Fixed SQL with bound values defers the CMS dependency until this branch
    -- runs. A fresh migration sequence can create the later CMS table safely.
    execute 'select exists(select 1 from public.onlyagencija_blog_posts where market=$1 and slug=$2 and published is not null and published_at <= $3 and published->>''market''=market and published->>''slug''=slug)'
      into published_post using p_market,pg_catalog.substr(p_page,6),statement_timestamp();
    if not published_post then raise exception 'Unregistered public article' using errcode = '22023'; end if;
  end if;
  -- Constraints reject all unregistered dimensions; no raw input is reflected.
  insert into public.onlyagencija_analytics_daily(day,site,market,page,source,views)
  values ((statement_timestamp() at time zone 'UTC')::date,p_site,p_market,p_page,p_source,1)
  on conflict (day,site,market,page,source) do update
    set views = public.onlyagencija_analytics_daily.views + 1;
end;
$$;
revoke all on function public.onlyagencija_record_pageview(text,text,text,text) from public,anon,authenticated;
grant execute on function public.onlyagencija_record_pageview(text,text,text,text) to service_role;

create or replace function public.onlyagencija_prune_analytics()
returns void language sql security invoker set search_path = pg_catalog as $$
  delete from public.onlyagencija_analytics_daily
  where day <= ((statement_timestamp() at time zone 'UTC')::date - interval '12 months')::date;
$$;
revoke all on function public.onlyagencija_prune_analytics() from public,anon,authenticated;
grant execute on function public.onlyagencija_prune_analytics() to service_role;

create or replace function public.onlyagencija_analytics_summary(p_days integer default 7,p_market text default null,p_site text default null)
returns jsonb language plpgsql stable security invoker set search_path = pg_catalog as $$
declare
  today date := (statement_timestamp() at time zone 'UTC')::date;
  first_day date;
  result jsonb;
begin
  if p_days is null or p_days not in (7,30,90)
    or (p_market is not null and p_market <> all(array['argentina','spain','ukraine','romania','portugal','poland','greece','united-kingdom']))
    or (p_site is not null and p_site <> all(array['global','argentina','spain','ukraine','romania','portugal','poland','greece','united-kingdom'])) then
    raise exception 'Invalid analytics period or dimensions' using errcode = '22023';
  end if;
  first_day := today - (p_days - 1);
  with traffic as materialized (
    select * from public.onlyagencija_analytics_daily a
    where a.day between first_day and today
      and (p_market is null or a.market = p_market)
      and (p_site is null or a.site = p_site)
  ), applications as materialized (
    -- This is a count of retained records, not an invented lifetime total.
    select a.created_at,a.market from public.onlyagencija_applications a
    where a.created_at >= (first_day::timestamp at time zone 'UTC')
      and a.created_at <= statement_timestamp()
      and (p_market is null or a.market = p_market)
      and (p_site is null or p_site = 'global' or a.market = p_site)
  ), daily_traffic as (
    select day,sum(views) as views from traffic group by day
  ), daily_applications as (
    select (created_at at time zone 'UTC')::date as day,count(*) as applications from applications group by 1
  ), series as (
    select days.day::date as day,coalesce(t.views,0) as views,coalesce(a.applications,0) as applications
    from pg_catalog.generate_series(first_day::timestamp,today::timestamp,interval '1 day') days(day)
    left join daily_traffic t on t.day=days.day::date
    left join daily_applications a on a.day=days.day::date
  ), pages as (
    select page,sum(views) as views from traffic group by page order by views desc,page limit 20
  ), sources as (
    select source,sum(views) as views from traffic group by source order by views desc,source limit 20
  ), traffic_markets as (
    select market,sum(views) as views from traffic group by market
  ), application_markets as (
    select market,count(*) as applications from applications group by market
  ), markets as (
    select coalesce(t.market,a.market) as market,coalesce(t.views,0) as views,coalesce(a.applications,0) as applications
    from traffic_markets t full join application_markets a on a.market=t.market
    order by views desc,applications desc,market
  )
  select pg_catalog.jsonb_build_object(
    'from',first_day::timestamp at time zone 'UTC',
    'to',statement_timestamp(),
    'trafficStartedAt',(select min(first_seen_at) from public.onlyagencija_analytics_daily where (p_market is null or market=p_market) and (p_site is null or site=p_site)),
    'pageViews',coalesce((select sum(views) from traffic),0),
    'applications',(select count(*) from applications),
    'series',(select coalesce(jsonb_agg(jsonb_build_object('day',day::text,'views',views,'applications',applications) order by day),'[]'::jsonb) from series),
    'pages',(select coalesce(jsonb_agg(jsonb_build_object('page',page,'views',views) order by views desc,page),'[]'::jsonb) from pages),
    'sources',(select coalesce(jsonb_agg(jsonb_build_object('source',source,'views',views) order by views desc,source),'[]'::jsonb) from sources),
    'markets',(select coalesce(jsonb_agg(jsonb_build_object('market',market,'views',views,'applications',applications) order by views desc,applications desc,market),'[]'::jsonb) from markets)
  ) into result;
  return result;
end;
$$;
revoke all on function public.onlyagencija_analytics_summary(integer,text,text) from public,anon,authenticated;
grant execute on function public.onlyagencija_analytics_summary(integer,text,text) to service_role;
