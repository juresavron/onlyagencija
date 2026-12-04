-- Denmark city normalization, before the DanmarkFans launch.
--
-- Two problems, both of which would have shipped a broken city experience:
--
-- 1. Three creators were entered with the ENGLISH city name "Copenhagen"
--    (slug "copenhagen") while the curated registry in src/tenants/cities.ts
--    uses the Danish "København" (slug "kobenhavn"). useCities() merges the
--    registry and the creator rows by SLUG, so the two spellings never
--    collide — the site would have listed the capital TWICE, with all three
--    creators on the non-indexable "copenhagen" page and the registry's
--    "kobenhavn" page sitting empty. This is exactly the failure documented
--    in src/tenants/city-aliases.ts (GreeceFans showing both "Athens" and
--    "Αθήνα"), caught here before launch rather than after.
--
-- 2. "Hovedstaden" is a REGION (the Capital Region of Denmark), not a city.
--    It would have generated a city page for an administrative area. It is
--    NOT rewritten to København: the region contains Helsingør, Hillerød and
--    others, so assigning a city would invent precision the data does not
--    have. It becomes undisclosed ('-' / '', the same sentinel the other 16
--    Danish rows use and which isUndisclosedCity() renders as "Undisclosed"),
--    to be set properly from the admin city picker.
--
-- No entry is added to CITY_SLUG_ALIASES: that map exists to 301 slugs that
-- were live long enough to be crawled, and danmarkfans.com has never served
-- a page (live:false, edge-gated). Adding one would contradict its own
-- "do not add new entries for newly-entered cities" contract.

update public.creators
   set city = 'København', city_slug = 'kobenhavn'
 where site_id = 'dk' and city_slug = 'copenhagen';

update public.creators
   set city = '-', city_slug = ''
 where site_id = 'dk' and city_slug = 'hovedstaden';
