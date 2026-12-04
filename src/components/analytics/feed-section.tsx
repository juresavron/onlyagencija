import { AnalyticsErrorBoundary } from "./error-boundary";
import {
  RecentEventsCard,
  type FeedEvent,
  type CreatorMapEntry,
} from "./events";
import type {
  AnalyticsBaseSearch,
  AnalyticsSearchNav,
} from "@/lib/analytics-search";

/**
 * The "Recent events" card wired to a route's URL search, shared by the
 * global and per-creator analytics routes.
 */
export function AnalyticsFeedCard({
  events,
  total,
  exportPrefix,
  showCreator,
  showPageFilter,
  creatorMap,
  tz,
  search,
  nav,
}: {
  events: FeedEvent[];
  total: number;
  exportPrefix: string;
  showCreator?: boolean;
  /** Offer the "Pages" event-type toggle (global feed only — the creator
   *  detail feed carries no page visits). */
  showPageFilter?: boolean;
  creatorMap?: Map<string, CreatorMapEntry>;
  /** Timestamps render in the operator's browser timezone (fallback UTC). */
  tz?: string;
  search: Pick<
    AnalyticsBaseSearch,
    "view" | "visitor" | "et" | "src" | "lt" | "p"
  >;
  nav: AnalyticsSearchNav;
}) {
  return (
    <AnalyticsErrorBoundary label="recent-events">
      <RecentEventsCard
        events={events}
        showCreator={showCreator}
        showPageFilter={showPageFilter}
        creatorMap={creatorMap}
        tz={tz}
        total={total}
        exportPrefix={exportPrefix}
        viewMode={search.view}
        onViewModeChange={nav.onViewModeChange}
        visitor={search.visitor ?? null}
        onVisitorChange={nav.onVisitorChange}
        eventTypes={search.et}
        onEventTypesChange={nav.onEventTypesChange}
        sources={search.src}
        onSourcesChange={nav.onSourcesChange}
        linkTypes={search.lt}
        onLinkTypesChange={nav.onLinkTypesChange}
        page={search.p}
        onPageChange={nav.onPageChange}
      />
    </AnalyticsErrorBoundary>
  );
}
