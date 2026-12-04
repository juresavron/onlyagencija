-- Register Norway, Sweden and Belgium in `sites` so the admin can manage them.
--
-- Same reasoning as the au/nz and cz/dk/fi/pt seeds: the tenants exist in code
-- (src/tenants/{no,se,be}.ts, all `live: false`) but the admin site switcher
-- reads countries from this table, so without a row the operator cannot select
-- them — and the roster has to be built before the launch gates can be met.
--
-- is_live mirrors each tenant's code `live` flag (all false: the edge serves
-- the 503 coming-soon page until the flag flips — applyPreLiveGate).
--
-- Domains are placeholders until purchased; nothing is routed in
-- wrangler.jsonc, because a custom_domain route for a zone this account does
-- not hold fails `wrangler deploy` outright (error 10082) and blocks deploys
-- for every live site.
--
-- Belgium is fr-BE — one country served in one language, Brussels and
-- Wallonia — so its categories are French. Flanders reads Dutch and would need
-- its own tenant; that is a deliberate half, not an oversight.
--
-- NO and SV join the languages lookup so the creator form offers them; FR
-- already exists, which is the point of Belgium reusing the French catalog.

insert into public.sites (id, domain, name, is_live) values
  ('no', 'norge-fans.com',    'NorgeFans',    false),
  ('se', 'sverige-fans.com',  'SverigeFans',  false),
  ('be', 'belgique-fans.com', 'BelgiqueFans', false)
on conflict (id) do nothing;

insert into public.languages (code, label, sort_order) values
  ('NO', 'Norsk',   140),
  ('SV', 'Svenska', 150)
on conflict (code) do nothing;

-- Starter categories mirroring the network's 12-item set, provisionally
-- localized; a native reviewer refines the labels in the admin taxonomy
-- editor before each launch.
insert into public.categories (site_id, label, sort_order) values
  ('no', 'Fitness', 10), ('no', 'Solo', 20), ('no', 'Livsstil', 30),
  ('no', 'Bikini', 40), ('no', 'Reise', 50), ('no', 'Rollespill', 60),
  ('no', 'Chat', 70), ('no', 'GFE', 80), ('no', 'Cosplay', 90),
  ('no', 'Glamour', 100), ('no', 'Studio', 110), ('no', 'Par', 120),

  ('se', 'Fitness', 10), ('se', 'Solo', 20), ('se', 'Livsstil', 30),
  ('se', 'Bikini', 40), ('se', 'Resor', 50), ('se', 'Rollspel', 60),
  ('se', 'Chatt', 70), ('se', 'GFE', 80), ('se', 'Cosplay', 90),
  ('se', 'Glamour', 100), ('se', 'Studio', 110), ('se', 'Par', 120),

  ('be', 'Fitness', 10), ('be', 'Solo', 20), ('be', 'Lifestyle', 30),
  ('be', 'Bikini', 40), ('be', 'Voyage', 50), ('be', 'Roleplay', 60),
  ('be', 'Chat', 70), ('be', 'GFE', 80), ('be', 'Cosplay', 90),
  ('be', 'Glamour', 100), ('be', 'Studio', 110), ('be', 'Couple', 120)
on conflict do nothing;
