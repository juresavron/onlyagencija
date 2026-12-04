-- One floor, not two: minimum subscribers.
--
-- min_likes went in an hour earlier and comes straight back out. Two thresholds
-- on the same population are not twice the filter - they are two numbers to
-- keep in agreement, and a candidate rejected by one of them looks identical in
-- the queue to one rejected by the other. Subscribers is also the threshold the
-- actor can apply itself (its Filters panel has Min Subscribers; there is no
-- Min Likes), so keeping that one means the scraper stops returning the rejects
-- and Apify stops billing for them.
--
-- `import_candidates.likes_count` stays. It is data - worth showing and sorting
-- by in review - and it was never the rule.

alter table public.import_sources drop column if exists min_likes;
