-- Give "request removal" its own analytics link_type so it is cleanly
-- separated from "report" in the events feed, filters and breakdowns (both
-- previously collapsed into link_type='report'). Additive widening of the
-- existing check — all historical rows already satisfy it.
alter table public.creator_events
  drop constraint creator_events_link_type_check;
alter table public.creator_events
  add constraint creator_events_link_type_check
  check (
    link_type = any (
      array['onlyfans', 'instagram', 'tiktok', 'telegram', 'share', 'report', 'removal']
    )
  );
