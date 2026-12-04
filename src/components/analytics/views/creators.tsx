import type { AnalyticsData } from "@/hooks/useAnalyticsData";
import { Card, SectionHeader, CardLoadError, Shimmer } from "../primitives";
import type { SortDir } from "../primitives";
import { LinkBreakdownPie } from "../charts";
import { TopCreatorsCard } from "../top-creators-card";

type TopCreatorSort = "views" | "unique" | "clicks" | "ctr";

/** Top-creators leaderboard (server-side sort) + outbound link split. */
export function CreatorsView({
  data,
  sort,
  dir,
  onSort,
  onRetry,
}: {
  data: AnalyticsData;
  sort: TopCreatorSort;
  dir: SortDir;
  onSort: (s: TopCreatorSort) => void;
  onRetry: () => void;
}) {
  if (data.topCreators.isPending || data.linkBreakdown.isPending)
    return <CreatorsSkeleton />;

  return (
    <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
      {data.topCreators.isError ? (
        <Card className="lg:col-span-2">
          <SectionHeader title="Top creators" />
          <CardLoadError onRetry={onRetry} />
        </Card>
      ) : (
        <TopCreatorsCard
          className="lg:col-span-2"
          rows={data.topCreators.data ?? []}
          sort={sort}
          dir={dir}
          onSort={onSort}
        />
      )}

      <Card>
        <SectionHeader title="Link breakdown" meta="share of outbound clicks" />
        {data.linkBreakdown.isError ? (
          <CardLoadError onRetry={onRetry} />
        ) : (
          <div className="p-4 sm:p-5">
            <LinkBreakdownPie slices={data.linkBreakdown.data ?? []} />
          </div>
        )}
      </Card>
    </div>
  );
}

export function CreatorsSkeleton() {
  return (
    <div className="grid gap-4 sm:gap-5 lg:grid-cols-3" aria-hidden>
      <div className="card-base shadow-[var(--shadow-1)] lg:col-span-2">
        <div className="border-b border-border/60 px-4 py-3 sm:px-5">
          <Shimmer className="h-3.5 w-32" />
        </div>
        <div className="space-y-3 p-4 sm:p-5">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Shimmer className="h-8 w-8 rounded-full shrink-0" />
              <Shimmer className="h-3.5 flex-1" />
              <Shimmer className="h-3.5 w-32 shrink-0" />
            </div>
          ))}
        </div>
      </div>
      <div className="card-base shadow-[var(--shadow-1)]">
        <div className="border-b border-border/60 px-4 py-3 sm:px-5">
          <Shimmer className="h-3.5 w-28" />
        </div>
        <div className="flex flex-col items-center gap-4 p-4 sm:p-5">
          <Shimmer className="h-36 w-36 rounded-full" />
          <div className="w-full space-y-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Shimmer key={i} className="h-3 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
