-- Real, engagement-driven "trending" — replaces the hand-set boolean toggle.
--
-- The public site and admin keep reading the same `creators.trending` boolean;
-- it is simply COMPUTED now instead of curated. A scheduled job ranks each
-- site's visible creators by recent engagement (7-day, non-preview views plus
-- clicks weighted 3x) and marks the top slice as trending. Sites with little or
-- no traffic fall back to recency (newest first) so every site still surfaces a
-- sensible trending set rather than an empty homepage section.
--
-- Slice size: 30% of a site's visible roster, clamped to [3, 6] — small enough
-- to stay meaningful, always enough to fill the homepage's 4-card row.

create or replace function public.refresh_trending()
returns void
language sql
security definer
set search_path = public
as $$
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
      -- engagement first; recency breaks ties (and orders zero-traffic sites)
      row_number() over (
        partition by site_id
        order by score desc, created_at desc, id
      ) as rn,
      least(6, greatest(3, ceil(count(*) over (partition by site_id) * 0.30)))::int
        as k
    from scored
  )
  update public.creators c
     set trending = (r.rn <= r.k)
    from ranked r
   where c.id = r.id
     and c.trending is distinct from (r.rn <= r.k);
$$;

-- Only the scheduler (owner) runs this — never the anon/admin API surface.
revoke all on function public.refresh_trending() from public, anon, authenticated;

-- Recompute hourly (minute 7, off the top-of-hour rush). Idempotent by name.
select cron.schedule(
  'refresh-trending-hourly',
  '7 * * * *',
  $$select public.refresh_trending()$$
);

-- Populate immediately so the flag reflects real engagement right away.
select public.refresh_trending();
