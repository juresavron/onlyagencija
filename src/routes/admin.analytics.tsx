import { useQueryClient } from "@tanstack/react-query";
import { WebsiteTraffic } from "@/components/analytics/website-traffic";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { resolveRange, operatorTimezone, PERIOD_LABELS } from "@/lib/analytics";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import {
  analyticsBaseSearchSchema,
  resolveAnalyticsTab,
  useAnalyticsSearchNav,
} from "@/lib/analytics-search";
import {
  AnalyticsToolbar,
  ViewSwitcher,
  GLOBAL_ANALYTICS_TABS,
  ANALYTICS_PANEL_ID,
  AnalyticsFeedCard,
  OverviewView,
  AcquisitionView,
  PagesView,
  CreatorsView,
} from "@/components/analytics";
import { PageHeader } from "@/components/admin/PageHeader";
import { useAnalyticsData } from "@/hooks/useAnalyticsData";

const searchSchema = analyticsBaseSearchSchema.extend({
  sort: fallback(z.enum(["views", "unique", "clicks", "ctr"]), "views").default(
    "views",
  ),
  dir: fallback(z.enum(["asc", "desc"]), "desc").default("desc"),
});

type Search = z.infer<typeof searchSchema>;

export const Route = createFileRoute("/admin/analytics")({
  validateSearch: zodValidator(searchSchema),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const queryClient = useQueryClient();
  const navigate = useNavigate({ from: "/admin/analytics" });
  const { siteId } = useSiteSwitcher();
  const search = Route.useSearch();
  const { r, preview, from, to, sort, dir, view, visitor, et, src, lt, p } =
    search;
  const tab = resolveAnalyticsTab(search);
  const range = resolveRange({ r, from, to });
  const hidePreview = !preview;
  // Admin analytics renders in the operator's own timezone across the feed,
  // chart and freshness pill (not per-site / UTC) so times match their clock.
  const tz = operatorTimezone();
  const cacheKey = range.key === "custom" ? `${from}-${to}` : r;

  const data = useAnalyticsData({
    range,
    hidePreview,
    siteId,
    cacheKey,
    tz,
    sort,
    dir,
    tab,
  });

  const nav = useAnalyticsSearchNav((partial) =>
    navigate({ search: (prev: Search) => ({ ...prev, ...partial }) }),
  );

  function setSort(nextSort: Search["sort"]) {
    navigate({
      search: (p: Search) => {
        if (p.sort === nextSort)
          return { ...p, dir: p.dir === "desc" ? "asc" : "desc" };
        return { ...p, sort: nextSort, dir: "desc" };
      },
    });
  }

  const activeTab = GLOBAL_ANALYTICS_TABS.find((t) => t.key === tab);

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 overflow-x-hidden px-4 py-6 sm:space-y-6">
      <PageHeader
        title="Analytics"
        description={
          <span>
            <span className="hidden sm:inline">
              {PERIOD_LABELS[range.key]} ·{" "}
              {range.granularity === "hour" ? "by hour" : "by day"} · {tz} ·
              metrics 30s · feed 15s
            </span>
            <span className="sm:hidden">
              {PERIOD_LABELS[range.key]} · live 15s
            </span>
          </span>
        }
      />
      <AnalyticsToolbar
        switcher={
          <ViewSwitcher
            tabs={GLOBAL_ANALYTICS_TABS}
            value={tab}
            onChange={nav.onTabChange}
          />
        }
        range={range}
        onRangeChange={nav.onRangeChange}
        customRange={{ from: range.from, to: range.to }}
        onCustomApply={nav.onCustomApply}
        latest={data.latestEventAt}
        updatedAt={data.dataUpdatedAt}
        onRefresh={() => {
          data.refreshAll();
          void queryClient.invalidateQueries({ queryKey: ["website-series"] });
        }}
        isFetching={data.isFetching}
      />

      <div
        id={ANALYTICS_PANEL_ID}
        role="tabpanel"
        aria-label={activeTab?.label ?? "Overview"}
      >
        {tab === "overview" && (
          <OverviewView
            data={data}
            onRetry={data.refreshAll}
            websiteTraffic={
              <WebsiteTraffic
                range={range}
                siteId={siteId}
                hidePreview={hidePreview}
                tz={tz}
              />
            }
          />
        )}
        {tab === "acquisition" && (
          <AcquisitionView data={data} scope="site" onRetry={data.refreshAll} />
        )}
        {tab === "pages" && <PagesView data={data} onRetry={data.refreshAll} />}
        {tab === "creators" && (
          <CreatorsView
            data={data}
            sort={sort}
            dir={dir}
            onSort={setSort}
            onRetry={data.refreshAll}
          />
        )}
        {tab === "live" && (
          <AnalyticsFeedCard
            events={data.recentEvents}
            total={data.recentTotal}
            exportPrefix={`events_${siteId ?? "all"}_${cacheKey}`}
            showCreator
            showPageFilter
            creatorMap={data.creatorMap}
            tz={tz}
            search={{ view, visitor, et, src, lt, p }}
            nav={nav}
          />
        )}
      </div>
    </main>
  );
}
