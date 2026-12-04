-- Floor the audience as well as the engagement: at least 10 subscribers.
--
-- Unlike min_likes this one is ALSO an actor input (its Filters panel offers
-- Min Subscribers, Max Subscribers and Max Likes - but no Min Likes), so it is
-- sent with the run and the scraper stops returning the rejects. Apify bills
-- per returned result, so a filter the actor can apply is money not spent.
--
-- The local check in import-apify stays regardless. The actor deciding not to
-- honour an input is not a hypothetical here: every row from the first run came
-- back with subscribers = 0 and likes = 0, so nothing in the payload can be
-- assumed to be populated just because the field exists.

alter table public.import_sources
  alter column min_subscribers set default 10;

-- Existing sources were created before the floor existed and carry NULL.
update public.import_sources
   set min_subscribers = 10
 where min_subscribers is null;

comment on column public.import_sources.min_subscribers is
  'Minimum OnlyFans subscribers. Sent to the actor as minSubscribers AND re-checked locally after fetch. NULL disables the check.';
