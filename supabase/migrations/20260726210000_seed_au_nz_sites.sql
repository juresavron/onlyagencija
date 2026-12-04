-- Register Australia and New Zealand in `sites` so the admin can manage them.
--
-- Same reasoning as the cz/dk/fi/pt seed: the tenants exist in code
-- (src/tenants/{au,nz}.ts, both `live: false`) but the admin site switcher
-- lists countries straight from this table, so without a row the operator can
-- neither select nor populate them — and a roster has to be built BEFORE the
-- launch gates can be met.
--
-- is_live mirrors each tenant's code `live` flag (both false: the edge serves
-- the 503 coming-soon page until the code flag flips — applyPreLiveGate).
-- These are the network's first non-European English markets, chosen on the
-- data: Canada and Australia are #2 and #3 worldwide in OnlyFans spend per
-- capita, and both reuse the existing `en` catalog, so the marginal build cost
-- is a content pack rather than a full translation.
--
-- Domains are placeholders until purchased — nothing is routed in
-- wrangler.jsonc, because a custom_domain route for a zone this account does
-- not hold fails `wrangler deploy` outright (error 10082) and blocks deploys
-- for every live site.
--
-- EN already exists in `languages`, so only the categories are new: the same
-- 12-item English set gb/ie/sct carry, in the same sort order.

insert into public.sites (id, domain, name, is_live) values
  ('au', 'australia-fans.com',  'AustraliaFans',  false),
  ('nz', 'newzealand-fans.com', 'NewZealandFans', false)
on conflict (id) do nothing;

insert into public.categories (site_id, label, sort_order) values
  ('au', 'Fitness', 10), ('au', 'Solo', 20), ('au', 'Lifestyle', 30),
  ('au', 'Bikini', 40), ('au', 'Travel', 50), ('au', 'Roleplay', 60),
  ('au', 'Chat', 70), ('au', 'GFE', 80), ('au', 'Cosplay', 90),
  ('au', 'Glamour', 100), ('au', 'Studio', 110), ('au', 'Couple', 120),

  ('nz', 'Fitness', 10), ('nz', 'Solo', 20), ('nz', 'Lifestyle', 30),
  ('nz', 'Bikini', 40), ('nz', 'Travel', 50), ('nz', 'Roleplay', 60),
  ('nz', 'Chat', 70), ('nz', 'GFE', 80), ('nz', 'Cosplay', 90),
  ('nz', 'Glamour', 100), ('nz', 'Studio', 110), ('nz', 'Couple', 120)
on conflict do nothing;
