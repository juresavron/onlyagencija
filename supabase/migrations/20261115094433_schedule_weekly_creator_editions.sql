-- Cron runs in GMT on this project. Sunday at 08:00 UTC is 09:00 CET / 10:00 CEST.
create extension if not exists pg_cron;
select cron.schedule(
  'onlyworld-weekly-creator-editions',
  '0 8 * * 0',
  'select public.publish_weekly_creator_editions()'
);
