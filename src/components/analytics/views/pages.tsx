import { fmtNum, pageLabel, type PageRow } from "@/lib/analytics";
import type { AnalyticsData } from "@/hooks/useAnalyticsData";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { Card, SectionHeader, EmptyState, Shimmer } from "../primitives";
import { PageBars } from "../bars";

/**
 * The page_events breakdown promoted to a full view. Desktop gets the full
 * table (share bar, views, visitors, views-per-visitor ratio); mobile reuses
 * the compact PageBars list, which already carries visitors under each label.
 */
export function PagesView({
  data,
  onRetry,
}: {
  data: AnalyticsData;
  onRetry: () => void;
}) {
  if (data.pageBreakdown.isPending || data.pageSummary.isPending)
    return <PagesSkeleton />;
  if (data.pageBreakdown.isError || data.pageSummary.isError)
    return <QueryErrorCard onRetry={onRetry} />;

  const breakdown = data.pageBreakdown.data ?? { rows: [], max: 1, total: 0 };
  const sums = data.pageSummary.data;

  return (
    <Card>
      <SectionHeader
        title="Pages"
        meta={
          sums
            ? `${fmtNum(sums.pageViews)} views · ${fmtNum(sums.visitors)} visitors in period`
            : undefined
        }
      />
      {breakdown.rows.length === 0 ? (
        <div className="p-4 sm:p-5">
          <EmptyState
            title="No page views in this period"
            hint="Site-wide page tracking (page_events) is newer than creator tracking — ranges before its rollout will stay empty."
          />
        </div>
      ) : (
        <>
          <div className="p-4 md:hidden sm:p-5">
            <PageBars
              rows={{ ...breakdown, total: sums?.pageViews ?? breakdown.total }}
            />
          </div>
          <div className="hidden overflow-x-auto p-4 md:block sm:p-5">
            <PagesTable
              rows={breakdown.rows}
              total={sums?.pageViews ?? breakdown.total}
            />
          </div>
        </>
      )}
    </Card>
  );
}

function PagesTable({ rows, total }: { rows: PageRow[]; total: number }) {
  return (
    <table className="w-full text-sm">
      <thead className="border-b border-border text-left text-[11px] uppercase tracking-wider text-muted-foreground">
        <tr>
          <th className="py-2 pr-3 font-medium">Page</th>
          <th className="w-[30%] py-2 px-3 font-medium">Share</th>
          <th className="py-2 px-3 text-right font-medium">Views</th>
          <th className="py-2 px-3 text-right font-medium">Visitors</th>
          <th className="py-2 pl-3 text-right font-medium">Views / visitor</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const pct = total > 0 ? Math.round((r.views / total) * 100) : 0;
          // Repeat-heaviness of a page: 1.0 means every view is a fresh
          // visitor, higher means people come back to (or paginate within) it.
          const perVisitor = r.visitors > 0 ? r.views / r.visitors : 0;
          return (
            <tr
              key={`${r.pageType}:${r.path}`}
              className="border-b border-border/50 last:border-b-0 hover:bg-muted/30"
            >
              <td className="max-w-[16rem] py-2.5 pr-3">
                <div className="truncate font-medium text-foreground">
                  {pageLabel(r.pageType)}
                </div>
                <div className="truncate text-[11px] text-muted-foreground">
                  {r.path}
                </div>
              </td>
              <td className="py-2.5 px-3">
                <div className="flex items-center gap-2">
                  <div className="relative h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary/70"
                      style={{
                        width: `${pct}%`,
                      }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right text-[11px] tabular-nums text-muted-foreground">
                    {pct}%
                  </span>
                </div>
              </td>
              <td className="py-2.5 px-3 text-right tabular-nums">
                {fmtNum(r.views)}
              </td>
              <td className="py-2.5 px-3 text-right tabular-nums text-muted-foreground">
                {fmtNum(r.visitors)}
              </td>
              <td className="py-2.5 pl-3 text-right tabular-nums text-muted-foreground">
                {r.visitors > 0 ? perVisitor.toFixed(1) : "—"}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

export function PagesSkeleton() {
  return (
    <div className="card-base shadow-[var(--shadow-1)]" aria-hidden>
      <div className="border-b border-border/60 px-4 py-3 sm:px-5">
        <Shimmer className="h-3.5 w-40" />
      </div>
      <div className="space-y-3 p-4 sm:p-5">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Shimmer className="h-6 w-36 shrink-0" />
            <Shimmer className="h-1.5 flex-1 rounded-full" />
            <Shimmer className="h-3 w-24 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
