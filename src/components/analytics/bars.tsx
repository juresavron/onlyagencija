import { useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { fmtNum, flagEmoji, pageLabel, type PageRow } from "@/lib/analytics";
import { EmptyState } from "./primitives";
import {
  COLLAPSED_ROWS,
  showRestRow,
  hiddenRowCount,
  shareOfTotal,
} from "@/lib/analytics-bars";

export function BarList({ children }: { children: ReactNode }) {
  return <ul className="space-y-2.5 min-w-0">{children}</ul>;
}

export function BarRow({
  leading,
  label,
  labelClass,
  labelTitle,
  count,
  max,
  fillClass,
  countClass,
  pctOfTotal,
}: {
  leading?: ReactNode;
  label: ReactNode;
  labelClass: string;
  labelTitle?: string;
  count: number;
  max: number;
  fillClass: string;
  countClass: string;
  pctOfTotal?: number | null;
}) {
  return (
    <li className="flex min-w-0 items-center gap-2 sm:gap-3">
      {leading}
      <span className={labelClass} title={labelTitle}>
        {label}
      </span>
      <div className="relative h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full ${fillClass}`}
          style={{ width: `${Math.max(4, Math.round((count / max) * 100))}%` }}
        />
      </div>
      <span className={countClass}>
        {fmtNum(count)}
        {pctOfTotal != null && (
          <span className="ml-1 text-[10px]">{pctOfTotal}%</span>
        )}
      </span>
    </li>
  );
}

export function CountryBars({
  rows,
}: {
  rows: {
    top: Array<{ code: string; name: string; count: number }>;
    restCount: number;
    max: number;
    /** All country views incl. the long tail, so % is of everything. */
    total?: number;
  };
}) {
  const [showAll, setShowAll] = useState(false);

  if (rows.top.length === 0)
    return (
      <EmptyState
        title="No location data in this period"
        hint="Country is derived from the visitor's IP when a creator profile is viewed — an empty list means no profile traffic, not missing geo."
      />
    );
  const total = rows.total ?? 0;
  const pct = (n: number) => shareOfTotal(n, total);
  const hidden = hiddenRowCount(rows.top.length);
  const visible = showAll ? rows.top : rows.top.slice(0, COLLAPSED_ROWS);
  return (
    <div className="space-y-3">
      {/* Expanded, the list scrolls rather than pushing the UTM card off the
          fold — ~47 countries is a realistic full range. */}
      <div className={showAll ? "max-h-96 overflow-y-auto pr-1" : undefined}>
        <BarList>
          {visible.map((c) => (
            <BarRow
              key={c.code}
              leading={
                <span className="w-5 shrink-0 text-base leading-none sm:w-6">
                  {flagEmoji(c.code === "??" ? null : c.code)}
                </span>
              }
              label={c.name}
              labelClass="w-20 shrink-0 truncate text-xs text-foreground sm:w-32 sm:text-sm"
              count={c.count}
              max={rows.max}
              fillClass="bg-primary/80"
              countClass="w-14 shrink-0 text-right text-[11px] font-medium tabular-nums text-muted-foreground sm:w-16 sm:text-xs"
              pctOfTotal={pct(c.count)}
            />
          ))}
          {/* Only ever the tail past the FETCH limit, which the RPC rolls up
              server-side — never the countries merely collapsed above, or the
              same views would be counted in two rows. */}
          {showRestRow({
            restCount: rows.restCount,
            totalRows: rows.top.length,
            showAll,
          }) && (
            <li className="flex items-center gap-2 text-xs text-muted-foreground sm:gap-3">
              <span className="w-5 shrink-0 sm:w-6">…</span>
              <span className="w-20 shrink-0 sm:w-32">Other</span>
              <div className="min-w-0 flex-1" />
              <span className="w-14 shrink-0 text-right tabular-nums sm:w-16">
                {fmtNum(rows.restCount)}
                {pct(rows.restCount) != null && (
                  <span className="ml-1 text-[10px]">
                    {pct(rows.restCount)}%
                  </span>
                )}
              </span>
            </li>
          )}
        </BarList>
      </div>
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          aria-expanded={showAll}
          className="inline-flex items-center gap-1 rounded text-[11px] font-medium text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {showAll ? (
            <>
              <ChevronUp className="h-3 w-3" /> Show top {COLLAPSED_ROWS}
            </>
          ) : (
            <>
              <ChevronDown className="h-3 w-3" /> Show all {rows.top.length}{" "}
              countries
            </>
          )}
        </button>
      )}
    </div>
  );
}

