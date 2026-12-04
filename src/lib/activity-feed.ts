// Pure logic for the live-activity toasts (bottom-right, every public page).
// The server (public.live_activity → getLiveActivity) returns REAL recent
// events for the creators the operator features; this module turns that flat
// list into a watchable queue and buckets event ages into i18n keys. No
// imports — mirrors best-rank.ts / similar-rank.ts so the behaviour is unit-
// testable without a DOM or a database.

/**
 * Three kinds, all real:
 *   subscribed — new-subscriber count the operator read off the creator's own
 *                OnlyFans dashboard and entered in /admin/managed. PERSISTS
 *                until the operator changes it (0 turns it off) — which is
 *                why its copy carries no timeframe.
 *   click      — an outbound OnlyFans click this platform recorded itself,
 *                anywhere on the network (a managed creator is one person on
 *                many sites; the copy never claims the click was local).
 *   featured   — static real facts only (price, free trial, verified): the
 *                calm fallback that keeps quiet sites from being blank. No
 *                live dot, no age, no activity claim.
 * buildQueue drops anything it does not know, so the server can add a kind
 * without the client changing shape.
 */
export type ActivityKind = "subscribed" | "click" | "featured";

export type ActivityEvent = {
  kind: ActivityKind;
  slug: string;
  name: string;
  image: string;
  /** For the direct-subscribe quick action (onlyFansUrl derives the link). */
  profileUrl: string | null;
  handle: string | null;
  /** Visitor ISO country code (click/view rows) — localized client-side. */
  country: string | null;
  /** Real event age in minutes (click/view rows). */
  minutesAgo: number | null;
  /** Reported new-subscriber count (subscribed rows); null otherwise. */
  total: number | null;
  /** Real listing facts, on every row (the offer is part of the card). */
  price: number | null;
  freeTrial: boolean;
  verified: boolean;
};

const KIND_PRIORITY: Record<ActivityKind, number> = {
  subscribed: 0,
  click: 1,
  featured: 2, // facts card never outranks real activity
};

/**
 * Feed window. Six hours, matching the `interval` in public.live_activity:
 * beyond that "a few hours ago" stops being a fair description, and a card
 * about yesterday is not worth showing under a LIVE label.
 */
const MAX_EVENT_AGE_MIN = 6 * 60;

/** Kind dominates, freshness breaks ties; kind-only rows sort last-in-kind. */
const rank = (e: ActivityEvent) =>
  KIND_PRIORITY[e.kind] * 1_000_000_000 + (e.minutesAgo ?? 100_000_000);

/**
 * Rank the raw feed. CREATOR-first: one entry per creator before any creator
 * appears twice, so the strongest moment of each featured creator leads.
 * The widget currently renders only queue[0], but the ordering is what makes
 * that one card the freshest real click rather than an arbitrary row.
 *
 *   - one entry per (creator, kind); stale and unknown-kind rows dropped
 *   - freshest first within a creator, creators ordered by their freshest
 *   - capped at `max`
 */
