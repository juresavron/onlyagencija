-- Unify creator city values onto the curated local-script registry.
--
-- Creator rows were entered with ENGLISH city names/slugs while
-- src/tenants/cities.ts holds the local form. useCities() merges the registry
-- with creator-derived cities keyed by SLUG, so the two spellings never
-- collided: every affected tenant listed the same city twice, with the real
-- creators on the English entry and the indexable registry page empty
-- (GreeceFans showed both "Athens" and "Αθήνα").
--
-- The convention, now enforced by an admin picker instead of free text:
--   * city_slug — Latin-ASCII transliteration, immutable, matches cities.ts
--   * city      — local language and script ("Αθήνα", not "Athens")
--
-- The legacy slugs 301 to these canonical ones (src/tenants/city-aliases.ts),
-- deployed BEFORE this migration runs so no indexed URL 404s.

-- Slug + name corrections -----------------------------------------------
update public.creators set city = 'Αθήνα',            city_slug = 'athina'            where site_id = 'gr' and city_slug = 'athens';
update public.creators set city = 'Köln',             city_slug = 'koln'              where site_id = 'de' and city_slug = 'cologne';
update public.creators set city = 'Wien',             city_slug = 'wien'              where site_id = 'at' and city_slug = 'vienna';
update public.creators set city = 'Praha',            city_slug = 'praha'             where site_id = 'cz' and city_slug = 'prague';
update public.creators set city = 'Roma',             city_slug = 'roma'              where site_id = 'it' and city_slug = 'rome';
update public.creators set city = 'Milano',           city_slug = 'milano'            where site_id = 'it' and city_slug = 'milan';
update public.creators set city = 'Warszawa',         city_slug = 'warszawa'          where site_id = 'pl' and city_slug = 'warsaw';
update public.creators set city = 'Ciudad de México', city_slug = 'ciudad-de-mexico'  where site_id = 'mx' and city_slug = 'mexico-city';

-- Display-name only (slug already canonical) -----------------------------
update public.creators set city = 'Wrocław'    where site_id = 'pl' and city_slug = 'wroclaw'   and city <> 'Wrocław';
update public.creators set city = 'St. Gallen' where site_id = 'ch' and city_slug = 'st-gallen' and city <> 'St. Gallen';

-- Regions are not cities --------------------------------------------------
-- "England", "Yorkshire" and "Attiki" are regions that were sitting in the
-- city facet, generating thin region-shaped city pages and polluting the
-- city filter. They become nationwide/undisclosed (the existing sentinel:
-- city '-', empty slug) until a real city is known for each creator.
update public.creators set city = '-', city_slug = ''
 where (site_id = 'gb' and city_slug in ('england', 'yorkshire'))
    or (site_id = 'gr' and city_slug = 'attiki');
