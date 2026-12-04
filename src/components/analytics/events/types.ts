import type { EventRow } from "@/lib/analytics";

/**
 * Row shape the event-feed UI renders. Structurally a looser {@link EventRow}:
 * the feed tolerates rows where creator / visitor / country_name are absent
 * (e.g. anonymized or partial payloads), so those fields are optional here.
 */
export type FeedEvent = Omit<
  EventRow,
  "creator_id" | "visitor_id" | "country_name"
> &
  Partial<Pick<EventRow, "creator_id" | "country_name">> & {
    visitor_id?: string | null;
  };

export type { CreatorMapEntry, SessionGroup } from "@/lib/analytics";
