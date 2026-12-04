-- Single taxonomy: fold tags into categories.
--
-- Tags never had a public surface of their own (they were only invisible
-- search keywords on the directory), and the per-site tag option lists
-- largely duplicated the category lists — so every creator was classified
-- twice by hand. Categories are now the one classification.
--
-- The tags table and creators.tags column are kept (empty) so the currently
-- deployed frontend keeps working; a follow-up migration drops them once the
-- frontend that no longer reads them is live.

-- 1) Append each creator's tag labels to its categories (case-insensitive
--    dedupe, tag order preserved after existing categories), then clear tags.
update public.creators c
set categories = c.categories || coalesce(
      (select array_agg(u.t order by u.ord)
         from unnest(c.tags) with ordinality as u(t, ord)
        where not exists (
                select 1 from unnest(c.categories) as e(label)
                 where lower(e.label) = lower(u.t))),
      '{}'),
    tags = '{}'
where c.tags <> '{}';

-- 2) Make sure every label used on a creator exists as a per-site category
--    option, so the admin picker never shows "(custom)" for merged labels.
with used as (
  select distinct cr.site_id, u.label
    from public.creators cr, unnest(cr.categories) as u(label)
),
missing as (
  select u.site_id, u.label,
         row_number() over (partition by u.site_id order by u.label) as rn
    from used u
   where not exists (
           select 1 from public.categories c
            where c.site_id = u.site_id and lower(c.label) = lower(u.label))
),
base as (
  select site_id, coalesce(max(sort_order), 0) as max_sort
    from public.categories group by site_id
)
insert into public.categories (site_id, label, sort_order)
select m.site_id, m.label, coalesce(b.max_sort, 0) + m.rn * 10
  from missing m
  left join base b on b.site_id = m.site_id;

-- 3) Retire the tag option lists.
delete from public.tags;

comment on table public.tags is
  'DEPRECATED 2026-07-19: merged into categories (single taxonomy). Kept empty for deploy compatibility; drop together with creators.tags once the frontend no longer references them.';
comment on column public.creators.tags is
  'DEPRECATED 2026-07-19: merged into categories; always empty. Drop after frontend deploy.';