/**
 * Which pages the traffic lands on. Same visual language as SourceBars — the
 * two answer neighbouring questions ("where from" / "where to") and reading
 * them as one pair is the point, so they deliberately share a skin.
 *
 * The unique-visitor count is shown under the label rather than as a second
 * bar: views and visitors on one row invite the eye to compare two bars whose
 * scales differ, and the ratio between them (how repeat-heavy a page is) reads
 * better as text.
 */
export function PageBars({
  rows,
}: {
  rows: { rows: PageRow[]; max: number; total: number };
}) {
  if (rows.rows.length === 0)
    return (
      <EmptyState
        title="No page views in this period"
        hint="Site-wide page tracking (page_events) is newer than creator tracking — ranges before its rollout will stay empty."
      />
    );
  return (
    <BarList>
      {rows.rows.map((r) => (
        <BarRow
          key={`${r.pageType}:${r.path}`}
          label={
            <span className="flex flex-col leading-tight">
              <span className="truncate">{pageLabel(r.pageType)}</span>
              <span className="truncate text-[10px] font-normal text-muted-foreground">
                {fmtNum(r.visitors)} visitor{r.visitors === 1 ? "" : "s"}
              </span>
            </span>
          }
          labelTitle={`${pageLabel(r.pageType)} — ${r.path}`}
          labelClass="w-28 shrink-0 truncate text-xs font-medium text-foreground sm:w-44 sm:text-sm"
          count={r.views}
          max={Math.max(1, rows.total)}
          fillClass="bg-primary/70"
          countClass="w-14 shrink-0 text-right text-[11px] font-medium tabular-nums text-muted-foreground sm:w-16 sm:text-xs"
          pctOfTotal={shareOfTotal(r.views, rows.total)}
        />
      ))}
    </BarList>
  );
}

export function SourceBars({
  rows,
}: {
  rows: {
    top: Array<{ key: string; label: string; count: number }>;
    total: number;
    max: number;
    restCount: number;
  };
}) {
  if (rows.top.length === 0)
    return (
      <EmptyState
        title="No attributed visits in this period"
        hint="A source is recorded whenever someone lands on a creator profile — empty means no profile traffic, not broken tracking."
      />
    );
  return (
    <BarList>
      {rows.top.map((r) => (
        <BarRow
          key={r.key}
          label={r.label}
          labelTitle={r.label}
          labelClass="w-24 shrink-0 truncate text-xs text-foreground sm:w-40 sm:text-sm"
          count={r.count}
          max={rows.max}
          fillClass="bg-primary/70"
          countClass="w-14 shrink-0 text-right text-[11px] font-medium tabular-nums text-muted-foreground sm:w-16 sm:text-xs"
          pctOfTotal={shareOfTotal(r.count, rows.total)}
        />
      ))}
      {showRestRow({
        restCount: rows.restCount,
        totalRows: rows.top.length,
        showAll: true,
      }) && (
        <li className="flex items-center gap-2 text-xs text-muted-foreground sm:gap-3">
          <span className="w-24 shrink-0 truncate sm:w-40">Other sources</span>
          <div className="min-w-0 flex-1" />
          <span className="w-14 shrink-0 text-right tabular-nums sm:w-16">
            {fmtNum(rows.restCount)}
            {rows.total > 0 && (
              <span className="ml-1 text-[10px]">
                {shareOfTotal(rows.restCount, rows.total)}%
              </span>
            )}
          </span>
        </li>
      )}
    </BarList>
  );
}
