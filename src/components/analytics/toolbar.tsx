import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import {
  CalendarIcon,
  Compass,
  FileText,
  LayoutDashboard,
  Radio,
  RefreshCw,
  Users,
  type LucideIcon,
} from "lucide-react";
import { toYMD, type Range, type RangeKey } from "@/lib/analytics";
import type { AnalyticsTab } from "@/lib/analytics-search";
import { RangeTabs } from "./primitives";
import { DateRangePopover } from "./date-range-popover";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

/* -------------------------- View switcher -------------------------- */

export type AnalyticsTabDef = {
  key: AnalyticsTab;
  label: string;
  icon: LucideIcon;
};

export const GLOBAL_ANALYTICS_TABS: ReadonlyArray<AnalyticsTabDef> = [
  { key: "overview", label: "Overview", icon: LayoutDashboard },
  { key: "acquisition", label: "Acquisition", icon: Compass },
  { key: "pages", label: "Pages", icon: FileText },
  { key: "creators", label: "Creators", icon: Users },
  { key: "live", label: "Live feed", icon: Radio },
];

/** Creator detail has no site-wide views (Pages, Creators). */
export const CREATOR_ANALYTICS_TABS: ReadonlyArray<AnalyticsTabDef> =
  GLOBAL_ANALYTICS_TABS.filter(
    (t) => t.key === "overview" || t.key === "acquisition" || t.key === "live",
  );

/** Id shared with the routes' view container so tab → panel wiring is real. */
export const ANALYTICS_PANEL_ID = "analytics-view-panel";

/**
 * Segmented view switcher, URL-persisted by the caller. Proper tablist
 * semantics: one tab stop, Left/Right arrows move selection (selection follows
 * focus — each view is cheap to mount since its queries are cached/gated).
 */
