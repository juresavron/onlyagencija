-- A listed profile has to be worth clicking.
--
-- Zero likes on OnlyFans means one of three things: the account is brand new,
-- it is dormant, or it is not really a creator account at all. None of those
-- belong on a directory whose entire value is that its rosters are worth
-- browsing, so zero-likes candidates stop being importable.
--
-- WHY A STORED NUMBER
-- `likes_raw` is whatever the scraper emitted - "0" from this actor, but
-- "1.2K" / "3.4M" from anything that formats for humans. A threshold, a sort
-- and a filter all need a number, and parsing that string at every read is
-- three chances to parse it differently. The importer parses once on the way
-- in and stores the result.

alter table public.import_candidates
  add column if not exists likes_count int,
  add column if not exists subscribers_count int;

comment on column public.import_candidates.likes_count is
  'Parsed from likes_raw at import. NULL = the scraper reported nothing, which is treated the same as zero: not importable.';

-- Backfill only the unambiguous case. A value that is not a plain integer is
-- left NULL rather than guessed at, which reads downstream as "unknown" and
-- blocks import - the honest outcome for a row whose stats nobody can vouch
-- for. Re-ingesting the dataset fills it in properly.
update public.import_candidates
   set likes_count = case when likes_raw ~ '^[0-9]+$' then likes_raw::int end,
       subscribers_count =
         case when subscribers_raw ~ '^[0-9]+$' then subscribers_raw::int end
 where likes_count is null and subscribers_count is null;

-- Per-country threshold. The actor's published input schema offers maxLikes
-- but no minLikes, so this is OUR filter, applied to the fetched items before
-- they are staged - which is also why it belongs next to the other per-source
-- knobs rather than being hardcoded in the function.
alter table public.import_sources
  add column if not exists min_likes int not null default 1
    check (min_likes >= 0);

comment on column public.import_sources.min_likes is
  'Minimum OnlyFans likes for a scraped profile to be staged. 0 disables the check. Applied by import-apify after fetch; the actor has no minLikes input.';

-- Recreate the review view with the parsed counts. It lists columns
-- explicitly, so new ones do not appear on their own.
drop view if exists public.import_candidates_review;
create view public.import_candidates_review
with (security_invoker = true)
as
select
  ic.id,
  ic.source,
  ic.source_run_id,
  ic.source_dataset_id,
  ic.external_key,
  ic.handle,
  ic.name,
  ic.profile_url,
  ic.avatar_url,
  ic.bio,
  ic.location_raw,
  ic.instagram,
  ic.tiktok,
  ic.twitter,
  ic.fansly,
  ic.subscribers_raw,
  ic.likes_raw,
  ic.likes_count,
  ic.subscribers_count,
  ic.price,
  ic.raw,
  ic.status,
  ic.target_site_id,
  ic.created_creator_id,
  ic.review_note,
  ic.created_at,
  ic.updated_at,
  c.id   as collides_with_creator_id,
  c.site_id as collides_with_site_id,
  c.name as collides_with_name
from public.import_candidates ic
left join lateral (
  select c_1.id, c_1.site_id, c_1.name
    from public.creators c_1
   where c_1.is_managed = false
     and (
       (coalesce(ic.handle, '') <> '' and lower(trim(c_1.handle)) = lower(trim(ic.handle)))
       or
       (coalesce(ic.profile_url, '') <> '' and lower(trim(c_1.profile_url)) = lower(trim(ic.profile_url)))
     )
   limit 1
) c on true;
