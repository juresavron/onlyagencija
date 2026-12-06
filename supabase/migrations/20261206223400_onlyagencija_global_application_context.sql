-- Direct applications have international context; localized pages retain their
-- validated origin. This does not limit where the agency can support a creator.
-- Only expand the existing value constraint. Keep data, NOT NULL, RLS, grants,
-- private photo storage, retention and review/audit triggers unchanged.
begin;

alter table public.onlyagencija_applications
  drop constraint onlyagencija_applications_market_allowed;

alter table public.onlyagencija_applications
  add constraint onlyagencija_applications_market_allowed
  check (market in (
    'argentina', 'spain', 'ukraine', 'romania',
    'portugal', 'poland', 'greece', 'united-kingdom', 'global'
  ));

commit;
