import { useMemo } from "react";
import { useQuery, type UseQueryResult } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  previousRange,
  pulseWindows,
  fetchSummary,
  fetchTimeseries,
  fetchTopCreators,
  fetchSources,
  fetchCountries,
  fetchLinkBreakdown,
  fetchRecentEvents,
  fetchPageSummary,
  fetchPageBreakdown,
  type Range,
  type KpiAgg,
  type PageSummary,
  type CreatorMapEntry,
} from "@/lib/analytics";
import type { AnalyticsTab } from "@/lib/analytics-search";

const STALE = 30_000;
const REFETCH = 30_000;
const RECENT_INTERVAL = 15_000;
// The pulse compares whole-day windows; minute-level freshness is enough.
const PULSE_INTERVAL = 60_000;

/** One side of the today-vs-yesterday pulse. `site` is null on the creator
 *  detail view (page_events has no creator dimension to scope by). */
export type PulseSnapshot = {
  engagement: KpiAgg;
  site: PageSummary | null;
};

type Options = {
  range: Range;
  hidePreview: boolean;
  /** Site scope from the admin switcher; null = all sites. */
  siteId: string | null;
  /** When set, all queries are scoped to this creator (detail view). */
  creatorId?: string | null;
  /** Cache key suffix so global vs creator queries don't collide. */
  cacheKey: string;
  /** Display/bucketing timezone (operator-local). Falls back to UTC. */
  tz?: string;
  /** Server-side sort for the top-creators query (global view). */
  sort?: "views" | "unique" | "clicks" | "ctr";
  dir?: "asc" | "desc";
  /** Active dashboard view. Queries a view doesn't render stay disabled so
   *  the 30s polling loop only hits the RPCs that are actually on screen. */
  tab: AnalyticsTab;
};

/**
 * Centralized analytics data fetching for both dashboard routes.
 *
 * Global view:   useAnalyticsData({ range, siteId, cacheKey, tab, ... })
 *                → topCreators, pageSummary/pageBreakdown, creatorMap live
 *
 * Creator view:  useAnalyticsData({ range, creatorId, cacheKey, tab, ... })
 *                → site-wide queries (page traffic, top creators) stay off
 *
 * Every query is gated on the active `tab`; the recent-events feed is the one
 * exception — it stays on across tabs because it powers the freshness pill in
 * the always-visible toolbar.
 */
