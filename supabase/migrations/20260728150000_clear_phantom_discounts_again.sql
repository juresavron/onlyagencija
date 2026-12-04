-- Same normalization as creator_stat_hygiene, re-run: three rows created
-- TODAY (be/mariskax-vip, se/shaped-by-this, se/puma-swede) carry
-- price_full = price again, because the admin PriceFields component
-- materialised the pair whenever the Discount field was touched at 0%.
-- The component is fixed in the same change; this clears what it already wrote.
update public.creators set price_full = null
 where price_full is not null and price_full = price;