export function buildQueue(events: ActivityEvent[], max = 8): ActivityEvent[] {
  const seen = new Set<string>();
  const perCreator = new Map<string, ActivityEvent[]>();
  for (const e of events) {
    if (!(e.kind in KIND_PRIORITY)) continue; // newer server, unknown kind
    if (e.minutesAgo != null && e.minutesAgo > MAX_EVENT_AGE_MIN) continue;
    const key = `${e.slug}:${e.kind}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const list = perCreator.get(e.slug) ?? [];
    list.push(e);
    perCreator.set(e.slug, list);
  }

  const groups = [...perCreator.values()].map((list) =>
    list.sort((a, b) => rank(a) - rank(b)),
  );
  groups.sort((a, b) => rank(a[0]) - rank(b[0]));

  const queue: ActivityEvent[] = [];
  for (let round = 0; queue.length < max; round++) {
    let picked = false;
    for (const g of groups) {
      if (queue.length >= max) break;
      const e = g[round];
      if (!e) continue;
      queue.push(e);
      picked = true;
    }
    if (!picked) break;
  }
  return queue;
}

export type RelativeAge = { key: "justNow" | "minAgo" | "hoursAgo" };

/**
 * Bucket a real event age for display.
 *
 * Coarse on purpose: the exact minute count ("57 min ago") made a card read
 * as stale even though the event was real and same-hour. These three buckets
 * say something true at every age instead — "Now" only when it genuinely is,
 * then "in the last hour", then "a few hours ago". The feed window
 * (MAX_EVENT_AGE_MIN, mirrored in public.live_activity) is what keeps the
 * last bucket honest: nothing older ever reaches the card.
 */
export function relativeAge(minutesAgo: number): RelativeAge {
  const m = Math.max(0, minutesAgo);
  if (m < 5) return { key: "justNow" };
  if (m < 60) return { key: "minAgo" };
  return { key: "hoursAgo" };
}

/**
 * A cached event keeps aging while the visitor browses, so display age is the
 * server's age PLUS the time since that fetch. Without this a toast replayed
 * twenty minutes into a session would still claim "just now" — the one detail
 * that would make an otherwise real feed read as fabricated.
 */
export function agedMinutes(
  minutesAgo: number,
  fetchedAt: number,
  now: number,
): number {
  const elapsed = Math.max(0, now - fetchedAt) / 60_000;
  return minutesAgo + elapsed;
}

// ---------------------------------------------------------------------------
// Pacing. Deliberately small: at most TWO cards per page load — one per
// featured creator — and then the visitor is left alone. There is still no
// rotation interval and no per-navigation re-trigger; an earlier version had
// both and read as nagging. The card stays until × or a click-through, but
// auto-minimizes to an avatar pill so it stops occupying content space.
//
// The second card exists because 99% of visitors have exactly one session
// (measured) and many see exactly one page: under one-card-per-load the
// network's SECOND managed creator was never shown to them at all, however
// long they stayed. It is bounded hard — a different creator, once, a full
// minute later, and only while the visitor is still on the page — so the
// corner is shared rather than made busier. The daily caps below still apply
// on top of it.
// ---------------------------------------------------------------------------
export const PACING = {
  /** Delay before the feed is even fetched — bots and bouncers never pay it. */
  fetchAfterMs: 1_500,
  /** The card appears ~6–11s into the page, randomized. */
  firstDelayMinMs: 5_000,
  firstDelayMaxMs: 9_500,
  /**
   * Cards per page load, one per creator. Two, never more: the point is that
   * both featured creators get seen in a visit, not that the corner keeps
   * talking. A site with one managed creator therefore behaves exactly as
   * before — there is no second creator to hand over to.
   */
  perLoadCap: 2,
  /**
   * The handover delay, randomized. Long on purpose: an order of magnitude
   * past the first card's, well after it has minimized to the pill, and past
   * the point where a bouncer is still on the page. Someone who has read one
   * card and stayed a minute is being shown a second creator, not interrupted.
   */
  secondDelayMinMs: 45_000,
  secondDelayMaxMs: 75_000,
  /** Entrance/exit transition length; matches --dur-slow. */
  exitMs: 320,
  /** Full card collapses to the avatar pill after this (hover defers it). */
  minimizeAfterMs: 12_000,
  /** The pulsing live dot settles to a static dot after this (WCAG 2.2.2). */
  pingSettleMs: 6_000,
  /** Cards per rolling day, across tabs (localStorage; × stops it sooner). */
  dailyCap: 6,
  /** The SAME card (creator+kind+age bucket) at most twice a day. */
  perCardDailyCap: 2,
  /** Pressing × silences the widget for this long, across tabs. */
  muteTtlMs: 24 * 60 * 60 * 1000,
  /** After a click-through to a creator's OnlyFans, stop promoting her
      to that visitor for this long — they have seen the page and decided. */
  ofOutTtlMs: 7 * 24 * 60 * 60 * 1000,
  /** How much of the ranked feed to consider when picking the one card. */
  queueMax: 12,
  /** Re-check interval while the tab is hidden (never show into the void). */
  hiddenRecheckMs: 4_000,
} as const;

/** Uniform integer in [min, max] — jitter so cadence never feels scripted. */
export function jitter(min: number, max: number, rand: () => number): number {
  return Math.round(min + (max - min) * rand());
}

export type PickContext = {
  /** The creator whose own profile is open — her page already sells itself. */
  viewedSlug?: string | null;
  /** Creators this visitor already clicked through to; promotion is done. */
  ofOut?: ReadonlySet<string>;
  /** Creators already shown on THIS page load — a hard block, see below. */
  excludeSlugs?: ReadonlySet<string>;
  /** Cards each creator has already had today, across tabs. */
  showsToday?: ReadonlyMap<string, number>;
  /** Times this exact card (creator+kind+age bucket) has run today. */
  cardCount?: (e: ActivityEvent) => number;
};

/**
 * The one card to show now, or null when nothing is eligible.
 *
 * buildQueue ranks the feed by what is most worth saying; this picks from that
 * ranking the row this visitor should actually see, and the two jobs are
 * separate on purpose — ranking is about the events, this is about the person
 * watching.
 *
 * The rotation rule is the reason it exists. Taking the top eligible row meant
 * the highest-ranked creator won EVERY page load until her card hit its daily
 * cap, so a visitor met the same woman twice before meeting the second one —
 * and since most visits are one or two pages, the second creator was usually
 * never seen at all. Fewest-shows-today wins instead, so the corner alternates;
 * the queue's own order breaks ties, which keeps the strongest card first when
 * nobody has been shown yet.
 *
 * `excludeSlugs` is the harder version of the same idea, applied within one
 * page load: the second card must be a DIFFERENT creator or there is no second
 * card. Two cards about one woman in one visit is the nagging this widget was
 * written to avoid, and on a single-creator site it returns null here — which
 * is exactly the old one-card-per-load behaviour, untouched.
 */
export function pickCard(
  queue: readonly ActivityEvent[],
  ctx: PickContext = {},
): ActivityEvent | null {
  const { viewedSlug = null, ofOut, excludeSlugs, showsToday, cardCount } = ctx;
  let best: ActivityEvent | null = null;
  let bestShows = Infinity;
  for (const e of queue) {
    if (e.slug === viewedSlug) continue;
    if (ofOut?.has(e.slug)) continue;
    if (excludeSlugs?.has(e.slug)) continue;
    if (cardCount && cardCount(e) >= PACING.perCardDailyCap) continue;
    const shows = showsToday?.get(e.slug) ?? 0;
    if (shows < bestShows) {
      best = e;
      bestShows = shows;
      // Nothing can beat a creator this visitor has not seen today, and the
      // queue is already in priority order — so the first one wins outright.
      if (shows === 0) break;
    }
  }
  return best;
}
