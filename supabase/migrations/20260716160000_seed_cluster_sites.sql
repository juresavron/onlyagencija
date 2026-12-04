-- Cluster expansion: register the German cluster (de/at/ch), Spain, Mexico
-- and the dormant Croatian tenant (all pre-live). Croatia's domain is a
-- placeholder until purchased; the live hrvatskafans property is a separate
-- repository/database and is unaffected. Starter taxonomies mirror the gr
-- set — labels are provisional and localized in the admin taxonomy editor
-- before each launch.

insert into public.sites (id, domain, name, is_live) values
  ('de', 'deutschland-fans.com', 'DeutschlandFans', false),
  ('at', 'austriafans.com', 'AustriaFans', false),
  ('ch', 'swissfans.com',   'SwissFans',   false),
  ('es', 'spainfans.com',   'SpainFans',   false),
  ('mx', 'mexico-fans.com',  'MexicoFans',  false),
  ('hr', 'croatiafans.com', 'CroatiaFans', false);

insert into public.languages (code, label, sort_order) values
  ('HR', 'Hrvatski', 90);

insert into public.tags (site_id, label, sort_order)
select s.id, t.label, t.sort_order
from (values
  ('Fitness', 10), ('Lifestyle', 20), ('Beach', 30), ('Model', 40),
  ('Alt', 50), ('Tattoo', 60), ('Travel', 70), ('GFE', 80),
  ('Cosplay', 90), ('Studio', 100), ('Yoga', 110), ('Couple', 120)
) as t(label, sort_order)
cross join (values ('de'), ('at'), ('ch'), ('es'), ('mx'), ('hr')) as s(id);

insert into public.categories (site_id, label, sort_order)
select s.id, c.label, c.sort_order
from (values
  ('Fitness', 10), ('Solo', 20), ('Lifestyle', 30), ('Bikini', 40),
  ('Travel', 50), ('Roleplay', 60), ('Chat', 70), ('GFE', 80),
  ('Cosplay', 90), ('Glamour', 100), ('Studio', 110), ('Couple', 120)
) as c(label, sort_order)
cross join (values ('de'), ('at'), ('ch'), ('es'), ('mx'), ('hr')) as s(id);
