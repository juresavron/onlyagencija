import { useMemo, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  flagEmoji,
  formatTs,
  buildSessions,
  fmtDuration,
  sessionRowMeta,
  type SessionGroup,
} from "@/lib/analytics";
import { CreatorAvatar } from "../creator-avatar";
import {
  SourcePill,
  ActionCell,
  DetailsPanel,
  buildSourceTitle,
  countryText,
} from "./cells";
import { TimelineDot } from "./timeline";
import type { FeedEvent, CreatorMapEntry } from "./types";

export function EventsTable({
  events,
  sessions: sessionsProp,
  creatorMap,
  showCreator = false,
  viewMode = "time",
  tz = "UTC",
  onFocusVisitor,
}: {
  events: FeedEvent[];
  /** Pre-built, already-paged sessions for sessions view (built from the full
   * filtered set upstream so sessions aren't split across page boundaries). */
  sessions?: SessionGroup<FeedEvent>[];
  creatorMap?: Map<string, CreatorMapEntry>;
  showCreator?: boolean;
  viewMode?: "time" | "sessions";
  /** Timestamps render in the operator's browser timezone (fallback UTC). */
  tz?: string;
  onFocusVisitor?: (vid: string) => void;
}) {
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [openSessions, setOpenSessions] = useState<Set<string>>(new Set());

  const toggle = (id: string) =>
    setOpen((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  const toggleSession = (k: string) =>
    setOpenSessions((prev) => {
      const n = new Set(prev);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });

  const sessions = useMemo(
    () =>
      viewMode === "sessions" ? (sessionsProp ?? buildSessions(events)) : [],
    [viewMode, events, sessionsProp],
  );
  const isEmpty =
    viewMode === "sessions" ? sessions.length === 0 : events.length === 0;

  const cols = (showCreator ? 1 : 0) + 5; // time, [creator], source, action, country, chevron
  const sessionCols = cols + 1; // + leading rail column when in sessions

  function renderCreatorCell(e: FeedEvent) {
    if (!showCreator) return null;
    const c = e.creator_id ? creatorMap?.get(e.creator_id) : undefined;
    if (!c) {
      return (
        <td className="hidden px-4 py-2 align-middle text-muted-foreground md:table-cell">
          —
        </td>
      );
    }
    const inner = (
      <span className="flex min-w-0 items-center gap-2">
        <CreatorAvatar image={c.image} size="h-5 w-5" />
        <span className="truncate">{c.name}</span>
      </span>
    );
    return (
      <td className="hidden px-4 py-2 align-middle text-foreground md:table-cell">
        {e.creator_id ? (
          <Link
            to="/admin/analytics/$creatorId"
            params={{ creatorId: e.creator_id }}
            className="inline-flex max-w-[180px] items-center hover:text-primary"
          >
            {inner}
          </Link>
        ) : (
          inner
        )}
      </td>
    );
  }

  function renderEventRow(
    e: FeedEvent,
    opts: {
      rail?: {
        variant: "view" | "click";
        position: "top" | "middle" | "bottom" | "single";
      };
    } = {},
  ) {
    const isOpen = open.has(e.id);
    const colSpan = opts.rail ? sessionCols : cols;
    const main = (
      <tr key={e.id} className="border-t border-border/60 hover:bg-muted/30">
        {opts.rail && (
          <td className="w-6 px-2 py-0 align-stretch sm:pl-5">
            <TimelineDot
              variant={opts.rail.variant}
              position={opts.rail.position}
            />
          </td>
        )}
        <td className="whitespace-nowrap px-3 py-2 align-middle text-[11px] tabular-nums text-muted-foreground sm:px-4">
          {formatTs(e.created_at, tz)}
        </td>
        {renderCreatorCell(e)}
        <td className="px-3 py-2 align-middle sm:px-4">
          <SourcePill source={e.source} title={buildSourceTitle(e)} />
        </td>
        <td className="hidden px-4 py-2 align-middle text-xs sm:table-cell">
          <ActionCell e={e} />
        </td>
        <td className="hidden px-4 py-2 align-middle text-xs text-muted-foreground md:table-cell">
          {countryText(e)}
        </td>
        <td className="px-2 py-2 align-middle text-right">
          <button
            type="button"
            onClick={() => toggle(e.id)}
            aria-label="Details"
            className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </button>
        </td>
      </tr>
    );
    if (!isOpen) return [main];
    return [
      main,
      <tr key={`${e.id}-d`} className="border-t border-border/40 bg-muted/10">
        <td
          colSpan={colSpan}
          className={`px-3 py-2 sm:px-4 ${opts.rail ? "sm:pl-12" : ""}`}
        >
          <DetailsPanel e={e} onFocusVisitor={onFocusVisitor} />
        </td>
      </tr>,
    ];
  }

  /**
   * One event as a stacked card, for the narrow list.
   *
   * The flat feed and the inside of an expanded session rendered this twice,
   * character for character, differing only in whether a timeline rail runs
   * down the left. Two copies of the same forty lines in one file is how the
   * mobile and desktop paths drifted in the first place — every change to what
   * an event shows had to be made in both, and eventually would not be.
   */
  function renderMobileEvent(
    e: FeedEvent,
    rail?: {
      variant: "view" | "click";
      position: "top" | "middle" | "bottom" | "single";
    },
  ) {
    const isOpen = open.has(e.id);
    const c =
      showCreator && e.creator_id ? creatorMap?.get(e.creator_id) : undefined;
    const body = (
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <SourcePill source={e.source} title={buildSourceTitle(e)} />
          <span className="ml-auto text-[11px] tabular-nums text-muted-foreground">
            {formatTs(e.created_at, tz)}
          </span>
          <button
            type="button"
            onClick={() => toggle(e.id)}
            aria-label="Details"
            aria-expanded={isOpen}
            className="shrink-0 rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`}
            />
          </button>
        </div>
        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted-foreground">
          {showCreator && c && (
            <span className="text-foreground">{c.name}</span>
          )}
          <ActionCell e={e} />
          <span>·</span>
          <span>{countryText(e)}</span>
        </div>
        {isOpen && (
          <div className="mt-2">
            <DetailsPanel e={e} onFocusVisitor={onFocusVisitor} />
          </div>
        )}
      </div>
    );
    return (
      <li
        key={e.id}
        className={`px-4 py-3 hover:bg-muted/30 ${rail ? "border-t border-border/60" : ""}`}
      >
        {rail ? (
          <div className="flex gap-3">
            <div className="flex w-3 shrink-0 self-stretch">
              <TimelineDot variant={rail.variant} position={rail.position} />
            </div>
            {body}
          </div>
        ) : (
          body
        )}
      </li>
    );
  }

  function SessionHeaderInline({ s }: { s: SessionGroup<FeedEvent> }) {
    const dur = fmtDuration(+new Date(s.ended_at) - +new Date(s.started_at));
    return (
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
        <SourcePill source={s.source} />
        <span className="text-foreground">
          {s.country ? `${flagEmoji(s.country)} ${s.country}` : "—"}
          {s.city ? ` · ${s.city}` : ""}
        </span>
        <span className="text-muted-foreground">·</span>
        <span className="text-foreground tabular-nums">
          {s.events.length} {s.events.length === 1 ? "event" : "events"}
        </span>
        <span className="text-muted-foreground">
          (
          {[
            s.pageCount > 0 ? `${s.pageCount} page` : null,
            `${s.viewCount} view`,
            `${s.clickCount} click`,
          ]
            .filter(Boolean)
            .join(" · ")}
          )
        </span>
        <span className="text-muted-foreground">·</span>
        <span className="tabular-nums text-muted-foreground">
          {formatTs(s.started_at, tz)} → {formatTs(s.ended_at, tz)} ({dur})
        </span>
        {onFocusVisitor && (
          <button
            type="button"
            onClick={(ev) => {
              ev.stopPropagation();
              onFocusVisitor(s.visitor_id);
            }}
            className="ml-1 rounded-md border border-border bg-background px-1.5 py-0.5 text-[10px] font-medium text-foreground hover:bg-muted"
          >
            visitor {s.visitor_id.slice(0, 8)}…
          </button>
        )}
      </span>
    );
  }

  // Keyboard activation for the session-header rows, which are `role="button"`
  // divs (a real <button> would illegally nest the "visitor" <button>).
  const onSessionKeyDown =
    (k: string) => (ev: KeyboardEvent<HTMLDivElement>) => {
      if (ev.target !== ev.currentTarget) return; // ignore keys from the nested visitor button
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        toggleSession(k);
      }
    };

  return (
    <div className="overflow-hidden">
      {/* Mobile: stacked card list */}
      <ul className="max-h-[44rem] divide-y divide-border/60 overflow-y-auto sm:hidden">
        {isEmpty && (
          <li className="p-8 text-center text-xs text-muted-foreground">
            No events yet
          </li>
        )}
        {viewMode === "sessions"
          ? sessions.map((s) => {
              const sOpen = openSessions.has(s.key);
              const ordered = s.events.slice().reverse(); // newest-first inside session
              const meta = sessionRowMeta(ordered);
              return (
                <li key={s.key} className="bg-muted/20">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleSession(s.key)}
                    onKeyDown={onSessionKeyDown(s.key)}
                    className="flex w-full items-start gap-2 px-4 py-2.5 text-left hover:bg-muted/40"
                  >
                    <ChevronDown
                      className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${sOpen ? "rotate-0" : "-rotate-90"}`}
                    />
                    <SessionHeaderInline s={s} />
                  </div>
                  {sOpen && (
                    <ul className="bg-background">
                      {ordered.map((e, idx) => renderMobileEvent(e, meta[idx]))}
                    </ul>
                  )}
                </li>
              );
            })
          : events.map((e) => renderMobileEvent(e))}
      </ul>

      {/* Desktop / tablet: table */}
      <div className="hidden max-h-[44rem] overflow-y-auto sm:block">
        <table className="w-full text-xs">
          <thead className="sticky top-0 z-10 bg-muted/70 text-left text-[11px] uppercase tracking-wider text-muted-foreground backdrop-blur">
            <tr>
              {viewMode === "sessions" && (
                <th className="w-6 px-2 py-2 sm:pl-5" aria-label="Timeline" />
              )}
              <th className="px-3 py-2 font-medium sm:px-4">Time</th>
              {showCreator && (
                <th className="hidden px-4 py-2 font-medium md:table-cell">
                  Creator
                </th>
              )}
              <th className="px-3 py-2 font-medium sm:px-4">Source</th>
              <th className="hidden px-4 py-2 font-medium sm:table-cell">
                Action
              </th>
              <th className="hidden px-4 py-2 font-medium md:table-cell">
                Country
              </th>
              <th className="px-2 py-2 font-medium" aria-label="Details" />
            </tr>
          </thead>
          <tbody>
            {isEmpty && (
              <tr>
                <td
                  colSpan={viewMode === "sessions" ? sessionCols : cols}
                  className="p-8 text-center text-muted-foreground"
                >
                  No events yet
                </td>
              </tr>
            )}
            {viewMode === "sessions"
              ? sessions.flatMap((s) => {
                  const sOpen = openSessions.has(s.key);
                  const header = (
                    <tr
                      key={s.key}
                      className="border-t border-border/60 bg-muted/30 hover:bg-muted/50"
                    >
                      <td colSpan={sessionCols} className="px-3 py-2 sm:px-4">
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => toggleSession(s.key)}
                          onKeyDown={onSessionKeyDown(s.key)}
                          className="flex w-full items-start gap-2 text-left"
                        >
                          <ChevronDown
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${sOpen ? "rotate-0" : "-rotate-90"}`}
                          />
                          <SessionHeaderInline s={s} />
                        </div>
                      </td>
                    </tr>
                  );
                  if (!sOpen) return [header];
                  const ordered = s.events.slice().reverse(); // newest-first
                  const meta = sessionRowMeta(ordered);
                  const rows = ordered.flatMap((e, idx) =>
                    renderEventRow(e, { rail: meta[idx] }),
                  );
                  return [header, ...rows];
                })
              : events.flatMap((e) => renderEventRow(e))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
