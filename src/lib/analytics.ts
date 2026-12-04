// Analytics helpers + thin RPC wrappers.
// All aggregation now happens in Postgres via SECURITY DEFINER functions
// gated by has_role(auth.uid(), 'admin'); see supabase/migrations.
import { supabase } from "@/integrations/supabase/client";
import { TENANTS } from "@/tenants";

/**
 * Timezone used for bucketing/formatting a site's analytics. Per-site from
 * the tenant registry; the all-sites view (siteId = null) uses UTC.
 */
export function siteTimezone(siteId?: string | null): string {
  return (siteId && TENANTS[siteId]?.timezone) || "UTC";
}

/**
 * The operator's own timezone (from the browser). The admin analytics UI
 * renders every timestamp in this zone so the feed, chart and freshness pill
 * all agree and match the operator's wall clock — a single operator watching
 * live traffic wants "just now", not each country's local time or UTC. Falls
 * back to UTC on the server / if the environment can't resolve a zone.
 */
export function operatorTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

// ============================================================================
// Range helpers
// ============================================================================
export type RangeKey = "24h" | "7d" | "30d" | "90d";
export type Range = {
  from: Date;
  to: Date;
  key: RangeKey | "custom";
  granularity: "hour" | "day";
};

const HOUR = 3_600_000;
const DAY = 86_400_000;

export function presetRange(key: RangeKey, now = Date.now()): Range {
  const to = new Date(now);
  if (key === "24h")
    return { from: new Date(now - 24 * HOUR), to, key, granularity: "hour" };
  if (key === "7d")
    return { from: new Date(now - 7 * DAY), to, key, granularity: "day" };
  if (key === "30d")
    return { from: new Date(now - 30 * DAY), to, key, granularity: "day" };
  return { from: new Date(now - 90 * DAY), to, key, granularity: "day" };
}

export function previousRange(r: Range | { from: Date; to: Date }): {
  from: Date;
  to: Date;
} {
  const span = r.to.getTime() - r.from.getTime();
  return {
    from: new Date(r.from.getTime() - span),
    to: new Date(r.from.getTime()),
  };
}

function parseYMD(s: string, endOfDay = false): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const [, y, mo, d] = m;
  const date = new Date(
    Date.UTC(
      Number(y),
      Number(mo) - 1,
      Number(d),
      endOfDay ? 23 : 0,
      endOfDay ? 59 : 0,
      endOfDay ? 59 : 0,
    ),
  );
  return Number.isFinite(date.getTime()) ? date : null;
}

export function toYMD(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Human copy for the range presets, shared by both dashboard routes. */
export const PERIOD_LABELS: Record<Range["key"], string> = {
  "24h": "Last 24 hours",
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "90d": "Last 90 days",
  custom: "Custom range",
};

/**
 * The two windows behind the "Today" pulse: today-so-far and yesterday up to
 * the same wall-clock time. Comparing a partial day against a FULL previous
 * day always reads as a collapse until the evening, so yesterday is cut at
 * now-24h. Boundaries use the operator's local clock (the pulse renders next
 * to timestamps in the same zone); across a DST switch "same time yesterday"
 * drifts by an hour, which is acceptable for a glanceable comparison.
 */
export function pulseWindows(now = new Date()): {
  today: { from: Date; to: Date };
  yesterday: { from: Date; to: Date };
} {
  const startToday = new Date(now);
  startToday.setHours(0, 0, 0, 0);
  return {
    today: { from: startToday, to: now },
    yesterday: {
      from: new Date(startToday.getTime() - DAY),
      to: new Date(now.getTime() - DAY),
    },
  };
}

/** Resolve range: custom (from+to) overrides preset. Granularity: span<=2d -> hour, else day. */
export function resolveRange(
  args: { r: RangeKey; from?: string; to?: string },
  now = Date.now(),
): Range {
  if (args.from && args.to) {
    const from = parseYMD(args.from);
    const to = parseYMD(args.to, true);
    if (from && to && to.getTime() > from.getTime()) {
      const spanDays = (to.getTime() - from.getTime()) / DAY;
      const granularity: "hour" | "day" = spanDays <= 2 ? "hour" : "day";
      return { from, to, key: "custom", granularity };
    }
  }
  return presetRange(args.r, now);
}

/** Whether prev-period delta is statistically meaningful (used to suppress misleading ±%). */
export function deltaMeaningful(
  prevDenominator: number,
  minSample = 30,
): boolean {
  return prevDenominator >= minSample;
}

// ============================================================================
// Formatters (admin UI is English — locale en-GB; the timezone is per-site,
// defaulting to UTC for the all-sites view)
// ============================================================================
type TzFormatters = {
  full: Intl.DateTimeFormat;
  day: Intl.DateTimeFormat;
  hour: Intl.DateTimeFormat;
};
const dtfCache = new Map<string, TzFormatters>();
function dtfs(tz: string): TzFormatters {
  let f = dtfCache.get(tz);
  if (!f) {
    f = {
      full: new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        dateStyle: "short",
        timeStyle: "short",
      }),
      day: new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        day: "numeric",
        month: "numeric",
      }),
      hour: new Intl.DateTimeFormat("en-GB", {
        timeZone: tz,
        hour: "2-digit",
        hour12: false,
      }),
    };
    dtfCache.set(tz, f);
  }
  return f;
}

