-- Enforce the network's disjoint-roster invariant in the schema.
--
-- The policy has always existed, but only as prose in tenant files
-- (sct.ts/at.ts/ch.ts: "Keep the creator rosters DISJOINT … same-language
-- sibling sites are the network's highest doorway-classification risk").
-- Nothing stopped the same creator being inserted under two site_ids: the
-- table's only uniqueness was (site_id, slug), and the admin form checks slug
-- conflicts within the selected site only.
--
-- One creator therefore belongs to exactly ONE tenant, network-wide, keyed on
-- the two fields that identify a real person's OnlyFans account:
--   * profile_url — the canonical account URL
--   * handle      — the @name
-- Both are normalized (lower + trim) and skip empty values, so drafts without
-- a URL/handle yet are unaffected.
--
-- Verified before applying: zero violating rows existed across all 20 sites.
-- A legitimate cross-posting would now fail loudly at insert time, which is
-- the intended behaviour — it must be a deliberate, reviewed exception.

create unique index if not exists creators_profile_url_network_unique
  on public.creators (lower(trim(profile_url)))
  where coalesce(profile_url, '') <> '';

create unique index if not exists creators_handle_network_unique
  on public.creators (lower(trim(handle)))
  where coalesce(handle, '') <> '';
