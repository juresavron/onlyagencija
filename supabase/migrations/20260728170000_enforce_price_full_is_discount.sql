-- End the phantom-discount class at the database layer.
--
-- price_full = price stores a discount the profile refuses to draw (the
-- strike-through needs price_full > price) and the data gate rejects. It has
-- now been cleaned three times in one day: the original four rows, three more
-- added through the admin form's Discount-at-0% materialization, and sixteen
-- more tonight — some created AFTER the form fix deployed, because a
-- single-page admin tab opened before the deploy keeps running the old
-- JavaScript until it is refreshed. A code fix cannot reach an open tab; a
-- constraint reaches every writer there will ever be.
--
-- The check allows NULL ("no discount", what every fixed path writes) and
-- strictly-greater pairs (a real discount). An equal or inverted pair now
-- fails the INSERT/UPDATE loudly, which the admin surfaces via
-- humanizePgError — the correct behavior for a stale tab, and a refresh
-- clears it.
update public.creators set price_full = null
 where price_full is not null and price_full <= price;

alter table public.creators add constraint creators_price_full_is_discount
  check (price_full is null or price_full > price);
