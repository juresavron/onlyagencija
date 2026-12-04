import { Link } from "@tanstack/react-router";
import { BarChart3 } from "lucide-react";
import { fmtNum, type TopCreatorRow } from "@/lib/analytics";
import {
  Card,
  SectionHeader,
  EmptyState,
  SortHeader,
  type SortDir,
} from "./primitives";
import { CreatorAvatar } from "./creator-avatar";

type TopCreatorSort = "views" | "unique" | "clicks" | "ctr";

export function TopCreatorsCard({
  rows,
  sort,
  dir,
  onSort,
  className,
}: {
  rows: TopCreatorRow[];
  sort: TopCreatorSort;
  dir: SortDir;
  onSort: (s: TopCreatorSort) => void;
  /** Grid placement is the host view's concern, not this card's. */
  className?: string;
}) {
  return (
    <Card className={className}>
      <SectionHeader
        title="Top creators"
        meta={rows.length > 0 ? `Top ${rows.length}` : undefined}
      />
      <div className="p-4 sm:p-5">
        {rows.length === 0 ? (
          <EmptyState
            title="No creator traffic in this period"
            hint="Creators appear here once their profiles are viewed in the selected range."
          />
        ) : (
          <>
            {/* Mobile cards */}
            <ul className="space-y-2 md:hidden">
              {rows.map((row, i) => (
                <li key={row.creator_id}>
                  <Link
                    to="/admin/analytics/$creatorId"
                    params={{ creatorId: row.creator_id }}
                    search={(prev) => prev}
                    className="flex items-center gap-3 rounded-lg border border-border bg-background p-2.5 transition-colors hover:bg-muted/40 active:bg-muted/60"
                  >
                    <span
                      className={`w-5 shrink-0 text-center text-xs tabular-nums ${i < 3 ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                    >
                      {i + 1}
                    </span>
                    <CreatorAvatar image={row.image} size="h-9 w-9" />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-foreground">
                        {row.name}
                      </div>
                      <div className="mt-0.5 flex flex-wrap gap-x-2 text-[11px] leading-tight text-muted-foreground tabular-nums">
                        <span>{fmtNum(row.views)} views</span>
                        <span>· {fmtNum(row.clicks)} clicks</span>
                        <span>· CTR {row.ctr}%</span>
                      </div>
                    </div>
                    <BarChart3 className="h-4 w-4 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Desktop table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-sm">
                <thead className="border-b border-border text-left">
                  <tr>
                    <th className="py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      #
                    </th>
                    <th className="py-2 pr-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Creator
                    </th>
                    <th className="w-[88px] py-2 px-3 text-right">
                      <SortHeader
                        label="Views"
                        active={sort === "views"}
                        dir={dir}
                        onClick={() => onSort("views")}
                      />
                    </th>
                    <th className="w-[88px] py-2 px-3 text-right">
                      <SortHeader
                        label="Unique"
                        active={sort === "unique"}
                        dir={dir}
                        onClick={() => onSort("unique")}
                      />
                    </th>
                    <th className="w-[88px] py-2 px-3 text-right">
                      <SortHeader
                        label="Clicks"
                        active={sort === "clicks"}
                        dir={dir}
                        onClick={() => onSort("clicks")}
                      />
                    </th>
                    <th className="w-[72px] py-2 px-3 text-right">
                      <SortHeader
                        label="CTR"
                        active={sort === "ctr"}
                        dir={dir}
                        onClick={() => onSort("ctr")}
                      />
                    </th>
                    <th className="py-2 pl-3" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr
                      key={row.creator_id}
                      className="border-b border-border/50 last:border-b-0 hover:bg-muted/30"
                    >
                      <td
                        className={`py-2.5 pr-3 text-xs tabular-nums ${i < 3 ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                      >
                        {i + 1}
                      </td>
                      <td className="py-2.5 pr-3">
                        <Link
                          to="/admin/analytics/$creatorId"
                          params={{ creatorId: row.creator_id }}
                          search={(prev) => prev}
                          className="flex min-w-0 items-center gap-2.5 hover:text-primary"
                        >
                          <CreatorAvatar image={row.image} size="h-8 w-8" />
                          <span className="truncate font-medium text-foreground">
                            {row.name}
                          </span>
                        </Link>
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {fmtNum(row.views)}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-muted-foreground">
                        {fmtNum(row.unique_views)}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums">
                        {fmtNum(row.clicks)}
                      </td>
                      <td className="py-2.5 px-3 text-right tabular-nums text-muted-foreground">
                        {row.ctr}%
                      </td>
                      <td className="py-2.5 pl-3 text-right">
                        <Link
                          to="/admin/analytics/$creatorId"
                          params={{ creatorId: row.creator_id }}
                          search={(prev) => prev}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2 text-[11px] font-medium text-foreground hover:bg-muted"
                        >
                          <BarChart3 className="h-3 w-3" /> Details
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
