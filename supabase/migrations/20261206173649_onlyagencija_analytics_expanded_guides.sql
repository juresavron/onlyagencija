-- Expand only registered public guide keys. Keep the applied analytics
-- migration, stored counters, service grants, RLS and published-CMS guard intact.
begin;
alter table public.onlyagencija_analytics_daily
  drop constraint onlyagencija_analytics_daily_page_check;
alter table public.onlyagencija_analytics_daily
  add constraint onlyagencija_analytics_daily_page_check check (
    page = any(array[
      'home','services','approach','markets','apply','guides','insights','privacy','terms',
      'guide:paid-subscribers','guide:content-pricing','guide:paid-vs-free','guide:top-percentile','guide:legal-basics',
      'guide:choose-agency','guide:fees','guide:contracts','guide:account-ownership','guide:starting-out',
      'service:strategy','service:content','service:community','service:operations'
    ]) or (
      length(page) between 8 and 105 and page ~ '^blog:[a-z0-9]+(-[a-z0-9]+)*$'
    )
  );
commit;
