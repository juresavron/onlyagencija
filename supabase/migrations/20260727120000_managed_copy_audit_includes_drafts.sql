-- managed_copy_audit(): report on unpublished rows too.
--
-- The audit existed to catch the failure the managed-creator exception is one
-- bad afternoon away from: the same bio pasted across sibling sites, rebuilding
-- the duplicate-content cluster the disjoint-roster rule was written to prevent
-- (see 20260726200000). But it filtered on `c.is_visible`, so it could only
-- ever report copy that was ALREADY LIVE.
--
-- That is precisely backwards. The wizard creates every row hidden and defers
-- publishing to the managed list, so the whole window in which the warning is
-- cheap to act on — before anything is indexed — was the window the audit was
-- blind to. The operator got told about duplicate copy only once search engines
-- could already see it.
--
-- Dropping the filter makes the banner a pre-publish review instead of a
-- post-mortem. Everything else about the function is unchanged.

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
    where c.is_managed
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
