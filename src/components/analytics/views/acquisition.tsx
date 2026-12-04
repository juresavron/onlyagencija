import type { AnalyticsData } from "@/hooks/useAnalyticsData";
import { Card, SectionHeader, CardLoadError, Shimmer } from "../primitives";
import { SourceBars, CountryBars } from "../bars";
import { UtmCard } from "../utm-card";

/**
 * Where the traffic comes from: sources + countries + UTM campaign detail.
 * All three are attributed on creator_events (a source/country is recorded
 * when a visitor reaches a creator profile), which the header meta spells out
 * so these never read as site-wide arrival numbers.
 */
export function AcquisitionView({
  data,
  scope,
  onRetry,
}: {
  data: AnalyticsData;
  scope: "site" | "creator";
  onRetry: () => void;
}) {
  if (data.sources.isPending || data.countries.isPending)
    return <AcquisitionSkeleton />;

  const profileNoun =
    scope === "creator"
      ? "visits to this profile"
      : "visits to creator profiles";

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        <Card>
          <SectionHeader title="Traffic sources" meta={profileNoun} />
          {data.sources.isError ? (
            <CardLoadError onRetry={onRetry} />
          ) : (
            <div className="p-4 sm:p-5">
              <SourceBars
                rows={
                  data.sources.data ?? {
                    top: [],
                    total: 0,
                    max: 1,
                    restCount: 0,
                  }
                }
              />
            </div>
          )}
        </Card>
        <Card>
          <SectionHeader
            title="Countries"
            meta={countryMeta(data.countries.data?.top.length ?? 0)}
          />
          {data.countries.isError ? (
            <CardLoadError onRetry={onRetry} />
          ) : (
            <div className="p-4 sm:p-5">
              <CountryBars
                rows={data.countries.data ?? { top: [], restCount: 0, max: 1 }}
              />
            </div>
          )}
        </Card>
      </div>

      <UtmCard events={data.recentEvents} total={data.recentTotal} />
    </div>
  );
}

/**
 * The header carries the count because the card body is collapsed to ten rows:
 * without it, "Countries" over ten flags reads as "we saw traffic from ten
 * countries" rather than "here are the ten biggest of forty-six".
 */
function countryMeta(n: number) {
  if (n === 0) return "by profile views";
  return `${n} ${n === 1 ? "country" : "countries"} · by profile views`;
}

export function AcquisitionSkeleton() {
  return (
    <div className="space-y-4 sm:space-y-5" aria-hidden>
      <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
        {Array.from({ length: 2 }).map((_, c) => (
          <div key={c} className="card-base shadow-[var(--shadow-1)]">
            <div className="border-b border-border/60 px-4 py-3 sm:px-5">
              <Shimmer className="h-3.5 w-32" />
            </div>
            <div className="space-y-3 p-4 sm:p-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Shimmer className="h-3 w-24 shrink-0" />
                  <Shimmer className="h-1.5 flex-1 rounded-full" />
                  <Shimmer className="h-3 w-10 shrink-0" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="card-base shadow-[var(--shadow-1)]">
        <div className="border-b border-border/60 px-4 py-3 sm:px-5">
          <Shimmer className="h-3.5 w-28" />
        </div>
        <div className="space-y-2.5 p-4 sm:p-5">
          {Array.from({ length: 4 }).map((_, i) => (
            <Shimmer key={i} className="h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