/** Full date+time in the given site timezone (UTC when unscoped). */
export function formatTs(
  value: string | number | Date,
  tz: string = "UTC",
): string {
  return dtfs(tz).full.format(new Date(value));
}
export function bucketLabel(
  value: string | number | Date,
  granularity: "hour" | "day",
  tz: string = "UTC",
): string {
  const d = new Date(value);
  const f = dtfs(tz);
  return granularity === "hour" ? `${f.hour.format(d)}h` : f.day.format(d);
}

export function flagEmoji(code?: string | null): string {
  if (!code || code.length !== 2) return "🌐";
  const cc = code.toUpperCase();
  return String.fromCodePoint(
    0x1f1e6 + cc.charCodeAt(0) - 65,
    0x1f1e6 + cc.charCodeAt(1) - 65,
  );
}

export function cleanReferrer(raw: string | null): string {
  if (!raw) return "direct";
  return (
    raw
      .replace(/^https?:\/\//, "")
      .replace(/\/+$/, "")
      .split("/")[0] || "direct"
  );
}

export function pctDelta(
  current: number,
  prev: number,
): { pct: number; dir: "up" | "down" | "flat" } {
  if (prev === 0 && current === 0) return { pct: 0, dir: "flat" };
  if (prev === 0) return { pct: 100, dir: "up" };
  const pct = Math.round(((current - prev) / prev) * 100);
  return {
    pct: Math.abs(pct),
    dir: pct > 0 ? "up" : pct < 0 ? "down" : "flat",
  };
}

export function fmtNum(n: number): string {
  return n.toLocaleString("en-GB");
}

// ============================================================================
// Source labels
// ============================================================================
const SOURCE_LABELS: Record<string, string> = {
  tiktok: "TikTok",
  instagram: "Instagram",
  facebook: "Facebook",
  youtube: "YouTube",
  twitter: "X / Twitter",
  telegram: "Telegram",
  snapchat: "Snapchat",
  linkedin: "LinkedIn",
  pinterest: "Pinterest",
  reddit: "Reddit",
  whatsapp: "WhatsApp",
  google: "Google",
  bing: "Bing",
  duckduckgo: "DuckDuckGo",
  yandex: "Yandex",
  ecosia: "Ecosia",
  kagi: "Kagi",
  brave: "Brave",
  startpage: "Startpage",
  qwant: "Qwant",
  email: "Email",
  ai: "AI assistant",
  direct: "Direct",
  internal: "Internal navigation",
  referral: "Other sites",
  preview: "Preview / editor",
  other: "Unknown",
};
export function sourceLabel(key: string | null | undefined): string {
  if (!key) return SOURCE_LABELS.direct;
  return SOURCE_LABELS[key] ?? key;
}

// ============================================================================
// Recent events (raw rows — only ones we still fetch direct from PostgREST)
// ============================================================================
export type EventRow = {
  id: string;
  creator_id: string;
  event_type: string;
  link_type: string | null;
  visitor_id: string;
  referrer: string | null;
  created_at: string;
  country: string | null;
  country_name: string | null;
  city?: string | null;
  placement?: string | null;
  /** Surface that SET UP the click (e.g. "activity_toast"), not the control
   *  clicked — that stays `placement`. See lib/activity-attribution. */
  assist?: string | null;
  event_id?: string | null;
  landing_path?: string | null;
  user_agent?: string | null;
  source?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  is_preview?: boolean | null;
  /** page_events rows only (event_type "page"): internal route pattern + coarse bucket. */
  path?: string | null;
  page_type?: string | null;
};

/**
 * A live-feed row: either creator engagement (creator_events, event_type
 * "view"/"click") or a page visit (page_events, event_type "page"). Page
 * visits have no creator dimension, so creator_id is optional here.
 */
export type RecentRow = Omit<EventRow, "creator_id"> &
  Partial<Pick<EventRow, "creator_id">>;

/** Shared creator lookup shape (event feed creator cell + top-creators map). */
export type CreatorMapEntry = {
  name: string;
  slug?: string | null;
  image?: string | null;
};

// ============================================================================
// RPC types (mirror the SQL function return shapes)
// ============================================================================
type SummaryRow = {
  views: number;
  unique_views: number;
  clicks: number;
  clicks_of: number;
  clicks_ig: number;
  clicks_tt: number;
};

export type KpiAgg = {
  views: number;
  unique: number;
  clicks: number;
  of: number;
  ig: number;
  tt: number;
};

export type FetchedSummary = {
  current: KpiAgg;
};

/** Zero-valued aggregates for optimistic rendering before data arrives. */
export const EMPTY_KPI: KpiAgg = {
  views: 0,
  unique: 0,
  clicks: 0,
  of: 0,
  ig: 0,
  tt: 0,
};

function emptySummary(): SummaryRow {
  return {
    views: 0,
    unique_views: 0,
    clicks: 0,
    clicks_of: 0,
    clicks_ig: 0,
    clicks_tt: 0,
  };
}

function asKpi(r: SummaryRow): KpiAgg {
  return {
    views: r.views,
    unique: r.unique_views,
    clicks: r.clicks,
    of: r.clicks_of,
    ig: r.clicks_ig,
    tt: r.clicks_tt,
  };
}

// ============================================================================
// RPC wrappers
// ============================================================================
type RpcOpts = {
  from: Date;
  to: Date;
  creatorId?: string | null;
  hidePreview?: boolean;
  /** Scope to one site; null/undefined = all sites. */
  siteId?: string | null;
};

/**
 * The window/scope arguments every analytics RPC takes.
 *
 * Built in one place because of `_hide_preview`. Its default is TRUE — exclude
 * the operator's own preview traffic — and it was previously spelled out at
 * every call site. A single `?? true` forgotten on one fetcher would not fail,
 * would not warn, and would not look wrong; it would quietly fold preview hits
 * into one number on a dashboard the operator reads as real visitors. That is
 * the kind of default that belongs in exactly one place.
 */
export function windowArgs(opts: {
  from: Date;
  to: Date;
  hidePreview?: boolean;
  siteId?: string | null;
}) {
  return {
    _from: opts.from.toISOString(),
    _to: opts.to.toISOString(),
    _hide_preview: opts.hidePreview ?? true,
    _site_id: opts.siteId ?? null,
  };
}

/**
 * Creator scope, for the RPCs that accept it.
 *
 * Kept separate rather than folded into windowArgs: PostgREST rejects a call
 * that passes an argument the function does not declare, and the page_* and
 * top_creators RPCs have no creator dimension. Passing `_creator_id: null` to
 * them errors rather than being ignored.
 */
export function creatorArg(opts: { creatorId?: string | null }) {
  return { _creator_id: opts.creatorId ?? null };
}

/**
 * Call an analytics RPC and hand back its rows.
 *
 * The cast lives here and only here. It used to appear at all nine call sites
 * as `(supabase.rpc as any)` — nine of the repo's lint errors, and nine chances
 * for a typo in an argument name to be silently accepted. The generated
 * Database["Functions"] signatures cannot type these calls (the arg records are
 * built dynamically), so the escape hatch is real; confining it to one function
 * is what makes it survivable.
 */
async function callRpc<Row>(
  name: string,
  args: Record<string, unknown>,
): Promise<Row[]> {
  // The cast is on the CLIENT, so the call stays `client.rpc(...)` — a method
  // call with its receiver intact.
  //
  // Do NOT lift the function out first (`const rpc = supabase.rpc as ...;
  // rpc(name, args)`). That detaches it: supabase-js's rpc() reads this.headers
  // and this.rest, so an unbound call throws on every request. It typechecks,
  // every unit test still passes because they exercise the argument builders
  // rather than this function, and the deploy's smoke test only loads public
  // pages — so the first thing to notice is the operator, with the whole
  // analytics dashboard reading "Loading failed". Which is exactly what
  // happened when this shipped that way.
  const client = supabase as unknown as {
    rpc: (
      fn: string,
      a: Record<string, unknown>,
    ) => Promise<{ data: Row[] | null; error: unknown }>;
  };
  const { data, error } = await client.rpc(name, args);
  if (error) throw error;
  return data ?? [];
}

export async function fetchSummary(opts: RpcOpts): Promise<FetchedSummary> {
  const data = await callRpc<SummaryRow>("analytics_summary", {
    ...windowArgs(opts),
    ...creatorArg(opts),
  });
  const row = (data[0] ?? emptySummary()) as SummaryRow;
  return { current: asKpi(row) };
}

// ---------------------------------------------------------------------------
// Site traffic (page_events) — every page shown, homepage included.
//
// Deliberately separate from the creator KPIs above: those count profile views
// and outbound clicks, which is engagement WITH a creator. These count arrivals
// at the site at all, which is the denominator engagement is a fraction of.
// Merging them into one "views" number would make both unreadable.
// ---------------------------------------------------------------------------
export type PageSummary = {
  pageViews: number;
  visitors: number;
  homeViews: number;
  homeVisitors: number;
};

export const EMPTY_PAGE_SUMMARY: PageSummary = {
  pageViews: 0,
  visitors: 0,
  homeViews: 0,
  homeVisitors: 0,
};

export async function fetchPageSummary(
  opts: Omit<RpcOpts, "creatorId">,
): Promise<PageSummary> {
  const data = await callRpc<Record<string, unknown>>(
    "analytics_page_summary",
    windowArgs(opts),
  );
  const r = (data?.[0] ?? {}) as Record<string, number | null>;
  return {
    pageViews: Number(r.page_views ?? 0),
    visitors: Number(r.unique_visitors ?? 0),
    homeViews: Number(r.home_views ?? 0),
    homeVisitors: Number(r.home_unique ?? 0),
  };
}

export type PageRow = {
  pageType: string;
  path: string;
  views: number;
  visitors: number;
};

/** Human labels for the route patterns stored in page_events.path. */
export const PAGE_LABELS: Record<string, string> = {
  home: "Homepage",
  creators: "All creators",
  creator: "Creator profiles",
  cities: "Cities index",
  city: "City pages",
  category: "Category pages",
  best: "Best / top ranked",
  free: "Free profiles",
  new: "Newly added",
  blog: "Blog",
  faq: "FAQ",
  contact: "Contact",
  "add-profile": "Add profile",
  advertise: "Promotion funnel",
  legal: "Legal pages",
  other: "Other",
};

export const pageLabel = (pageType: string) =>
  PAGE_LABELS[pageType] ?? pageType;

export async function fetchPageBreakdown(
  opts: Omit<RpcOpts, "creatorId"> & { limit?: number },
): Promise<{ rows: PageRow[]; max: number; total: number }> {
  const data = await callRpc<Record<string, unknown>>(
    "analytics_page_breakdown",
    { ...windowArgs(opts), _limit: opts.limit ?? 20 },
  );
  const rows: PageRow[] = data.map((r) => ({
    pageType: String(r.page_type ?? "other"),
    path: String(r.path ?? ""),
    views: Number(r.views ?? 0),
    visitors: Number(r.unique_visitors ?? 0),
  }));
  // max drives the bar widths; floor at 1 so a single-row result renders a
  // full bar rather than dividing by zero.
  return {
    rows,
    max: Math.max(1, ...rows.map((r) => r.views)),
    total: rows.reduce((a, r) => a + r.views, 0),
  };
}

export async function fetchTimeseries(
  opts: RpcOpts & { granularity: "hour" | "day"; tz?: string },
): Promise<Array<{ label: string; views: number; clicks: number }>> {
  const tz = opts.tz ?? siteTimezone(opts.siteId);
  const data = await callRpc<{
    bucket_ts: string;
    views: number;
    clicks: number;
  }>("analytics_timeseries", {
    ...windowArgs(opts),
    ...creatorArg(opts),
    _granularity: opts.granularity,
    _tz: tz,
  });
  return data.map(
    (r: { bucket_ts: string; views: number; clicks: number }) => ({
      label: bucketLabel(r.bucket_ts, opts.granularity, tz),
      views: Number(r.views),
      clicks: Number(r.clicks),
    }),
  );
}

export type TopCreatorRow = {
  creator_id: string;
  name: string;
  slug: string;
  image: string | null;
  views: number;
  unique_views: number;
  clicks: number;
  ctr: number;
};
export async function fetchTopCreators(opts: {
  from: Date;
  to: Date;
  limit?: number;
  hidePreview?: boolean;
  siteId?: string | null;
  /** Server-side sort so the top-N reflects the chosen metric network-wide,
   *  not a client re-sort of the top-N-by-views. */
  sort?: "views" | "unique" | "clicks" | "ctr";
  dir?: "asc" | "desc";
}): Promise<TopCreatorRow[]> {
  return callRpc<TopCreatorRow>("analytics_top_creators", {
    ...windowArgs(opts),
    _limit: opts.limit ?? 10,
    _sort: opts.sort ?? "views",
    _dir: opts.dir ?? "desc",
  });
}

export type SourceRow = {
  source: string;
  views: number;
  unique_views: number;
  rest_count?: number;
};
export async function fetchSources(opts: RpcOpts): Promise<{
  top: Array<{ key: string; label: string; count: number }>;
  total: number;
  max: number;
  restCount: number;
}> {
  const raw = await callRpc<SourceRow>("analytics_sources", {
    ...windowArgs(opts),
    ...creatorArg(opts),
    _limit: 12,
  });
  const rows = raw.map((r) => ({
    key: r.source,
    label: sourceLabel(r.source),
    count: Number(r.views),
  }));
  // rest_count (the long tail beyond the top 12) rides on every row; include it
  // in `total` so each source's "% of total" is of ALL source views, not just
  // the shown top 12.
  const restCount = Number(raw[0]?.rest_count ?? 0);
  const total = rows.reduce((s, r) => s + r.count, 0) + restCount;
  return { top: rows, total, max: rows[0]?.count ?? 1, restCount };
}

/**
 * How many countries to pull. The card shows COUNTRY_COLLAPSED of these until
 * expanded, so this is the depth available behind "Show all", not the row count.
 *
 * Was 10, which is fewer countries than the network has SITES: with 25 tenants
 * live, more than half of them — au, nz, no, se, be, cz, es, fi, gb, it, mx, nl,
 * pl, sct — were permanently folded into one "Other" row, so the per-country
 * numbers for most of the network were simply not reachable from the UI. The
 * RPC always accepted a limit and returns rest_count for whatever falls past it;
 * only this call site was capping it.
 *
 * 100 sits well clear of the real distribution (47 distinct countries across the
 * widest range the UI offers, 90d) so the tail is genuinely exhausted rather
 * than re-truncated at a higher number, and rest_count normally comes back 0.
 */
const COUNTRY_FETCH_LIMIT = 100;

type CountryRow = {
  country: string;
  country_name: string;
  views: number;
  rest_count: number;
};

export async function fetchCountries(opts: RpcOpts) {
  const rows = await callRpc<CountryRow>("analytics_countries", {
    ...windowArgs(opts),
    ...creatorArg(opts),
    _limit: COUNTRY_FETCH_LIMIT,
  });
  const top = rows.map((r) => ({
    code: r.country,
    name: r.country_name,
    count: Number(r.views),
  }));
  const restCount = Number(rows[0]?.rest_count ?? 0);
  return {
    top,
    restCount,
    max: top[0]?.count ?? 1,
    total: top.reduce((s, c) => s + c.count, 0) + restCount,
  };
}

export type LinkSlice = {
  name: string;
  key: string;
  value: number;
  color: string;
  pct: number;
};
export async function fetchLinkBreakdown(opts: RpcOpts): Promise<LinkSlice[]> {
  const data = await callRpc<Record<string, unknown>>(
    "analytics_link_breakdown",
    { ...windowArgs(opts), ...creatorArg(opts) },
  );
  type Row = { link_type: string; clicks: number };
  const map: Record<string, number> = {
    onlyfans: 0,
    instagram: 0,
    tiktok: 0,
    telegram: 0,
    other: 0,
  };
  for (const r of (data ?? []) as Row[]) {
    const k = r.link_type in map ? r.link_type : "other";
    map[k] += Number(r.clicks);
  }
  const total = Object.values(map).reduce((s, v) => s + v, 0);
  const slices: Array<Omit<LinkSlice, "pct">> = [
    {
      name: "Profile",
      key: "onlyfans",
      value: map.onlyfans,
      color: "var(--primary)",
    },
    {
      name: "Instagram",
      key: "instagram",
      value: map.instagram,
      color: "color-mix(in oklab, var(--primary) 55%, transparent)",
    },
    {
      name: "TikTok",
      key: "tiktok",
      value: map.tiktok,
      color: "color-mix(in oklab, var(--primary) 30%, var(--muted-foreground))",
    },
    {
      name: "Telegram",
      key: "telegram",
      value: map.telegram,
      color: "color-mix(in oklab, var(--primary) 42%, var(--muted-foreground))",
    },
    ...(map.other > 0
      ? [
          {
            name: "Other",
            key: "other",
            value: map.other,
            color: "var(--muted-foreground)",
          },
        ]
      : []),
  ];
  return slices.map((s) => ({
    ...s,
    pct: total > 0 ? Math.round((s.value / total) * 100) : 0,
  }));
}

// ============================================================================
// Recent events feed (raw rows, paginated server-side via PostgREST)
// ============================================================================
/** Default ceiling for the live event feed. The rows are fetched newest-first
 *  and paginated/filtered client-side; the accompanying `total` is the true
 *  unfiltered match count so the UI can flag when older events are truncated. */
export const RECENT_FEED_LIMIT = 500;

export async function fetchRecentEvents(opts: {
  creatorId?: string | null;
  limit?: number;
  hidePreview?: boolean;
  siteId?: string | null;
  /** Scope the feed to the selected dashboard range (matches the KPIs/charts).
   *  Omitted = all-time. */
  from?: Date;
  to?: Date;
  /** Merge page visits (page_events) into the feed as event_type "page", so a
   *  visitor who lands on the homepage/listings shows up at all — creator
   *  events alone miss everyone who never opens a profile. Global feed only:
   *  page visits have no creator dimension for the creator detail view. */
  includePages?: boolean;
}): Promise<{ rows: RecentRow[]; total: number }> {
  const limit = opts.limit ?? RECENT_FEED_LIMIT;

  // `count: "exact"` returns the total matching rows (ignoring .limit()), so
  // the feed can show "500 of 3,214" instead of a misleading "50 of 50".
  let q = supabase
    .from("creator_events")
    .select(
      "id,creator_id,event_type,link_type,placement,assist,visitor_id,referrer,user_agent,created_at,country,country_name,city,source,utm_source,utm_medium,utm_campaign,utm_content,utm_term,landing_path,event_id,is_preview",
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .limit(limit);
  if (opts.siteId) q = q.eq("site_id", opts.siteId);
  if (opts.creatorId) q = q.eq("creator_id", opts.creatorId);
  if (opts.hidePreview ?? true) q = q.eq("is_preview", false);
  // Range-scope so the feed and its total agree with the range-scoped KPIs.
  if (opts.from) q = q.gte("created_at", opts.from.toISOString());
  if (opts.to) q = q.lte("created_at", opts.to.toISOString());

  // Page visits, fetched with the same window and limit and merged by time
  // below — each list is independently the newest N, so a burst of one kind
  // can never hide the other. page_type "creator" is excluded: a profile
  // visit already produces the (richer) creator "view" row, and its page
  // twin would double-row every profile view in the feed.
  const pq = opts.includePages
    ? (() => {
        let p = supabase
          .from("page_events")
          .select(
            "id,path,page_type,visitor_id,referrer,user_agent,created_at,country,country_name,city,source,utm_source,utm_medium,utm_campaign,utm_content,utm_term,landing_path,event_id,is_preview",
            { count: "exact" },
          )
          .neq("page_type", "creator")
          .order("created_at", { ascending: false })
          .limit(limit);
        if (opts.siteId) p = p.eq("site_id", opts.siteId);
        if (opts.hidePreview ?? true) p = p.eq("is_preview", false);
        if (opts.from) p = p.gte("created_at", opts.from.toISOString());
        if (opts.to) p = p.lte("created_at", opts.to.toISOString());
        return p;
      })()
    : null;

  const [cr, pg] = await Promise.all([q, pq]);
  if (cr.error) throw cr.error;
  let rows: RecentRow[] = (cr.data ?? []) as EventRow[];
  let total = cr.count ?? rows.length;
  if (pg) {
    if (pg.error) throw pg.error;
    const pageRows: RecentRow[] = (
      (pg.data ?? []) as Omit<
        EventRow,
        "creator_id" | "event_type" | "link_type"
      >[]
    ).map((r) => ({ ...r, event_type: "page", link_type: null }));
    total += pg.count ?? pageRows.length;
    rows = [...rows, ...pageRows]
      .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at))
      .slice(0, limit);
  }
  return { rows, total };
}

