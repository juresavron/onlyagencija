-- Managed creators: the same real person listed on every country site.
--
-- These are creators the operator represents, and they must look like any
-- other listing — no badge, no separate module, no special route. So they are
-- NOT a new entity: a managed creator is an ordinary `creators` row per site,
-- carrying that country's own name/description/bio/categories/city. Every
-- existing surface (cards, profile page, sitemap, schema.org, city and
-- category pages, search) then works on them unchanged, which is exactly what
-- "looks like any other model" has to mean.
--
-- The only thing standing in the way was the network-wide disjoint-roster
-- invariant, so this narrows it rather than removing it.

alter table public.creators
  add column if not exists is_managed boolean not null default false;

comment on column public.creators.is_managed is
  'Operator-represented creator: exempt from the network-wide disjoint-roster '
  'indexes so the same person can be listed per country, and always trending.';

-- The disjoint-roster indexes stay, but now exempt managed creators.
--
-- That invariant exists because "same-language sibling sites are the network''s
-- highest doorway-classification risk" (see 20260725120000): gb/ie/sct share a
-- language, as do de/at/ch and es/mx, so an accidentally duplicated roster
-- across them is the network's worst-case SEO failure. Managed creators are a
-- DELIBERATE, reviewed exception with distinct per-country copy — everyone
-- else stays locked to exactly one site, and an accidental cross-post still
-- fails loudly at insert time.
drop index if exists creators_profile_url_network_unique;
drop index if exists creators_handle_network_unique;

create unique index creators_profile_url_network_unique
  on public.creators (lower(trim(profile_url)))
  where coalesce(profile_url, '') <> '' and is_managed = false;

create unique index creators_handle_network_unique
  on public.creators (lower(trim(handle)))
  where coalesce(handle, '') <> '' and is_managed = false;

-- Managed rows are still unique per site: the same person must not be listed
-- twice on ONE country site, which would be a straightforward duplicate.
create unique index if not exists creators_managed_handle_per_site_unique
  on public.creators (site_id, lower(trim(handle)))
  where coalesce(handle, '') <> '' and is_managed = true;

create index if not exists creators_is_managed_idx
  on public.creators (is_managed) where is_managed = true;

-- ---------------------------------------------------------------------------
-- Trending: managed creators always qualify.
--
-- Identical to the original except for the `c.is_managed or` term. Note this
-- makes `trending` no longer a pure engagement signal — see the copy audit
-- below and /best, which ranks on subscribers/likes/trending, so a managed
-- creator will also surface there.
-- ---------------------------------------------------------------------------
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
      row_number() over (
        partition by site_id
        order by score desc, created_at desc, id
      ) as rn,
      least(6, greatest(3, ceil(count(*) over (partition by site_id) * 0.30)))::int
        as k
    from scored
  )
  update public.creators c
     set trending = (c.is_managed or r.rn <= r.k)
    from ranked r
   where c.id = r.id
     and c.trending is distinct from (c.is_managed or r.rn <= r.k);
$$;

revoke all on function public.refresh_trending() from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- Copy audit.
--
-- The whole reason this exception is safe is that each country gets genuinely
-- different copy. That is an intention, and intentions decay — the fast way to
-- publish a creator to 19 sites is to paste the same bio 19 times, which
-- rebuilds the exact duplicate-content cluster the disjoint-roster rule was
-- written to prevent, except now deliberately and at scale.
--
-- This reports any managed creator whose description/bio/bio_long is
-- byte-identical across two or more sites, so the admin can surface it instead
-- of nobody noticing until rankings move.
-- ---------------------------------------------------------------------------
create or replace function public.managed_copy_audit()
returns table(
  handle text,
  field text,
  sites text[],
  duplicate_count int,
  sample text
)
language plpgsql stable security definer set search_path = public
as $$
begin
  perform public.assert_admin();
  return query
  with m as (
    select
      lower(trim(c.handle)) as h,
      c.site_id,
      nullif(trim(c.description), '') as description,
      nullif(trim(c.bio), '')         as bio,
      nullif(trim(c.bio_long), '')    as bio_long
    from public.creators c
    where c.is_managed and c.is_visible
  ),
  dup as (
    select m.h, 'description'::text as f, m.description as v,
           array_agg(m.site_id order by m.site_id) as s
      from m where m.description is not null
     group by m.h, m.description having count(*) > 1
    union all
    select m.h, 'bio'::text, m.bio, array_agg(m.site_id order by m.site_id)
      from m where m.bio is not null
     group by m.h, m.bio having count(*) > 1
    union all
    select m.h, 'bio_long'::text, m.bio_long, array_agg(m.site_id order by m.site_id)
      from m where m.bio_long is not null
     group by m.h, m.bio_long having count(*) > 1
  )
  select dup.h, dup.f, dup.s, array_length(dup.s, 1), left(dup.v, 160)
    from dup
   order by array_length(dup.s, 1) desc, dup.h, dup.f;
end;
$$;

revoke execute on function public.managed_copy_audit() from public, anon;

-- Reflect the new rule immediately.
select public.refresh_trending();
