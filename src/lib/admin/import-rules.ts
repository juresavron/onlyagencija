/**
 * Rules the import queue enforces, with no data-layer dependencies.
 *
 * Split from import.ts because that module builds the Supabase browser client
 * at import time (it reaches for localStorage), which a node test process does
 * not have. These are the parts worth testing, so they live where a test can
 * reach them.
 */

export type Candidate = {
  id: string;
  external_key: string;
  handle: string | null;
  name: string | null;
  profile_url: string | null;
  avatar_url: string | null;
  bio: string | null;
  location_raw: string | null;
  instagram: string | null;
  tiktok: string | null;
  fansly: string | null;
  subscribers_raw: string | null;
  likes_raw: string | null;
  likes_count: number | null;
  subscribers_count: number | null;
  price: number | null;
  status: string;
  target_site_id: string | null;
  created_at: string;
  collides_with_site_id: string | null;
  collides_with_name: string | null;
};

/**
 * Minimum OnlyFans subscribers for a profile to be listable.
 *
 * MIRRORS `DEFAULT_MIN_SUBSCRIBERS` in supabase/functions/import-apify/index.ts,
 * which is where it is actually enforced — the two runtimes cannot share a
 * module, so import-rules.test.ts reads that file and fails if the numbers
 * drift. This copy exists so the queue can explain why a row staged before the
 * rule existed is no longer importable.
 */
export const MIN_SUBSCRIBERS = 10;

export type Block =
  | { kind: "collision"; siteId: string; name: string }
  | { kind: "floor"; subscribers: number | null }
  | null;

/**
 * Why this candidate cannot become a creator, or null if it can.
 *
 * Collision first: it is the harder rule — rosters are disjoint network-wide
 * and no threshold change makes a duplicate importable — so it is the one
 * worth naming when a row fails both.
 */
export function blockFor(c: Candidate): Block {
  if (c.collides_with_site_id)
    return {
      kind: "collision",
      siteId: c.collides_with_site_id,
      name: c.collides_with_name ?? "",
    };
  if ((c.subscribers_count ?? 0) < MIN_SUBSCRIBERS)
    return { kind: "floor", subscribers: c.subscribers_count };
  return null;
}

/** Rough Apify spend for a run, stated before the operator commits to it. */
export const runCostUsd = (maxResults: number) => maxResults / 100;

/** Compact "1.2k" for stat chips. Counts here are already parsed integers. */
export function shortCount(n: number | null): string {
  if (n === null) return "—";
  if (n >= 1_000_000)
    return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(n);
}
