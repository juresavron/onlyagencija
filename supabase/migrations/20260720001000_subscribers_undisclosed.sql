-- Subscriber counts are optional: creators often don't disclose them.
-- Convention: empty string = not disclosed — the public site hides the
-- stat instead of showing a fake "0". The old default of '0' is migrated;
-- a literal zero was never a real disclosed count.
alter table public.creators alter column subscribers set default '';

update public.creators
set subscribers = ''
where btrim(subscribers) in ('0', '');

comment on column public.creators.subscribers is
  'Human-readable count like "12.4k" or "1.2M"; empty string = not disclosed (stat hidden on the public site).';
