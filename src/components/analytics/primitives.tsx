import type { ReactNode } from "react";
import {
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Loader2,
  X,
  type LucideIcon,
} from "lucide-react";
import type { RangeKey } from "@/lib/analytics";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

export const PRESETS: Array<{ k: RangeKey; l: string }> = [
  { k: "24h", l: "24h" },
  { k: "7d", l: "7d" },
  { k: "30d", l: "30d" },
  { k: "90d", l: "90d" },
];

/* -------------------------- Card chrome -------------------------- */

export function Card({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-1)]",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  title,
  meta,
  actions,
  children,
  dense = false,
}: {
  title: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  dense?: boolean;
}) {
  return (
    <header
      className={cn(
        "flex items-center justify-between gap-3 border-b border-border/60 px-4 sm:px-5",
        dense ? "py-2.5" : "py-3 sm:py-3.5",
      )}
    >
      <div className="flex min-w-0 items-baseline gap-2 sm:gap-3">
        <h2 className="shrink-0 text-[12px] font-semibold uppercase tracking-wider text-foreground sm:text-[13px]">
          {title}
        </h2>
        {meta && (
          <span className="truncate text-[11px] text-muted-foreground tabular-nums">
            {meta}
          </span>
        )}
      </div>
      {(actions || children) && (
        <div className="flex shrink-0 items-center gap-2">
          {actions}
          {children}
        </div>
      )}
    </header>
  );
}

/**
 * Labelled band around a KPI row. The dashboard mixes two populations —
 * site-wide page traffic and creator-scoped engagement — and rendered as one
 * flat strip of numbers they invite exactly the wrong comparison (site
 * visitors against profile visitors, as if one were a subset of the other in
 * the way the layout implied). Naming the bands costs one line of chrome and
 * removes the ambiguity.
 */
export function Band({
  title,
  meta,
  children,
}: {
  title: string;
  meta?: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline gap-2 px-0.5">
        <h2 className="text-[12px] font-semibold uppercase tracking-wider text-foreground sm:text-[13px]">
          {title}
        </h2>
        {meta && (
          <span className="truncate text-[11px] text-muted-foreground">
            {meta}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

export function RangeTabs({
  value,
  onChange,
}: {
  value: RangeKey | "custom";
  onChange: (k: RangeKey) => void;
}) {
  return (
    <ToggleGroup
      type="single"
      value={value === "custom" ? "" : value}
      onValueChange={(v) => {
        if (v) onChange(v as RangeKey);
      }}
      className="rounded-lg border border-border bg-muted/40 p-0.5"
    >
      {PRESETS.map((p) => (
        <ToggleGroupItem
          key={p.k}
          value={p.k}
          aria-label={p.l}
          className="h-7 rounded-md px-3 text-xs font-medium text-muted-foreground data-[state=on]:bg-background data-[state=on]:text-foreground data-[state=on]:shadow-[var(--shadow-1)]"
        >
          {p.l}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}

/* -------------------------- States -------------------------- */

/**
 * Empty widget state. `hint` should say what the absence MEANS ("no profile
 * traffic in this period", "only utm-tagged links appear here") — a bare
 * "no data" leaves the operator wondering whether tracking is broken.
 */
export function EmptyState({
  title,
  hint,
  className,
}: {
  title: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-md border border-dashed border-border/70 bg-muted/20 px-4 py-8 text-center",
        className,
      )}
    >
      <p className="text-xs font-medium text-foreground">{title}</p>
      {hint && (
        <p className="mx-auto mt-1 max-w-md text-[11px] leading-relaxed text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}

/** Compact inline "couldn't load" state for a single widget whose aggregation
 *  query failed — keeps a failed card from reading as zero traffic. */
export function CardLoadError({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex items-center gap-2 p-4 text-sm text-muted-foreground sm:p-5">
      <span>Couldn&rsquo;t load.</span>
      <button
        type="button"
        onClick={onRetry}
        className="rounded font-medium text-foreground underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Retry
      </button>
    </div>
  );
}

/** Shimmer block for skeletons that mirror the real layout. */
export function Shimmer({ className }: { className?: string }) {
  return <div aria-hidden className={cn("shimmer rounded", className)} />;
}

export function FullScreenSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30">
      <Loader2 className="h-6 w-6 animate-spin text-primary" />
    </div>
  );
}

export function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span className="h-2 w-2 rounded-full" style={{ background: color }} />
      <span>{label}</span>
    </span>
  );
}

/* -------------------------- Sortable table header -------------------------- */

export type SortDir = "asc" | "desc";

export function SortHeader({
  label,
  active,
  dir,
  onClick,
  align = "right",
}: {
  label: string;
  active: boolean;
  dir: SortDir;
  onClick: () => void;
  align?: "left" | "right";
}) {
  const Arrow = !active
    ? ChevronsUpDown
    : dir === "asc"
      ? ChevronUp
      : ChevronDown;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Sort by ${label} (${active ? dir : "not sorted"})`}
      className={`group inline-flex items-center gap-1 rounded text-[11px] font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"} ${align === "right" ? "justify-end" : "justify-start"}`}
    >
      <span>{label}</span>
      <Arrow
        className={`h-3 w-3 ${active ? "opacity-100" : "opacity-50 group-hover:opacity-90"}`}
      />
    </button>
  );
}

export function ClearFiltersButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 rounded text-[11px] font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <X className="h-3 w-3" /> Clear filters
    </button>
  );
}

/**
 * Segmented control — the network's one look for "pick among a few".
 *
 * Extracted because the event feed grew two of its own: the Time/Sessions
 * switch and the view-type toggle both painted the active segment
 * `bg-foreground text-background`, a hard inversion that appears nowhere else
 * in the product, while RangeTabs and the analytics ViewSwitcher two rows above
 * them used a raised light chip on a sunken track. Three segmented controls in
 * one screenful, in two visual languages.
 *
 * `isActive` is a predicate rather than a value, so the same control serves the
 * single-select switch and the multi-select event-type toggle — the only
 * difference between them is how many segments can be on at once, which is the
 * caller's business.
 */
export function SegmentedToggle<T extends string>({
  items,
  isActive,
  onToggle,
  ariaLabel,
  hideLabelsOnMobile = false,
}: {
  items: ReadonlyArray<{ k: T; l: string; icon?: LucideIcon }>;
  isActive: (k: T) => boolean;
  onToggle: (k: T) => void;
  ariaLabel: string;
  /** Icon-only below sm, for toolbars that must fit on a phone. */
  hideLabelsOnMobile?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex h-8 shrink-0 items-center gap-0.5 rounded-lg border border-border bg-muted/40 p-0.5"
    >
      {items.map(({ k, l, icon: Icon }) => {
        const active = isActive(k);
        return (
          <button
            key={k}
            type="button"
            aria-pressed={active}
            onClick={() => onToggle(k)}
            title={l}
            className={`inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
              active
                ? "bg-background text-foreground shadow-[var(--shadow-1)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {Icon && <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />}
            <span className={hideLabelsOnMobile ? "hidden sm:inline" : ""}>
              {l}
            </span>
          </button>
        );
      })}
    </div>
  );
}
