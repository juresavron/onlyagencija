/**
 * Roster arithmetic for managed creators.
 *
 * A managed creator is one `creators` row per country. The admin list rendered
 * those rows directly and left every judgement to the operator's eyes: which
 * countries are live, which are written but unpublished, which are still blank,
 * which do not exist yet. With twenty-five markets that is a scan, not a
 * glance — and the work it leads to is twenty-five individual Publish clicks.
 *
 * These functions turn the row list into the four facts the screen actually
 * needs, so the summary and the bulk actions are computed once, in one place,
 * and can be tested without rendering anything.
 */

export type ManagedRow = {
  id: string;
  site_id: string;
  handle: string;
  name: string;
  description: string;
  is_visible: boolean;
};

export type Person<R extends ManagedRow = ManagedRow> = {
  handle: string;
  rows: R[];
  visibleCount: number;
};

/**
 * Group rows into people by handle.
 *
 * Handles are matched case- and whitespace-insensitively because they are typed
 * by hand per country in the wizard: "@LenaB " and "lenab" are one woman, and
 * splitting her into two cards would show two half-populated rosters and offer
 * to add her to countries she is already on.
 */
export function groupByPerson<R extends ManagedRow>(
  rows: readonly R[],
): Person<R>[] {
  const m = new Map<string, R[]>();
  for (const r of rows) {
    const k = r.handle.toLowerCase().trim();
    m.set(k, [...(m.get(k) ?? []), r]);
  }
  return [...m.entries()].map(([handle, rs]) => ({
    handle,
    rows: rs,
    visibleCount: rs.filter((r) => r.is_visible).length,
  }));
}

export type RosterStatus<R extends ManagedRow = ManagedRow> = {
  /** Live on their country site. */
  published: R[];
  /** Hidden, but the copy is written — one click from live. */
  readyToPublish: R[];
  /** Hidden AND blank. Publishing these is what the copy gate prevents. */
  needsCopy: R[];
  /** Live tenants this person has no row on at all. */
  missingSites: string[];
};

/**
 * Split a person's roster into the states the operator can act on.
 *
 * The distinction that matters is between "hidden because nobody has published
 * it" and "hidden because it is empty". They look identical in a list of rows —
 * both just sit there greyed out — but the first is a bulk action and the
 * second is writing work. Conflating them is what makes a roster feel stuck.
 */
export function rosterStatus<R extends ManagedRow>(
  rows: readonly R[],
  liveSiteIds: readonly string[],
): RosterStatus<R> {
  const published: R[] = [];
  const readyToPublish: R[] = [];
  const needsCopy: R[] = [];
  for (const r of rows) {
    if (r.is_visible) published.push(r);
    else if (r.description.trim()) readyToPublish.push(r);
    else needsCopy.push(r);
  }
  const have = new Set(rows.map((r) => r.site_id));
  return {
    published,
    readyToPublish,
    needsCopy,
    missingSites: liveSiteIds.filter((s) => !have.has(s)),
  };
}

/**
 * One line describing where a person stands, in the order the operator acts:
 * what is live, what is one click away, what needs writing, what is missing.
 *
 * Zero-valued parts are omitted rather than printed as "0 need copy" — a
 * finished roster should read "live on 25 countries", not a list of zeroes with
 * one number in it.
 */
export function rosterSummary(s: RosterStatus): string {
  const parts: string[] = [];
  parts.push(
    s.published.length === 0
      ? "not published anywhere"
      : `${s.published.length} published`,
  );
  if (s.readyToPublish.length > 0)
    parts.push(`${s.readyToPublish.length} ready`);
  if (s.needsCopy.length > 0) parts.push(`${s.needsCopy.length} need copy`);
  if (s.missingSites.length > 0)
    parts.push(`${s.missingSites.length} not added`);
  return parts.join(" · ");
}

/* ------------------------------------------------------------------ *
 * The same four states, as something the screen can draw and filter by.
 * ------------------------------------------------------------------ */

export type RosterState = "published" | "ready" | "needsCopy" | "notAdded";

/**
 * The four states in the order the operator works through them, each with the
 * word the UI uses for it.
 *
 * Ordered, because it is drawn as one bar across a person's whole market list:
 * a segment that jumps position between people would make two rosters at the
 * same completeness look different. `notAdded` is last for the same reason it
 * is last in the summary — it is the only one that is not a row yet.
 */
export const ROSTER_STATES: readonly {
  key: RosterState;
  /** Chip / legend label. */
  label: string;
  /** Sentence fragment for the country list's empty state. */
  empty: string;
}[] = [
  { key: "published", label: "Live", empty: "no countries are live yet" },
  { key: "ready", label: "Ready", empty: "nothing is waiting to be published" },
  { key: "needsCopy", label: "Needs copy", empty: "every country has copy" },
  { key: "notAdded", label: "Not added", empty: "every country is added" },
];

export function rosterCounts(s: RosterStatus): Record<RosterState, number> {
  return {
    published: s.published.length,
    ready: s.readyToPublish.length,
    needsCopy: s.needsCopy.length,
    notAdded: s.missingSites.length,
  };
}

/**
 * The roster as proportions of the whole network, for a single stacked bar.
 *
 * Share is of every live market, not of the rows that exist — a person on three
 * of twenty-five countries with all three live is 12% done, and a meter that
 * called that "100%" would be telling the operator the opposite of the truth.
 * Empty states are dropped rather than emitted at 0%: a zero-width segment
 * still renders its 1px gap and border, so four of them turn a finished roster
 * into a bar with three seams in it.
 */
export function rosterMeter(
  s: RosterStatus,
): { key: RosterState; count: number; pct: number }[] {
  const counts = rosterCounts(s);
  const total = ROSTER_STATES.reduce((n, st) => n + counts[st.key], 0);
  if (total === 0) return [];
  return ROSTER_STATES.filter((st) => counts[st.key] > 0).map((st) => ({
    key: st.key,
    count: counts[st.key],
    pct: (counts[st.key] / total) * 100,
  }));
}

/**
 * The states worth offering as filters over a person's country rows.
 *
 * `notAdded` is never one: those are country codes, not rows, so filtering to
 * them would empty the list and show nothing to act on — "Add country" is the
 * action there. And when only ONE state has rows, there is nothing to narrow;
 * the chips would be a row of controls that all show the same list. A roster
 * that is entirely live — which is what a finished one looks like — should get
 * a clean list, not a filter bar with one button.
 */
export function rosterFilters(s: RosterStatus): RosterState[] {
  const counts = rosterCounts(s);
  const withRows = ROSTER_STATES.filter(
    (st) => st.key !== "notAdded" && counts[st.key] > 0,
  ).map((st) => st.key);
  return withRows.length > 1 ? withRows : [];
}

/** The rows behind one filter state (`notAdded` has none, by definition). */
export function rowsInState<R extends ManagedRow>(
  s: RosterStatus<R>,
  state: RosterState,
): R[] {
  if (state === "published") return s.published;
  if (state === "ready") return s.readyToPublish;
  if (state === "needsCopy") return s.needsCopy;
  return [];
}
