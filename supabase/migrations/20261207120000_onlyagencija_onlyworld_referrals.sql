-- Add one broad referral category. No raw referrers, identifiers, event rows,
-- application fields, new grants or changes to the 12-month retention policy.
-- Apply to the dedicated Onlyagencija project before publishing the collector.
begin;
alter table public.onlyagencija_analytics_daily
  drop constraint onlyagencija_analytics_daily_source_check;
alter table public.onlyagencija_analytics_daily
  add constraint onlyagencija_analytics_daily_source_check check (
    source = any(array[
      'direct','internal','onlyworld','google','bing','duckduckgo',
      'instagram','facebook','tiktok','youtube','x','telegram','reddit','other'
    ])
  );
commit;