export function ViewSwitcher({
  tabs,
  value,
  onChange,
}: {
  tabs: ReadonlyArray<AnalyticsTabDef>;
  value: AnalyticsTab;
  onChange: (t: AnalyticsTab) => void;
}) {
  const refs = useRef(new Map<AnalyticsTab, HTMLButtonElement | null>());

  function onKeyDown(ev: KeyboardEvent<HTMLDivElement>) {
    if (ev.key !== "ArrowLeft" && ev.key !== "ArrowRight") return;
    ev.preventDefault();
    const idx = tabs.findIndex((t) => t.key === value);
    const step = ev.key === "ArrowRight" ? 1 : tabs.length - 1;
    const next = tabs[(idx + step) % tabs.length];
    onChange(next.key);
    refs.current.get(next.key)?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="Analytics views"
      onKeyDown={onKeyDown}
      className="flex w-fit max-w-full items-center gap-0.5 overflow-x-auto rounded-lg border border-border bg-muted/40 p-0.5"
    >
      {tabs.map((t) => {
        const active = t.key === value;
        const Icon = t.icon;
        return (
          <button
            key={t.key}
            ref={(el) => {
              refs.current.set(t.key, el);
            }}
            type="button"
            role="tab"
            aria-selected={active}
            aria-controls={ANALYTICS_PANEL_ID}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(t.key)}
            className={cn(
              "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-3",
              active
                ? "bg-background text-foreground shadow-[var(--shadow-1)]"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden />
            <span>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------- Toolbar chrome -------------------------- */

export function RefreshButton({
  onClick,
  busy,
}: {
  onClick: () => void;
  busy: boolean;
}) {
  return (
    <Button
      onClick={onClick}
      disabled={busy}
      variant="outline"
      size="sm"
      className="h-8 gap-1.5 px-2 sm:px-3"
      aria-label="Refresh"
    >
      <RefreshCw className={cn("h-3.5 w-3.5", busy && "animate-spin")} />
      <span className="hidden sm:inline">Refresh</span>
    </Button>
  );
}

export function FreshnessIndicator({
  latest,
  updatedAt,
}: {
  latest: string | null;
  updatedAt: number;
}) {
  // Re-render on a timer so the "x min ago" copy tracks wall-clock time.
  const [, tick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => tick((n) => n + 1), 15_000);
    return () => clearInterval(id);
  }, []);
  if (!latest) return null;
  const diffMs = Date.now() - new Date(latest).getTime();
  const mins = Math.max(0, Math.floor(diffMs / 60000));
  const stale = !updatedAt || Date.now() - updatedAt > 120_000;
  const ago =
    mins < 1
      ? "just now"
      : mins === 1
        ? "1 min ago"
        : mins < 60
          ? `${mins} min ago`
          : `${Math.floor(mins / 60)}h ago`;
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="hidden h-8 items-center gap-2 rounded-md border border-border bg-background/60 px-2.5 text-[11px] font-medium text-muted-foreground sm:inline-flex">
            <span className="relative flex h-2 w-2">
              <span
                className={cn(
                  "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
                  stale ? "bg-[var(--warning)]" : "bg-[var(--success)]",
                )}
              />
              <span
                className={cn(
                  "relative inline-flex h-2 w-2 rounded-full",
                  stale ? "bg-[var(--warning)]" : "bg-[var(--success)]",
                )}
              />
            </span>
            <span className="hidden md:inline">
              {stale ? "Refresh delayed" : "Updated"}
            </span>
            <span className="text-muted-foreground/70">Last visit {ago}</span>
          </div>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          <div className="text-xs">
            <div>Last event: {new Date(latest).toLocaleString("en-GB")}</div>
            <div className="text-muted-foreground">
              Fetched: {new Date(updatedAt).toLocaleTimeString("en-GB")}
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

/**
 * Sticky control bar: view switcher on the left, range + freshness + refresh
 * on the right (stacked on small screens). Sticky because the switcher and
 * range are THE navigation for the whole dashboard — they must survive
 * scrolling through a long table or feed.
 */
export function AnalyticsToolbar({
  switcher,
  range,
  onRangeChange,
  customRange,
  onCustomApply,
  latest,
  updatedAt,
  onRefresh,
  isFetching,
}: {
  switcher?: ReactNode;
  range: Range;
  onRangeChange: (k: RangeKey) => void;
  customRange: { from: Date; to: Date };
  onCustomApply: (r: { from: string; to: string } | null) => void;
  latest: string | null;
  updatedAt: number;
  onRefresh: () => void;
  isFetching: boolean;
}) {
  const isCustom = range.key === "custom";
  // Shadow appears only once the bar is actually stuck — a permanently
  // shadowed bar reads as a second page header.
  const sentinelRef = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <>
      <div ref={sentinelRef} aria-hidden className="h-px -translate-y-px" />
      <div
        className={cn(
          "sticky top-14 z-20 -mx-4 border-b border-border/60 bg-background/85 px-4 py-2 backdrop-blur transition-shadow supports-[backdrop-filter]:bg-background/70 sm:py-2.5",
          stuck && "shadow-[0_4px_12px_-8px_rgba(0,0,0,0.25)]",
        )}
      >
        <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
          {switcher}
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
              <RangeTabs value={range.key} onChange={onRangeChange} />
              <DateRangePopover
                value={customRange}
                isCustom={isCustom}
                onApply={onCustomApply}
                trigger={
                  <Button
                    type="button"
                    variant={isCustom ? "default" : "ghost"}
                    size="sm"
                    className="h-8 shrink-0 gap-1.5 px-2 text-xs sm:px-3"
                    aria-label="Custom range"
                  >
                    <CalendarIcon className="h-3.5 w-3.5" />
                    <span className={isCustom ? "" : "hidden sm:inline"}>
                      {isCustom
                        ? `${toYMD(customRange.from)} → ${toYMD(customRange.to)}`
                        : "Custom"}
                    </span>
                  </Button>
                }
              />
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <FreshnessIndicator latest={latest} updatedAt={updatedAt} />
              <RefreshButton onClick={onRefresh} busy={isFetching} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