// ============================================================================
// Session grouping + feed data-shaping (pure, shared by the event feed UI)
// ============================================================================
const SESSION_GAP_MS = 30 * 60 * 1000;

/** Minimal row shape the session grouping needs. */
type SessionEventLike = {
  id: string;
  visitor_id?: string | null;
  created_at: string;
  event_type: string;
  country?: string | null;
  city?: string | null;
  source?: string | null;
};

export type SessionGroup<T extends SessionEventLike = EventRow> = {
  key: string;
  visitor_id: string;
  started_at: string;
  ended_at: string;
  events: T[];
  viewCount: number;
  clickCount: number;
  /** Page visits (event_type "page") — zero on creator-scoped feeds. */
  pageCount: number;
  source: string | null;
  country: string | null;
  city: string | null;
};

/** Group events into visitor sessions (30-min inactivity gap), newest-first. */
export function buildSessions<T extends SessionEventLike>(
  events: T[],
): SessionGroup<T>[] {
  const asc = [...events].sort(
    (a, b) => +new Date(a.created_at) - +new Date(b.created_at),
  );
  const sessions: SessionGroup<T>[] = [];
  const latestByVisitor = new Map<string, SessionGroup<T>>();
  for (const e of asc) {
    const vid = e.visitor_id || "anon";
    const last = latestByVisitor.get(vid);
    const t = +new Date(e.created_at);
    if (
      last &&
      last.visitor_id === vid &&
      t - +new Date(last.ended_at) <= SESSION_GAP_MS
    ) {
      last.events.push(e);
      last.ended_at = e.created_at;
      if (e.event_type === "view") last.viewCount++;
      else if (e.event_type === "click") last.clickCount++;
      else if (e.event_type === "page") last.pageCount++;
      if (!last.country && e.country) {
        last.country = e.country;
        last.city = e.city ?? null;
      }
    } else {
      const session: SessionGroup<T> = {
        key: `${vid}:${e.created_at}`,
        visitor_id: vid,
        started_at: e.created_at,
        ended_at: e.created_at,
        events: [e],
        viewCount: e.event_type === "view" ? 1 : 0,
        clickCount: e.event_type === "click" ? 1 : 0,
        pageCount: e.event_type === "page" ? 1 : 0,
        source: e.source ?? null,
        country: e.country ?? null,
        city: e.city ?? null,
      };
      sessions.push(session);
      latestByVisitor.set(vid, session);
    }
  }
  return sessions.sort((a, b) => +new Date(b.ended_at) - +new Date(a.ended_at));
}

