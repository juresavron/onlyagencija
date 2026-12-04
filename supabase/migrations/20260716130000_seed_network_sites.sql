-- Register the next six network sites (all pre-live) plus the languages their
-- creators will need. Starter taxonomies mirror the gr set — labels are
-- provisional and localized in the admin taxonomy editor before each launch.

insert into public.sites (id, domain, name, is_live) values
  ('ba',  'bosniafans.com',   'BosniaFans',   false),
  ('rs',  'serbiafans.com',   'SerbiaFans',   false),
  ('it',  'italyfans.com',    'ItalyFans',    false),
  ('gb',  'ukfans.com',       'UKFans',       false),
  ('ie',  'irelandfans.com',  'IrelandFans',  false),
  ('sct', 'scotlandfans.com', 'ScotlandFans', false);

insert into public.languages (code, label, sort_order) values
  ('BS', 'Bosanski', 70),
  ('SR', 'Srpski', 80);

insert into public.tags (site_id, label, sort_order)
select s.id, t.label, t.sort_order
from (values
  ('Fitness', 10), ('Lifestyle', 20), ('Beach', 30), ('Model', 40),
  ('Alt', 50), ('Tattoo', 60), ('Travel', 70), ('GFE', 80),
  ('Cosplay', 90), ('Studio', 100), ('Yoga', 110), ('Couple', 120)
) as t(label, sort_order)
cross join (values ('ba'), ('rs'), ('it'), ('gb'), ('ie'), ('sct')) as s(id);

insert into public.categories (site_id, label, sort_order)
select s.id, c.label, c.sort_order
from (values
  ('Fitness', 10), ('Solo', 20), ('Lifestyle', 30), ('Bikini', 40),
  ('Travel', 50), ('Roleplay', 60), ('Chat', 70), ('GFE', 80),
  ('Cosplay', 90), ('Glamour', 100), ('Studio', 110), ('Couple', 120)
) as c(label, sort_order)
cross join (values ('ba'), ('rs'), ('it'), ('gb'), ('ie'), ('sct')) as s(id);
