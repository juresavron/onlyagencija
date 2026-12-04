import { parseSubscribers } from "@/lib/format";

/**
 * Ranking for /best. Runs on the SERVER only.
 *
 * It lives here, apart from the public `Creator` shape, for one reason: the
 * first key is `managed`, and that flag must not reach the browser. A managed
 * profile is deliberately indistinguishable from any other on every public
 * surface, and a boolean named "isManaged" sitting in a page's serialized
 * loader data is a label — readable in the HTML source by anyone who looks,
 * whether or not anything renders it. Ranking on the server means the client
 * receives an ordered list of ten creators and no way to tell why.
 *
 * The managed key is a placement decision, not a measurement: these are the
 * profiles the network represents, and they lead the ranked page on every
 * country site. Every key below it still applies, so within the managed block
 * the order is earned rather than arbitrary — and rotateLeaders then turns
 * that block over daily, so leading is a rota rather than a prize the largest
 * managed creator keeps forever.
 */
export type RankInput = {
  managed: boolean;
  /** Raw display strings ("12k", "340k", "") — parseSubscribers reads both. */
  subscribers: string;
  likes: string;
  trending: boolean;
  verified: boolean;
  /** "YYYY-MM". */
  joined: string;
};

export const byRank = (a: RankInput, b: RankInput) => {
  if (a.managed !== b.managed) return Number(b.managed) - Number(a.managed);

  // LIKES, not subscribers. OnlyFans hides subscriber counts for almost
  // everyone: 335 of 336 creators on this network disclose likes, only 25
  // disclose subscribers. Ranking on subscribers first therefore tied 310
  // creators at zero and floated the 25 who happened to DISCLOSE to the top of
  // every /best page — making disclosure the ranking signal rather than size.
  const likes = parseSubscribers(b.likes) - parseSubscribers(a.likes);
  if (likes) return likes;

  // Subscribers only when BOTH sides disclose. Comparing a real count against
  // an undisclosed zero reintroduces exactly the inversion above, one tier
  // further down.
  const aSubs = parseSubscribers(a.subscribers);
  const bSubs = parseSubscribers(b.subscribers);
  if (aSubs > 0 && bSubs > 0 && aSubs !== bSubs) return bSubs - aSubs;

  if (a.trending !== b.trending) return Number(b.trending) - Number(a.trending);
  // `verified` is deliberately NOT a key. It records that an operator checked
  // the link resolves, which says nothing about whether a creator belongs
  // above another one — and it applies to most of the roster, so as a sort key
  // it mostly just reordered ties.
  return b.joined.localeCompare(a.joined);
};

/**
 * How long one managed creator holds the lead before the block turns over.
 *
 * An hour. The rotation was a day first, which shares the slot evenly across
 * DATES but not across traffic: whoever led on the day of a spike took the
 * whole spike, and a creator could draw a quiet Tuesday against a busy
 * Saturday and look worse for reasons that have nothing to do with her. An
 * hour is short enough that both creators meet every part of the daily
 * traffic curve — evenings, weekends, a campaign — and long enough to stay
 * well clear of the 60s edge cache below.
 *
 * It must stay comfortably longer than LISTING_TTL in server.ts. If it ever
 * approached it, the visible order would be decided by cache timing rather
 * than by this function.
 */
export const ROTATION_MS = 60 * 60 * 1000;

/**
 * Which rotation slot the network is in — whole ROTATION_MS periods since the
 * epoch, in UTC.
 *
 * A clock slot and not a request, a session or a visitor, because listing HTML
 * is edge-cached per URL (s-maxage=60, stale-while-revalidate=600): anything
 * finer would be decided by whichever visitor happened to miss the cache and
 * then served to everyone queued behind them, which is not rotation, just
 * noise. The same caching means a turn is not instant — for up to the
 * stale-while-revalidate window a visitor may still be served the previous
 * slot's order. That is a lag on the changeover, not a creator losing her
 * turn: the next slot starts on the clock regardless of when the cache caught
 * up, so the shares stay even.
 */
export function rotationSlot(now: number = Date.now()): number {
  return Math.floor(now / ROTATION_MS);
}

/** Cyclic rotation by `by` positions; `by` may be any integer, or negative. */
export function rotate<T>(items: readonly T[], by: number): T[] {
  const n = items.length;
  if (n < 2 || !Number.isFinite(by)) return [...items];
  const shift = ((Math.trunc(by) % n) + n) % n;
  return shift === 0
    ? [...items]
    : [...items.slice(shift), ...items.slice(0, shift)];
}

/**
 * Rotate the leading managed block, so a different represented creator heads
 * the listing each slot.
 *
 * Managed creators lead every listing; among themselves they were then ordered
 * by likes, and likes do not change from one week to the next. So the same
 * woman held the top slot of every page on every site indefinitely, and the
 * second creator the network represents sat under her permanently — a listing
 * position we sell, awarded once and then frozen. Rotating gives each of them
 * the slot 1 period in N, and with two creators it is simply a swap each hour.
 *
 * Only the leading block moves. Everyone below is ranked on merit and is not
 * ours to shuffle, so the rotation stops at the first unmanaged row: what is
 * rotated is exactly the set the placement decision already covers.
 *
 * The rest of the ranking is untouched — the block's internal order is still
 * earned by likes, and rotation only decides where the cycle starts now.
 */
export function rotateLeaders<T>(
  items: readonly T[],
  isManaged: (item: T) => boolean,
  slot: number,
): T[] {
  let n = 0;
  while (n < items.length && isManaged(items[n])) n++;
  if (n < 2) return [...items];
  return [...rotate(items.slice(0, n), slot), ...items.slice(n)];
}

/**
 * Sort any row shape by the ranking, given a way to read its keys.
 *
 * The key is computed once per item rather than inside the comparator, which
 * would re-parse every count O(n log n) times.
 *
 * Pass `slot` (from rotationSlot()) to rotate the managed leaders. It is
 * optional so a caller that genuinely wants the frozen order — a test, an
 * audit — can still get it, but every public listing should pass it: a roster
 * rotating on one page and fixed on another would show the same visitor two
 * different "firsts" in one click.
 */
export function sortByRank<T>(
  items: T[],
  keyOf: (item: T) => RankInput,
  slot?: number,
): T[] {
  const keyed = items
    .map((item) => ({ item, key: keyOf(item) }))
    .sort((x, y) => byRank(x.key, y.key));
  const ordered =
    slot == null ? keyed : rotateLeaders(keyed, (k) => k.key.managed, slot);
  return ordered.map((x) => x.item);
}
