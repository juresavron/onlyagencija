-- refresh_trending: let k scale down on a small roster.
--
-- The k expression was `least(6, greatest(3, ceil(count(*) * 0.30)))`. The
-- greatest(3, ...) floor was written for normal-sized rosters, where it never
-- binds — but on Bosnia's 4 creators it forces k=3, and with the `is_managed`
-- disjunct that badges the ENTIRE visible roster as trending. Croatia sits at
-- 4 of 9 (44%) for the same reason. Every other live site lands in the intended
-- 28-38% band.
--
-- The user-visible damage is worse than the ratio suggests: the homepage builds
-- its "fresh" row by excluding trending slugs and then refilling from them
-- (src/routes/index.tsx), so when everything is trending the same cards render
-- twice under two different headings.
--
-- floor() with a floor of 1 keeps the band roughly 22-30% everywhere:
--   4 creators  -> 1 (was 3)      9 -> 2 (was 3)      14 -> 4 (was 5)
--   18          -> 5 (was 6)     20 -> 6            21 -> 6
--
-- The `c.is_managed` disjunct is deliberately left alone: a managed creator is
-- always trending by product definition (see src/routes/admin.managed.tsx), so
-- Bosnia still shows its managed profile. That is a choice, not a side effect.
create or replace function public.refresh_trending()
returns void
language sql
security definer
set search_path to 'public'
as $function$
  with scored as (
    select
      c.id,
      c.site_id,
      c.created_at,
      coalesce(sum(case when e.event_type = 'view'  then 1 else 0 end), 0)
        + 3 * coalesce(sum(case when e.event_type = 'click' then 1 else 0 end), 0)
        as score
    from public.creators c
    left join public.creator_events e
      on e.creator_id = c.id
     and e.is_preview = false
     and e.created_at > now() - interval '7 days'
    where c.is_visible
    group by c.id, c.site_id, c.created_at
  ),
  ranked as (
    select
      id,
      row_number() over (
        partition by site_id
        order by score desc, created_at desc, id
      ) as rn,
      least(6, greatest(1, floor(count(*) over (partition by site_id) * 0.30)))::int
        as k
    from scored
  )
  update public.creators c
     set trending = (c.is_managed or r.rn <= r.k)
    from ranked r
   where c.id = r.id
     and c.trending is distinct from (c.is_managed or r.rn <= r.k);
$function$;

select public.refresh_trending();
