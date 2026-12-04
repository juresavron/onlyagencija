-- Creator data hygiene: stat formatting, phantom discounts, one contradictory
-- managed profile, and two missing language rows.

-- 1. Stat suffixes are rendered verbatim on the card, so casing is visible.
--    Six rows carried a lowercase "k" ("182.1k", "50.2k", "33.5k"), one of them
--    on the same row as an uppercase sibling ("13.3K" likes / "8.3k" subs).
--    Ranking is unaffected (format.ts lowercases before parsing) — this is
--    purely what the visitor reads. Deliberately NOT filtered on is_visible, so
--    pre-live Serbia is clean before it launches.
update public.creators
   set likes = upper(likes)
 where likes ~ '[0-9][km]$';
update public.creators
   set subscribers = upper(subscribers)
 where subscribers ~ '[0-9][km]$';

-- 2. price_full = price asserts a discount the UI then refuses to draw: the
--    strike-through only renders when price_full > price. NULL is the honest
--    "no discount" value and is what the creator form writes.
update public.creators
   set price_full = null
 where price_full is not null
   and price_full = price;

-- 3. The managed profile `lara` (ba + hr, same profile_url).
--
--    likes was "8.8" — the only fractional stat string in the network, printed
--    next to siblings reading "2.1K" and "16.3K". It is almost certainly meant
--    to be "8.8K", but guessing publishes an invented follower count about a
--    real person, so it is blanked instead: blank hides the stat (the creator
--    form documents exactly this), which removes the wrong claim without
--    inventing a replacement. Set the true figure in the admin.
update public.creators
   set likes = ''
 where is_managed
   and likes ~ '^[0-9]+\.[0-9]+$';

--    The same person was listed with two different home cities: Banja Luka on
--    ba, Zagreb on hr. Only the Croatian row moves to nationwide/undisclosed,
--    NOT both: `lara` is the only creator in Banja Luka, so blanking both would
--    empty Bosnia's single city page and drop it from 1 curated city to 0.
--    Bosnian creator, Bosnian home city, listed nationwide on the Croatian
--    site — no longer a contradiction, and Zagreb keeps claudia-rivier.
update public.creators
   set city = '-', city_slug = ''
 where site_id = 'hr'
   and is_managed
   and city_slug = 'zagreb';

-- 4. NL and PL are carried by 18 and 20 visible creators but were missing from
--    the lookup, so the admin creator form could not offer them. Labels are
--    endonyms, matching every existing row.
insert into public.languages (code, label, sort_order) values
  ('NL', 'Nederlands', 160),
  ('PL', 'Polski',     170)
on conflict (code) do nothing;
