-- Aggregations over page_events, so the admin dashboard can report site-wide
-- traffic (homepage included) alongside the creator-scoped numbers.
--
-- RPCs rather than client-side aggregation for the same reason the existing
-- analytics_* functions are: a 90-day range on a busy site is far too many
-- rows to ship to the browser just to COUNT them, and unique-visitor counts
-- are not summable — they have to be computed in one pass over the window.
--
-- Same contract as every other analytics function: security definer with a
-- pinned search_path, assert_admin() before any read, and execute revoked
-- from public/anon so only an authenticated admin can call them.

-- Site-wide totals for the KPI row. Homepage figures are returned alongside
-- the totals rather than as a separate call: the pair "page views" and "how
-- many of those were the homepage" is only meaningful read together, and one
-- pass over the window is cheaper than two.
create or replace function public.analytics_page_summary(
  _from timestamptz,
  _to timestamptz,
  _hide_preview boolean default true,
  _site_id text default null
)
returns table(
  page_views bigint,
  unique_visitors bigint,
  home_views bigint,
  home_unique bigint
)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  select
    count(*)::bigint,
    count(distinct pe.visitor_id)::bigint,
    coalesce(sum(case when pe.page_type = 'home' then 1 else 0 end), 0)::bigint,
    count(distinct case when pe.page_type = 'home' then pe.visitor_id end)::bigint
  from public.page_events pe
  where pe.created_at >= _from and pe.created_at <= _to
    and (not _hide_preview or pe.is_preview = false)
    and (_site_id is null or pe.site_id = _site_id);
end;
$$;

-- Which pages the traffic actually lands on. Grouped by page_type AND path so
-- the parameterised routes stay distinguishable ("/city/$city" is one row, not
-- one row per city) while still rolling up cleanly in the UI.
create or replace function public.analytics_page_breakdown(
  _from timestamptz,
  _to timestamptz,
  _hide_preview boolean default true,
  _site_id text default null,
  _limit int default 20
)
returns table(
  page_type text,
  path text,
  views bigint,
  unique_visitors bigint
)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  select
    pe.page_type,
    pe.path,
    count(*)::bigint as views,
    count(distinct pe.visitor_id)::bigint as unique_visitors
  from public.page_events pe
  where pe.created_at >= _from and pe.created_at <= _to
    and (not _hide_preview or pe.is_preview = false)
    and (_site_id is null or pe.site_id = _site_id)
  group by pe.page_type, pe.path
  order by count(*) desc
  limit greatest(_limit, 1);
end;
$$;

revoke execute on function
  public.analytics_page_summary(timestamptz, timestamptz, boolean, text)
  from public, anon;
revoke execute on function
  public.analytics_page_breakdown(timestamptz, timestamptz, boolean, text, int)
  from public, anon;
