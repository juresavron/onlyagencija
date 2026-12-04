/**
 * Format a content pack's editorial `lastUpdated` ("2026-07") as a localized
 * month + year.
 *
 * Extracted from terms.tsx, which was the only route rendering it. /privacy and
 * /dmca showed no date at all on any of the 25 tenants, even though all three
 * bodies come from the same pack and carry the same `lastUpdated` — and a legal
 * page with no "last updated" line is the one thing readers look for to know
 * whether it still applies.
 *
 * The date is EDITORIAL: it comes from the pack and is bumped only when the
 * prose actually changes. It must never be derived from the clock, or every
 * deploy silently claims the terms were revised.
 */
import { formatLocalizedMonth } from "./localized-month";

export function formatContentMonth(lastUpdated: string, intl: string): string {
  return (
    // Editorial months are UTC, independent of the visitor's timezone.
    formatLocalizedMonth(new Date(`${lastUpdated}-01T00:00:00Z`), intl, "UTC")
      // Serbian/Croatian Intl output ends with its own ordinal period
      // ("jul 2026."); the catalog string supplies the sentence period, so
      // strip the locale's to avoid "jul 2026..". Living in one place is the
      // point of this helper — the same strip is now needed by three routes.
      .replace(/\.$/, "")
  );
}