export function fmtDuration(ms: number): string {
  if (ms <= 0) return "—";
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export type TimelineVariant = "view" | "click";
export type TimelinePosition = "top" | "middle" | "bottom" | "single";

/** Per-row timeline variant + rail position for an ordered (newest-first) session. */
export function sessionRowMeta(
  ordered: ReadonlyArray<{ event_type: string }>,
): Array<{ variant: TimelineVariant; position: TimelinePosition }> {
  return ordered.map((e, idx) => ({
    variant: e.event_type === "click" ? "click" : "view",
    position:
      ordered.length === 1
        ? "single"
        : idx === 0
          ? "top"
          : idx === ordered.length - 1
            ? "bottom"
            : "middle",
  }));
}

/** Map event id → { session id, per-visitor session index } for CSV export. */
export function buildSessionCsvIndex<T extends SessionEventLike>(
  sessions: SessionGroup<T>[],
): Map<string, { sid: string; idx: number }> {
  const sessionMap = new Map<string, { sid: string; idx: number }>();
  const perVisitor = new Map<string, number>();
  for (const s of [...sessions].reverse()) {
    const next = (perVisitor.get(s.visitor_id) ?? 0) + 1;
    perVisitor.set(s.visitor_id, next);
    for (const e of s.events) sessionMap.set(e.id, { sid: s.key, idx: next });
  }
  return sessionMap;
}

/** Pager range with ellipses, e.g. [1, "…", 4, 5, 6, "…", 20]. */
export function pageRange(current: number, total: number): Array<number | "…"> {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const out: Array<number | "…"> = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) out.push("…");
  for (let i = start; i <= end; i++) out.push(i);
  if (end < total - 1) out.push("…");
  out.push(total);
  return out;
}

export async function fetchWebsiteSeries(opts: {
  from: Date;
  to: Date;
  siteId: string | null;
  hidePreview: boolean;
  granularity: "hour" | "day";
  tz: string;
}) {
  const rows = await callRpc<{
    bucket_ts: string;
    views: number;
    visitors: number;
  }>("analytics_website_series", {
    ...windowArgs(opts),
    _granularity: opts.granularity,
    _tz: opts.tz,
  });
  return rows.map((row) => ({
    bucket: row.bucket_ts,
    label: bucketLabel(row.bucket_ts, opts.granularity, opts.tz),
    views: Number(row.views),
    visitors: Number(row.visitors),
  }));
}
