-- Credit the live-activity banner for the OnlyFans clicks it sets up.
--
-- The banner already records both of its own targets: the card body as
-- link_type 'profile' + placement 'activity_toast' (20260731160000), and its
-- own CTA as link_type 'onlyfans' + placement 'activity_toast'. What was
-- missing is the path that actually converts most often — banner → profile
-- page → the profile's own subscribe CTA. That third click landed as
-- placement 'hero_cta' / 'sticky_cta' / 'cover' with nothing tying it back,
-- so the banner looked like it produced profile visits and no revenue, and
-- the numbers said to turn it off.
--
-- `assist` is the surface that SET UP the click, kept separate from
-- `placement`, which stays the button actually pressed. Two dimensions, two
-- columns: "clicked the hero CTA, sent there by the banner" is one row that
-- answers both questions, and every existing placement query keeps working
-- untouched.
--
-- Closed set, like link_type and placement. Only the banner assists today;
-- the client resolves it from a session-scoped, creator-scoped, TTL'd note it
-- writes when the banner navigates, so it cannot be spoofed into crediting a
-- creator the visitor never saw promoted.
alter table public.creator_events
  add column if not exists assist text;

alter table public.creator_events
  drop constraint if exists creator_events_assist_check;

alter table public.creator_events
  add constraint creator_events_assist_check
  check (assist is null or assist in ('activity_toast'));

comment on column public.creator_events.assist is
  'Surface that set up this click (e.g. activity_toast), as opposed to placement, which is the control actually clicked.';

-- Assisted clicks are a small slice of a large table and are always read
-- alongside a date range, so a partial index is the cheap way to keep the
-- "what did the banner earn" query off a sequential scan.
create index if not exists creator_events_assist_idx
  on public.creator_events (assist, created_at desc)
  where assist is not null;
