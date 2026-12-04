-- Data-integrity guardrail for every current and future tenant.
--
-- A VISIBLE creator with an empty or non-[a-z0-9-] slug produces a broken
-- /creator/<slug> URL, a malformed sitemap entry and a broken ItemList
-- JSON-LD node — exactly the launch blocker found on the gr pilot
-- (slugify() of a stylized-Unicode name returned ''). The DB now rejects it
-- at the boundary, so no admin action, seed script or future country can
-- publish a creator that renders a dead link.
--
-- Drafts (is_visible = false) may still be saved with an empty slug — the
-- invariant applies at publish time, not at draft time, so the admin
-- "start hidden, fill in later" flow is unaffected.
alter table public.creators
  add constraint creators_visible_slug_valid
  check (not is_visible or slug ~ '^[a-z0-9-]+$');
