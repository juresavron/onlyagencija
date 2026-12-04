import { useEffect, useMemo, useState } from "react";
import { Download, X } from "lucide-react";
import { buildSessions, buildSessionCsvIndex, formatTs } from "@/lib/analytics";
import { Card, ClearFiltersButton, SegmentedToggle } from "../primitives";
import { rowsToCsv, downloadCsv } from "../csv";
import { EventsTable } from "./table";
import { Pager } from "./pager";
import {
  MultiFilterPopover,
  TipToggle,
  matchSource,
  SOURCE_GROUPS,
  SOURCE_FILTER_KEYS,
  LINK_FILTERS,
  type EventFilter,
  type SourceFilter,
  type LinkFilter,
} from "./filters";
import type { FeedEvent, CreatorMapEntry } from "./types";

const DEFAULT_PAGE_SIZE = 25;

export type RecentEventsCardProps = {
  events: FeedEvent[];
  creatorMap?: Map<string, CreatorMapEntry>;
  showCreator?: boolean;
  /** Offer the "Pages" event-type toggle — set where the feed actually
   *  contains page visits (the global dashboard). */
  showPageFilter?: boolean;
  total: number;
  exportPrefix?: string;
  /** Timestamps render in the operator's browser timezone (fallback UTC). */
  tz?: string;

  /* Optional controlled state — when omitted, falls back to internal useState. */
  viewMode?: "time" | "sessions";
  onViewModeChange?: (v: "time" | "sessions") => void;
  visitor?: string | null;
  onVisitorChange?: (v: string | null) => void;
  eventTypes?: EventFilter[];
  onEventTypesChange?: (v: EventFilter[]) => void;
  sources?: SourceFilter[];
  onSourcesChange?: (v: SourceFilter[]) => void;
  linkTypes?: LinkFilter[];
  onLinkTypesChange?: (v: LinkFilter[]) => void;
  page?: number;
  onPageChange?: (p: number) => void;
  pageSize?: number;
};

function useControlled<T>(
  controlled: T | undefined,
  initial: T,
): [T, (v: T) => void] {
  const [local, setLocal] = useState<T>(initial);
  const isControlled = controlled !== undefined;
  return [
    isControlled ? (controlled as T) : local,
    isControlled ? () => {} : setLocal,
  ];
}

