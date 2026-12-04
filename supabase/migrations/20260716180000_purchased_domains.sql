-- The owner purchased the real domains for five tenants; they differ from the
-- provisional placeholders. Site ids are the stable anchor and never change —
-- only domain (CORS / host matching) and display name move.
--   es: spainfans.com   -> espanolafans.com  (EspañolaFans)
--   it: italyfans.com   -> italiafans.com    (ItaliaFans)
--   at: austriafans.com -> osterreichfans.com (ÖsterreichFans)
--   ch: swissfans.com   -> schweizfans.com   (SchweizFans)
--   gb: ukfans.com      -> uk-fans.com       (UKFans)

update public.sites set domain = 'espanolafans.com',  name = 'EspañolaFans'   where id = 'es';
update public.sites set domain = 'italiafans.com',    name = 'ItaliaFans'     where id = 'it';
update public.sites set domain = 'osterreichfans.com', name = 'ÖsterreichFans' where id = 'at';
update public.sites set domain = 'schweizfans.com',   name = 'SchweizFans'    where id = 'ch';
update public.sites set domain = 'uk-fans.com',       name = 'UKFans'         where id = 'gb';
