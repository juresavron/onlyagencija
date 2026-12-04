-- Allow 'profile' as a creator_events.link_type.
--
-- The live-activity banner (LiveActivityToaster) has two clickable targets:
-- the OnlyFans CTA, already recorded as link_type 'onlyfans', and the card
-- body, which navigates to the creator's profile page. That second one was
-- unrecorded, so the widget's own analytics under-reported it entirely — the
-- profile traffic it drives was invisible.
--
-- 'profile' means INTERNAL navigation to a creator profile. Only the banner
-- reports it today (directory cards and grids stay untracked), which keeps it
-- a clean per-widget measure rather than a blurry site-wide one.
alter table public.creator_events
  drop constraint if exists creator_events_link_type_check;

alter table public.creator_events
  add constraint creator_events_link_type_check
  check (link_type in (
    'onlyfans', 'instagram', 'tiktok', 'telegram',
    'share', 'report', 'removal', 'profile'
  ));