export function RecentEventsCard(props: RecentEventsCardProps) {
  const {
    events,
    creatorMap,
    showCreator,
    showPageFilter,
    total,
    exportPrefix = "events",
    tz,
    pageSize = DEFAULT_PAGE_SIZE,
  } = props;

  const [viewMode, setViewModeLocal] = useControlled(
    props.viewMode,
    "time" as "time" | "sessions",
  );
  const setViewMode = (v: "time" | "sessions") =>
    props.onViewModeChange ? props.onViewModeChange(v) : setViewModeLocal(v);

  const [visitor, setVisitorLocal] = useControlled<string | null>(
    props.visitor ?? undefined,
    null,
  );
  const setVisitor = (v: string | null) =>
    props.onVisitorChange ? props.onVisitorChange(v) : setVisitorLocal(v);

  const [eventTypes, setEventTypesLocal] = useControlled<EventFilter[]>(
    props.eventTypes,
    [],
  );
  const setEventTypes = (v: EventFilter[]) =>
    props.onEventTypesChange
      ? props.onEventTypesChange(v)
      : setEventTypesLocal(v);

  const [sources, setSourcesLocal] = useControlled<SourceFilter[]>(
    props.sources,
    [],
  );
  const setSources = (v: SourceFilter[]) =>
    props.onSourcesChange ? props.onSourcesChange(v) : setSourcesLocal(v);

  const [linkTypes, setLinkTypesLocal] = useControlled<LinkFilter[]>(
    props.linkTypes,
    [],
  );
  const setLinkTypes = (v: LinkFilter[]) =>
    props.onLinkTypesChange ? props.onLinkTypesChange(v) : setLinkTypesLocal(v);

  const [page, setPageLocal] = useControlled(props.page, 1);
  const setPage = (p: number) =>
    props.onPageChange ? props.onPageChange(p) : setPageLocal(p);

  const filtered = useMemo(() => {
    const etSet = new Set(eventTypes);
    const srcSet = new Set(sources);
    const ltSet = new Set(linkTypes);
    return events.filter((e) => {
      if (visitor && e.visitor_id !== visitor) return false;
      if (etSet.size > 0 && !etSet.has(e.event_type as EventFilter))
        return false;
      if (srcSet.size > 0) {
        const matches = Array.from(srcSet).some((s) => matchSource(e, s));
        if (!matches) return false;
      }
      if (ltSet.size > 0) {
        if (!e.link_type || !ltSet.has(e.link_type as LinkFilter)) return false;
      }
      return true;
    });
  }, [events, eventTypes, sources, linkTypes, visitor]);

  const hasFilters =
    eventTypes.length + sources.length + linkTypes.length > 0 || !!visitor;

  // Sessions are built from the FULL filtered set, then paged by session, so a
  // session that spans a page boundary keeps its correct event count/duration.
  const sessions = useMemo(
    () => (viewMode === "sessions" ? buildSessions(filtered) : []),
    [viewMode, filtered],
  );

  // Rows paged in Time mode, sessions paged in Sessions mode.
  const pageCount = viewMode === "sessions" ? sessions.length : filtered.length;

  // Reset page when the paged count shrinks under current page
  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(pageCount / pageSize));
    if (page > totalPages) setPage(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageCount, pageSize]);

  const pageEvents = useMemo(() => {
    const startIdx = (page - 1) * pageSize;
    return filtered.slice(startIdx, startIdx + pageSize);
  }, [filtered, page, pageSize]);

  const pageSessions = useMemo(() => {
    const startIdx = (page - 1) * pageSize;
    return sessions.slice(startIdx, startIdx + pageSize);
  }, [sessions, page, pageSize]);

  function clearAll() {
    setEventTypes([]);
    setSources([]);
    setLinkTypes([]);
    setVisitor(null);
    setPage(1);
  }

  function exportCsv() {
    const headers = [
      "Time",
      "Type",
      "Link",
      "Placement",
      "Sent by",
      "Page",
      "Creator",
      "Country",
      "City",
      "Source",
      "Referrer",
      "Landing",
      "UTM source",
      "UTM medium",
      "UTM campaign",
      "UTM content",
      "UTM term",
      "Visitor",
      "Session ID",
      "Session #",
      "Event ID",
      "Preview",
    ];
    const keys = [
      "created_at",
      "event_type",
      "link_type",
      "placement",
      "assist",
      "path",
      "creator",
      "country",
      "city",
      "source",
      "referrer",
      "landing_path",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
      "visitor_id",
      "session_id",
      "session_index",
      "event_id",
      "is_preview",
    ];
    const sessionMap = buildSessionCsvIndex(buildSessions(filtered));
    const rows = filtered.map((e) => {
      const sm = sessionMap.get(e.id);
      return {
        created_at: formatTs(e.created_at, tz),
        event_type: e.event_type,
        link_type: e.link_type ?? "",
        placement: e.placement ?? "",
        assist: e.assist ?? "",
        path: e.path ?? "",
        creator: (e.creator_id && creatorMap?.get(e.creator_id)?.name) ?? "",
        country: e.country ?? "",
        city: e.city ?? "",
        source: e.source ?? "",
        referrer: e.referrer ?? "",
        landing_path: e.landing_path ?? "",
        utm_source: e.utm_source ?? "",
        utm_medium: e.utm_medium ?? "",
        utm_campaign: e.utm_campaign ?? "",
        utm_content: e.utm_content ?? "",
        utm_term: e.utm_term ?? "",
        visitor_id: e.visitor_id ?? "",
        session_id: sm?.sid ?? "",
        session_index: sm ? String(sm.idx) : "",
        event_id: e.event_id ?? e.id,
        is_preview: e.is_preview ? "yes" : "no",
      };
    });
    const csv = rowsToCsv(headers, rows, keys);
    const stamp = new Date().toISOString().slice(0, 10);
    downloadCsv(`${exportPrefix}_${stamp}.csv`, csv);
  }

  return (
    <Card>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-b border-border px-4 py-3 sm:px-5 sm:py-3.5">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:gap-x-3">
          <h2 className="shrink-0 text-[12px] font-semibold uppercase tracking-wider text-foreground sm:text-[13px]">
            Recent events
          </h2>
          <span className="text-[10px] text-muted-foreground tabular-nums sm:text-[11px]">
            {hasFilters ? `${filtered.length} filtered · ` : ""}
            {events.length} of {total}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <SegmentedToggle
            items={[
              { k: "time", l: "Time" },
              { k: "sessions", l: "Sessions" },
            ]}
            isActive={(k) => viewMode === k}
            onToggle={(k) => setViewMode(k)}
            ariaLabel="Group events by"
          />
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="btn btn-secondary btn-sm h-8 disabled:cursor-not-allowed disabled:opacity-40"
            title="Export all filtered events (all pages) to CSV"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span className="hidden sm:inline">CSV</span>
          </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border bg-muted/20 px-4 py-2.5 sm:px-5">
        <TipToggle
          value={eventTypes}
          onChange={(v) => {
            setEventTypes(v);
            setPage(1);
          }}
          showPage={showPageFilter}
        />
        <MultiFilterPopover
          label="Source"
          options={SOURCE_FILTER_KEYS.map((k) => ({
            k,
            l: SOURCE_GROUPS[k].label,
          }))}
          value={sources}
          onChange={(v) => {
            setSources(v);
            setPage(1);
          }}
        />
        <MultiFilterPopover
          label="Action"
          options={LINK_FILTERS.map((f) => ({ k: f.k, l: f.l }))}
          value={linkTypes}
          onChange={(v) => {
            setLinkTypes(v);
            setPage(1);
          }}
        />
        {visitor && (
          <button
            type="button"
            onClick={() => setVisitor(null)}
            className="chip chip-sm chip-active h-8 gap-1.5"
            title="Clear visitor filter"
          >
            <span>Visitor {visitor.slice(0, 8)}…</span>
            <X className="h-3 w-3" />
          </button>
        )}
        {hasFilters && (
          <div className="ml-auto">
            <ClearFiltersButton onClick={clearAll} />
          </div>
        )}
      </div>

      {hasFilters && filtered.length > 0 && filtered.length < 5 && (
        <div className="border-b border-border bg-muted/10 px-4 py-2 text-[11px] text-muted-foreground sm:px-5">
          Too few results — clear filters to see more of the loaded events.
        </div>
      )}

      {events.length < total && (
        <div className="border-b border-border bg-muted/10 px-4 py-2 text-[11px] text-muted-foreground sm:px-5">
          Showing the {events.length.toLocaleString("en-GB")} most recent of{" "}
          {total.toLocaleString("en-GB")} events. Older events beyond this
          window aren&rsquo;t loaded.
        </div>
      )}

      {hasFilters && filtered.length === 0 ? (
        <div className="px-4 py-10 text-center text-xs text-muted-foreground sm:px-5">
          No events match your filters.
          <button
            type="button"
            onClick={clearAll}
            className="ml-2 font-medium text-foreground underline-offset-2 hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <EventsTable
          events={pageEvents}
          sessions={pageSessions}
          creatorMap={creatorMap}
          showCreator={showCreator}
          viewMode={viewMode}
          tz={tz}
          onFocusVisitor={(vid) => {
            setVisitor(vid);
            setPage(1);
          }}
        />
      )}

      <Pager
        page={page}
        pageSize={pageSize}
        total={pageCount}
        onChange={setPage}
      />
    </Card>
  );
}
