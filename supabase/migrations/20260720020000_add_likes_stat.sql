-- Likes stat, same convention as subscribers: human-readable text like
-- "12.4k" / "1.2M", empty string = not disclosed / hidden on OnlyFans —
-- the public site hides the stat instead of showing a fake number.
alter table public.creators add column likes text not null default '';

comment on column public.creators.likes is
  'Human-readable count like "12.4k" or "1.2M"; empty string = not disclosed (stat hidden on the public site).';