export function useAnalyticsData(opts: Options) {
  const {
    range,
    hidePreview,
    siteId,
    creatorId,
    cacheKey,
    tz,
    sort,
    dir,
    tab,
  } = opts;
  const isCreatorView = !!creatorId;
  const prev = previousRange(range);
  const site = siteId ?? "all";
  const baseOpts = {
    from: range.from,
    to: range.to,
    creatorId: creatorId ?? null,
    hidePreview,
    siteId,
  };
  const ns = isCreatorView ? "c" : "a";

  const onOverview = tab === "overview";
  const onAcquisition = tab === "acquisition";
  const onPages = tab === "pages" && !isCreatorView;
  const onCreators = tab === "creators" && !isCreatorView;
  const onLive = tab === "live";

  const summary = useQuery({
    queryKey: [`${ns}-sum`, site, cacheKey, hidePreview],
    enabled: onOverview,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () => fetchSummary(baseOpts),
  });
  const summaryPrev = useQuery({
    queryKey: [`${ns}-sum-prev`, site, cacheKey, hidePreview],
    enabled: onOverview,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () => fetchSummary({ ...baseOpts, from: prev.from, to: prev.to }),
  });
  const series = useQuery({
    queryKey: [`${ns}-series`, site, cacheKey, hidePreview, tz],
    enabled: onOverview,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () =>
      fetchTimeseries({ ...baseOpts, granularity: range.granularity, tz }),
  });
  // Creator detail shows the link split on its overview; the global dashboard
  // shows it beside the top-creators table on the Creators view.
  const linkBreakdown = useQuery({
    queryKey: [`${ns}-links`, site, cacheKey, hidePreview],
    enabled: onCreators || (isCreatorView && onOverview),
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () => fetchLinkBreakdown(baseOpts),
  });
  const sources = useQuery({
    queryKey: [`${ns}-sources`, site, cacheKey, hidePreview],
    enabled: onAcquisition,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () => fetchSources(baseOpts),
  });
  const countries = useQuery({
    queryKey: [`${ns}-countries`, site, cacheKey, hidePreview],
    enabled: onAcquisition,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () => fetchCountries(baseOpts),
  });

  // Site traffic (page_events). Global view only: a creator detail page is
  // about one creator, and page traffic has no creator dimension to filter on,
  // so running these there would show site-wide totals next to creator-scoped
  // KPIs and read as if they belonged to that creator.
  const pageSummary = useQuery({
    queryKey: ["a-pagesum", site, cacheKey, hidePreview],
    enabled: !isCreatorView && (onOverview || onPages),
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () =>
      fetchPageSummary({ from: range.from, to: range.to, hidePreview, siteId }),
  });
  const pageSummaryPrev = useQuery({
    queryKey: ["a-pagesum-prev", site, cacheKey, hidePreview],
    enabled: !isCreatorView && onOverview,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () =>
      fetchPageSummary({ from: prev.from, to: prev.to, hidePreview, siteId }),
  });
  const pageBreakdown = useQuery({
    queryKey: ["a-pages", site, cacheKey, hidePreview],
    enabled: onPages,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () =>
      fetchPageBreakdown({
        from: range.from,
        to: range.to,
        hidePreview,
        siteId,
      }),
  });

  const topCreators = useQuery({
    queryKey: [
      "a-top",
      site,
      cacheKey,
      hidePreview,
      sort ?? "views",
      dir ?? "desc",
    ],
    enabled: onCreators,
    staleTime: STALE,
    refetchInterval: REFETCH,
    queryFn: () =>
      fetchTopCreators({
        from: range.from,
        to: range.to,
        hidePreview,
        siteId,
        limit: 10,
        sort,
        dir,
      }),
  });

  // Today-vs-yesterday pulse. Deliberately range-independent (its window is
  // always "today"), so the key omits cacheKey and the data survives range
  // switches. The windows are computed inside queryFn so each poll re-anchors
  // "now" instead of freezing it at mount time.
  const pulseScope = [site, creatorId ?? "all", hidePreview];
  const fetchPulse = async (win: {
    from: Date;
    to: Date;
  }): Promise<PulseSnapshot> => {
    const [agg, sitePages] = await Promise.all([
      fetchSummary({
        ...win,
        creatorId: creatorId ?? null,
        hidePreview,
        siteId,
      }),
      isCreatorView
        ? Promise.resolve(null)
        : fetchPageSummary({ ...win, hidePreview, siteId }),
    ]);
    return { engagement: agg.current, site: sitePages };
  };
  const pulseToday = useQuery({
    queryKey: [`${ns}-pulse-today`, ...pulseScope],
    enabled: onOverview,
    staleTime: PULSE_INTERVAL,
    refetchInterval: PULSE_INTERVAL,
    queryFn: () => fetchPulse(pulseWindows().today),
  });
  const pulseYesterday = useQuery({
    queryKey: [`${ns}-pulse-yday`, ...pulseScope],
    enabled: onOverview,
    staleTime: PULSE_INTERVAL,
    refetchInterval: PULSE_INTERVAL,
    queryFn: () => fetchPulse(pulseWindows().yesterday),
  });

  const recent = useQuery({
    // cacheKey (the range) is in the key so the feed re-scopes on range change.
    queryKey: [`${ns}-recent`, site, creatorId ?? "all", hidePreview, cacheKey],
    staleTime: RECENT_INTERVAL,
    refetchInterval: RECENT_INTERVAL,
    // No explicit limit → RECENT_FEED_LIMIT (500). Range-scoped to match the
    // KPIs/charts; returns { rows, total } so the feed can page the newest 500
    // in range and report the true in-range match count. The global feed also
    // merges page visits (event_type "page") so a visitor who lands on the
    // site without opening a profile still shows up; the creator detail feed
    // stays creator-scoped (page visits have no creator dimension).
    queryFn: () =>
      fetchRecentEvents({
        creatorId: creatorId ?? undefined,
        hidePreview,
        siteId,
        from: range.from,
        to: range.to,
        includePages: !isCreatorView,
      }),
  });
  const recentEvents = recent.data?.rows ?? [];
  const recentTotal = recent.data?.total ?? 0;

  // Page-visit rows carry no creator — only look up the ids that exist.
  const ids = [
    ...new Set(
      recentEvents
        .map((e) => e.creator_id)
        .filter((id): id is string => !!id),
    ),
  ];
  const creatorsLookup = useQuery({
    queryKey: ["a-creators-lookup", site, [...ids].sort().join(",")],
    // The lookup only feeds the feed's creator cells + CSV, so it is gated to
    // the live view (and to the global dashboard — the creator detail feed is
    // single-creator and doesn't render a creator column).
    enabled: onLive && !isCreatorView,
    staleTime: 5 * 60_000,
    queryFn: async () => {
      if (ids.length === 0) return [];
      const { data, error } = await supabase
        .from("creators")
        .select("id,name,slug,image")
        .in("id", ids);
      if (error) throw error;
      return data ?? [];
    },
  });

  const creatorMap = useMemo(() => {
    const m = new Map<string, CreatorMapEntry>();
    for (const c of creatorsLookup.data ?? []) {
      m.set(c.id, {
        name: c.name,
        slug: c.slug ?? null,
        image: c.image || null,
      });
    }
    return m;
  }, [creatorsLookup.data]);

  // Gate/query pairs: refreshAll + the toolbar spinner must only touch queries
  // the active view renders — refetch() ignores `enabled`, so refreshing the
  // full list would quietly re-run every disabled RPC on each click.
  const gated: Array<[boolean, UseQueryResult<unknown>]> = [
    [onOverview, summary],
    [onOverview, summaryPrev],
    [onOverview, series],
    [onOverview, pulseToday],
    [onOverview, pulseYesterday],
    [onCreators || (isCreatorView && onOverview), linkBreakdown],
    [onAcquisition, sources],
    [onAcquisition, countries],
    [!isCreatorView && (onOverview || onPages), pageSummary],
    [!isCreatorView && onOverview, pageSummaryPrev],
    [onPages, pageBreakdown],
    [onCreators, topCreators],
    [true, recent],
  ];
  const active = gated.filter(([on]) => on).map(([, q]) => q);
  const isFetching = active.some((q) => q.isFetching);
  const dataUpdatedAt = Math.max(0, ...active.map((q) => q.dataUpdatedAt));
  const latestEventAt = recentEvents[0]?.created_at ?? null;

  function refreshAll() {
    for (const q of active) q.refetch();
  }

  return {
    summary,
    summaryPrev,
    series,
    linkBreakdown,
    sources,
    countries,
    topCreators,
    pageSummary,
    pageSummaryPrev,
    pageBreakdown,
    pulseToday,
    pulseYesterday,
    recent,
    recentEvents,
    recentTotal,
    creatorMap,
    isFetching,
    dataUpdatedAt,
    latestEventAt,
    refreshAll,
  };
}

export type AnalyticsData = ReturnType<typeof useAnalyticsData>;
