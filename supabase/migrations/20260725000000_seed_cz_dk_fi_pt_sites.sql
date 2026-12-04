-- Register the last four pre-live tenants — Czechia, Denmark, Finland,
-- Portugal — in the database so the admin panel can see and manage them.
--
-- They already exist as tenants in code (src/tenants/{cz,dk,fi,pt}.ts, all
-- `live: false`) but were never seeded into `sites`. The admin site switcher
-- lists countries straight from this table, so without a row here the operator
-- could neither select nor edit them — unlike every other country, including
-- the other pre-live one (rs), which is already seeded.
--
-- is_live mirrors each tenant's code `live` flag (all false: the edge serves a
-- 503 coming-soon page until the code flag flips — see applyPreLiveGate). This
-- keeps the code-live ↔ db-is_live invariant intact. Starter categories mirror
-- the network's 12-item set, provisionally localized; a native reviewer refines
-- the labels in the admin taxonomy editor before each launch. Creator languages
-- (CS/DA/FI/PT) join the global languages lookup so the creator form offers
-- them. All inserts are idempotent (on conflict do nothing).

insert into public.sites (id, domain, name, is_live) values
  ('cz', 'ceskofans.com',    'ČeskoFans',    false),
  ('dk', 'danmarkfans.com',  'DanmarkFans',  false),
  ('fi', 'suomifans.com',    'SuomiFans',    false),
  ('pt', 'portugalfans.com', 'PortugalFans', false)
on conflict (id) do nothing;

insert into public.languages (code, label, sort_order) values
  ('CS', 'Čeština',    100),
  ('DA', 'Dansk',      110),
  ('FI', 'Suomi',      120),
  ('PT', 'Português',  130)
on conflict (code) do nothing;

-- Starter categories (sort_order 0–11, matching the current network set).
insert into public.categories (site_id, label, sort_order) values
  ('cz', 'Fitness', 0), ('cz', 'Solo', 1), ('cz', 'Lifestyle', 2),
  ('cz', 'Bikini', 3), ('cz', 'Cestování', 4), ('cz', 'Roleplay', 5),
  ('cz', 'Chat', 6), ('cz', 'GFE', 7), ('cz', 'Cosplay', 8),
  ('cz', 'Glamour', 9), ('cz', 'Studio', 10), ('cz', 'Pár', 11),

  ('dk', 'Fitness', 0), ('dk', 'Solo', 1), ('dk', 'Lifestyle', 2),
  ('dk', 'Bikini', 3), ('dk', 'Rejser', 4), ('dk', 'Roleplay', 5),
  ('dk', 'Chat', 6), ('dk', 'GFE', 7), ('dk', 'Cosplay', 8),
  ('dk', 'Glamour', 9), ('dk', 'Studio', 10), ('dk', 'Par', 11),

  ('fi', 'Fitness', 0), ('fi', 'Solo', 1), ('fi', 'Lifestyle', 2),
  ('fi', 'Bikini', 3), ('fi', 'Matkailu', 4), ('fi', 'Roleplay', 5),
  ('fi', 'Chat', 6), ('fi', 'GFE', 7), ('fi', 'Cosplay', 8),
  ('fi', 'Glamour', 9), ('fi', 'Studio', 10), ('fi', 'Pari', 11),

  ('pt', 'Fitness', 0), ('pt', 'Solo', 1), ('pt', 'Estilo de vida', 2),
  ('pt', 'Bikini', 3), ('pt', 'Viagens', 4), ('pt', 'Roleplay', 5),
  ('pt', 'Chat', 6), ('pt', 'GFE', 7), ('pt', 'Cosplay', 8),
  ('pt', 'Glamour', 9), ('pt', 'Estúdio', 10), ('pt', 'Casal', 11)
on conflict (site_id, label) do nothing;
