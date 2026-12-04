-- Sitemap-integrity guardrail: a VISIBLE creator's city_slug must be empty
-- (the intentional "undisclosed / nationwide" convention) or a clean
-- [a-z0-9-] slug. A space/Unicode city_slug would emit a malformed,
-- un-encoded <loc> into the sitemap and a broken /city/<slug> URL. Mirrors the
-- creators_visible_slug_valid constraint; drafts (is_visible=false) are exempt.
alter table public.creators
  add constraint creators_visible_city_slug_valid
  check (not is_visible or city_slug ~ '^[a-z0-9-]*$');
