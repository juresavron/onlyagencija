begin;

create function public.admin_creator_inventory(
  _site_id text,
  _query text,
  _filter text,
  _sort text,
  _direction text,
  _page integer
)
returns jsonb
language plpgsql
stable
security invoker
set search_path = public
as $$
declare
  page_size constant integer := 25;
  needle text := lower(btrim(coalesce(_query, '')));
begin
  perform public.assert_admin();

  return (
    with scoped as materialized (
      select id, name, handle, city, city_slug, price,
        verified, trending, free_trial, is_visible
      from public.creators
      where _site_id is null or site_id = _site_id
    ),
    summary as (
      select count(*) as total,
        count(*) filter (where verified) as verified,
        count(*) filter (where trending) as trending,
        count(*) filter (where free_trial) as free,
        count(*) filter (where not is_visible) as hidden,
        count(distinct city) filter (where city_slug <> '') as cities
      from scoped
    ),
    matches as materialized (
      select *
      from scoped
      where case _filter
        when 'verified' then verified
        when 'trending' then trending
        when 'free' then free_trial
        when 'hidden' then not is_visible
        else true
      end
      and (
        needle = '' or strpos(lower(name), needle) > 0
        or strpos(lower(handle), needle) > 0 or strpos(lower(city), needle) > 0
      )
    ),
    match_count as (
      select count(*) as total from matches
    ),
    page_keys as (
      select m.id, row_number() over page_order as position
      from matches m
      left join public.creator_stats s
        on _sort = 'views' and s.creator_id = m.id
      window page_order as (
        order by
          case when _sort = 'name' and _direction = 'asc' then lower(m.name) end,
          case when _sort = 'name' and _direction = 'desc' then lower(m.name) end desc,
          case when _sort = 'city' and _direction = 'asc' then lower(m.city) end,
          case when _sort = 'city' and _direction = 'desc' then lower(m.city) end desc,
          case when _sort = 'price' and _direction = 'asc' then m.price end,
          case when _sort = 'price' and _direction = 'desc' then m.price end desc,
          case when _sort = 'views' and _direction = 'asc' then coalesce(s.views, 0) end,
          case when _sort = 'views' and _direction = 'desc' then coalesce(s.views, 0) end desc,
          m.id
      )
      order by position
      limit page_size
      offset greatest(0, _page)::bigint * page_size
    ),
    page_rows as (
      select coalesce(
        jsonb_agg(
          jsonb_build_object(
            'creator', to_jsonb(c),
            'stats', (select to_jsonb(s) from public.creator_stats s where s.creator_id = p.id)
          )
          order by p.position
        ),
        '[]'::jsonb
      ) as rows
      from page_keys p
      join public.creators c on c.id = p.id
    )
    select jsonb_build_object(
      'rows', page_rows.rows,
      'total', match_count.total,
      'summary', to_jsonb(summary)
    )
    from page_rows, match_count, summary
  );
end;
$$;

revoke all on function public.admin_creator_inventory(text,text,text,text,text,integer) from public, anon;
grant execute on function public.admin_creator_inventory(text,text,text,text,text,integer) to authenticated;

commit;
