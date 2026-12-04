-- Store creator handles WITHOUT the leading "@".
--
-- 335 of 336 rows carried it; exactly one did not, so the column was neither
-- consistently raw nor consistently sigil-prefixed. The "@" is presentation,
-- not data — which is already the convention everywhere else in this table:
-- the creator form asks for Instagram, TikTok and Telegram usernames
-- "without @", and only `handle` drifted.
--
-- The inconsistency was visible in three places, one of them public:
--
--  * schema.org Person emitted alternateName "@@anniecharlottefree" (seo.ts
--    prefixes "@" itself) and identifier "@anniecharlottefree". Both are wrong
--    and both are machine-readable — that node is what Google and AI crawlers
--    read to resolve a creator's OnlyFans account, and an identifier should
--    never carry the sigil.
--  * The admin creator-analytics header rendered "@@handle".
--  * The public profile and card rendered the raw column, so they looked
--    correct ONLY because the data was wrong in a compensating way. They are
--    updated in the same change to add the "@" themselves.
--
-- Verified before applying: stripping the prefix produces no duplicate under
-- the network-wide unique index on lower(trim(handle)) — no two creators
-- differ only by the "@".

update public.creators
   set handle = regexp_replace(handle, '^@+', '')
 where handle like '@%';
