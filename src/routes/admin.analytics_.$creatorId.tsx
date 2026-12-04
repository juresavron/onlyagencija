import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { zodValidator } from "@tanstack/zod-adapter";
import { supabase } from "@/integrations/supabase/client";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { SiInstagram, SiTiktok } from "react-icons/si";
import { resolveRange, operatorTimezone, PERIOD_LABELS } from "@/lib/analytics";
import { publicCreatorUrl } from "@/lib/admin/creators";
import {
  analyticsBaseSearchSchema,
  resolveAnalyticsTab,
  useAnalyticsSearchNav,
  type AnalyticsBaseSearch,
} from "@/lib/analytics-search";
import { copyLink } from "@/lib/clipboard";
import {
  AnalyticsToolbar,
  ViewSwitcher,
  CREATOR_ANALYTICS_TABS,
  ANALYTICS_PANEL_ID,
  AnalyticsFeedCard,
  Card,
  SectionHeader,
  CreatorOverviewView,
  AcquisitionView,
} from "@/components/analytics";
import { PageHeader } from "@/components/admin/PageHeader";
import { useAnalyticsData } from "@/hooks/useAnalyticsData";

type Creator = {
  id: string;
  site_id: string;
  name: string;
  slug: string;
  image: string | null;
  handle: string;
};

type Search = AnalyticsBaseSearch;

export const Route = createFileRoute("/admin/analytics_/$creatorId")({
  validateSearch: zodValidator(analyticsBaseSearchSchema),
  component: CreatorAnalyticsPage,
});

const COPY_LINKS = [
  {
    suffix: "ig",
    label: "Instagram link copied",
    aria: "Copy Instagram link",
    Icon: SiInstagram,
  },
  {
    suffix: "tt",
    label: "TikTok link copied",
    aria: "Copy TikTok link",
    Icon: SiTiktok,
  },
];

function CreatorAnalyticsPage() {
  const { creatorId } = Route.useParams();
  const navigate = Route.useNavigate();
  const search = Route.useSearch();
  const {
    r,
    preview,
    from: fromQ,
    to: toQ,
    view,
    visitor,
    et,
    src,
    lt,
    p,
  } = search;
  // Site-only views (pages, creators) don't exist here; a link carried across
  // from the global dashboard falls back to overview instead of a blank panel.
  const rawTab = resolveAnalyticsTab(search);
  const tab = rawTab === "pages" || rawTab === "creators" ? "overview" : rawTab;
  const range = resolveRange({ r, from: fromQ, to: toQ });
  const hidePreview = !preview;
  const cacheKey =
    range.key === "custom"
      ? `${creatorId}-${fromQ}-${toQ}`
      : `${creatorId}-${r}`;

  const { data: creator, isLoading: creatorLoading } = useQuery({
    queryKey: ["creator-meta", creatorId],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("creators")
        .select("id,site_id,name,slug,image,handle")
        .eq("id", creatorId)
        .maybeSingle();
      if (error) throw error;
      return data as Creator | null;
    },
  });

  // Creator view scopes by creator id — the events belong to the creator's
  // own site, so no additional switcher scoping is applied here. Timestamps
  // render in the operator's own timezone (matches the network dashboard).
  const tz = operatorTimezone();

  const data = useAnalyticsData({
    range,
    hidePreview,
    // creatorId already scopes every RPC to this creator (who belongs to one
    // site), so no site filter is needed. Passing null keeps the query key
    // stable and avoids a re-key + refetch once creator meta resolves.
    siteId: null,
    creatorId,
    cacheKey,
    tz,
    tab,
  });

  const nav = useAnalyticsSearchNav((partial) =>
    navigate({ search: (prev: Search) => ({ ...prev, ...partial }) }),
  );

  const subtitle = [
    creator?.handle ? `@${creator.handle}` : null,
    PERIOD_LABELS[range.key],
    tz,
  ]
    .filter(Boolean)
    .join(" · ");

  // A missing / deleted creator id resolves to null meta. Show an explicit
  // "not found" state rather than a zeroed dashboard (the RPCs return zeros
  // for unknown ids, which would otherwise read as a real, empty creator).
  if (!creatorLoading && !creator) {
    return (
      <main className="mx-auto w-full max-w-7xl space-y-5 overflow-x-hidden px-4 py-6 sm:space-y-6 sm:py-8">
        <BackLink />
        <Card>
          <SectionHeader title="Creator not found" />
          <div className="p-4 text-sm text-muted-foreground sm:p-5">
            This creator doesn&rsquo;t exist or has been removed.
          </div>
        </Card>
      </main>
    );
  }

  const activeTab = CREATOR_ANALYTICS_TABS.find((t) => t.key === tab);

  return (
    <main className="mx-auto w-full max-w-7xl space-y-5 overflow-x-hidden px-4 py-6 sm:space-y-6 sm:py-8">
      <div>
        <BackLink />
        <PageHeader
          eyebrow="Creator analytics"
          title={creator?.name ?? "Creator"}
          description={subtitle}
          media={
            creator?.image ? (
              <img
                src={creator.image}
                alt=""
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-border sm:h-12 sm:w-12"
              />
            ) : (
              <div className="h-11 w-11 shrink-0 rounded-full bg-muted ring-1 ring-border sm:h-12 sm:w-12" />
            )
          }
          actions={
            creator?.slug ? (
              <>
                {COPY_LINKS.map(({ suffix, label, aria, Icon }) => (
                  <button
                    key={suffix}
                    type="button"
                    onClick={() =>
                      copyLink(
                        publicCreatorUrl(creator.site_id, creator.slug, suffix),
                        label,
                      )
                    }
                    className="btn btn-secondary btn-icon"
                    aria-label={aria}
                    title={aria}
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </button>
                ))}
                <Link
                  to="/creator/$slug/{-$src}"
                  params={{ slug: creator.slug, src: undefined }}
                  className="btn btn-secondary btn-sm"
                  aria-label="View public profile"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden />
                  <span className="hidden sm:inline">View profile</span>
                </Link>
              </>
            ) : undefined
          }
        />
      </div>

      <AnalyticsToolbar
        switcher={
          <ViewSwitcher
            tabs={CREATOR_ANALYTICS_TABS}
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
        onRefresh={data.refreshAll}
        isFetching={data.isFetching}
      />

      <div
        id={ANALYTICS_PANEL_ID}
        role="tabpanel"
        aria-label={activeTab?.label ?? "Overview"}
      >
        {tab === "overview" && (
          <CreatorOverviewView data={data} onRetry={data.refreshAll} />
        )}
        {tab === "acquisition" && (
          <AcquisitionView
            data={data}
            scope="creator"
            onRetry={data.refreshAll}
          />
        )}
        {tab === "live" && (
          <AnalyticsFeedCard
            events={data.recentEvents}
            total={data.recentTotal}
            exportPrefix={`events_${cacheKey}`}
            tz={tz}
            search={{ view, visitor, et, src, lt, p }}
            nav={nav}
          />
        )}
      </div>
    </main>
  );
}

function BackLink() {
  return (
    <Link
      from="/admin/analytics/$creatorId"
      to="/admin/analytics"
      search={(prev) => prev}
      className="btn btn-ghost btn-sm -ml-2 mb-3 text-muted-foreground"
      aria-label="Back to analytics"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden />
      Back to analytics
    </Link>
  );
}
