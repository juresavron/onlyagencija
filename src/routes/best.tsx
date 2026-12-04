import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorCardSkeletonGrid } from "@/components/CreatorCardSkeleton";
import { CreatorGrid } from "@/components/CreatorGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { BlogGuideLink } from "@/components/BlogGuideLink";
import { getBlogGuide } from "@/tenants/content/blog";
import { bestCreatorsQueryOptions, useBestCreators } from "@/lib/useCreators";
import {
  getMarketShortlistCopy,
  selectMarketShortlist,
} from "@/lib/market-shortlist";
import {
  breadcrumbSchema,
  canonical,
  jsonLd,
  collectionPageSchema,
  buildMeta,
  creatorListItems,
} from "@/lib/seo";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";

const TOP_N = 10;

export const Route = createFileRoute("/best")({
  loader: async ({ context }) => {
    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const [data, guide] = await Promise.all([
      context.queryClient.ensureQueryData(
        bestCreatorsQueryOptions(
          tenant.key,
          getMarketShortlistCopy(tenant) ? undefined : TOP_N,
        ),
      ),
      getBlogGuide(tenant.key, (post) => post.directoryLink === "/best"),
    ]);
    return { creators: data ?? [], guide };
  },
  head: ({ match, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const list = loaderData?.creators ?? [];
    const copy = getMarketShortlistCopy(t);
    const title = copy
      ? `${copy.title} | ${t.name}`
      : msg(m, "dir.best.metaTitle", { ...tp, site: t.name });
    const desc =
      copy?.intro ?? msg(m, "dir.best.metaDesc", { ...tp, site: t.name });
    const ranked = copy
      ? selectMarketShortlist(t, list).map(({ creator }) => creator)
      : list;
    const url = canonical(t, "/best");
    return {
      // The title follows the listing-title policy. No editorial review date
      // is claimed here until a genuine review timestamp is recorded.
      ...buildMeta(t, {
        title,
        description: desc,
        path: "/best",
        dated: !copy && list.length > 0,
      }),
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            { name: msg(m, "nav.best", tp), url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: copy?.title ?? msg(m, "dir.best.h1", tp),
            description: desc,
            items: creatorListItems(t, ranked, TOP_N),
          }),
        ),
      ],
    };
  },
  component: BestPage,
});

function BestPage() {
  const { guide } = Route.useLoaderData();
  const t = useT();
  const tenant = useTenant();
  const copy = getMarketShortlistCopy(tenant);
  const { data: list = [], isLoading } = useBestCreators(
    copy ? undefined : TOP_N,
  );
  const recommendations = list.slice(0, TOP_N);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.best") },
          ]}
          title={copy?.title ?? t("dir.best.h1")}
          lead={
            copy?.intro ??
            t("dir.best.lead", { count: list.length, site: tenant.name })
          }
        />

        {copy && (
          <MarketShortlistGuide
            tenant={tenant}
            copy={copy}
            shortlist={selectMarketShortlist(tenant, list)}
            isLoading={isLoading}
          />
        )}

        {copy && recommendations.length > 0 && (
          <h2 className="h3 mb-3 text-center">{copy.recommended}</h2>
        )}
        {recommendations.length > 0 && (
          <p className="copy mx-auto mb-6 max-w-prose text-center">
            {t("dir.best.methodology")}
          </p>
        )}

        {isLoading ? (
          <CreatorCardSkeletonGrid count={8} />
        ) : recommendations.length === 0 ? (
          <div className="card-base relative overflow-hidden p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h2 className="h3">{t("dir.empty.launchTitle")}</h2>
            <p className="copy mx-auto mt-2 max-w-md">
              {t("dir.empty.launchBody")}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <Link to="/add-profile" className="btn btn-primary btn-sm">
                {t("dir.city.addProfile")}
              </Link>
            </div>
          </div>
        ) : (
          <CreatorGrid>
            {recommendations.map((c, i) => (
              <CreatorCard
                key={c.slug}
                creator={c}
                priority={i < 4}
                rank={copy ? undefined : i + 1}
              />
            ))}
          </CreatorGrid>
        )}
        {guide && <BlogGuideLink guide={guide} />}
      </PageShell>
      <SiteFooter />
    </div>
  );
}

function MarketShortlistGuide({
  tenant,
  copy,
  shortlist,
  isLoading,
}: {
  tenant: SiteConfig;
  copy: NonNullable<ReturnType<typeof getMarketShortlistCopy>>;
  shortlist: ReturnType<typeof selectMarketShortlist>;
  isLoading: boolean;
}) {
  const date = new Intl.DateTimeFormat(tenant.locale.intl, {
    dateStyle: "medium",
    timeZone: "UTC",
  });
  const price = new Intl.NumberFormat(tenant.locale.intl, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code",
  });

  return (
    <section className="card-base mx-auto mb-10 max-w-3xl p-5 md:p-8">
      <h2 className="h3">{copy.guide}</h2>
      <p className="copy mt-3">{copy.criteria}</p>
      <p className="copy mt-3">{copy.prices}</p>
      {!isLoading && (
        <div className="mt-6">
          <h3 className="font-semibold text-foreground">{copy.shortlist}</h3>
          {shortlist.length > 0 ? (
            <ol className="mt-3 list-decimal space-y-4 pl-5">
              {shortlist.map(({ creator, location }) => (
                <li key={creator.slug}>
                  <Link
                    to="/creator/$slug/{-$src}"
                    params={{ slug: creator.slug, src: undefined }}
                    className="font-semibold text-foreground underline underline-offset-2"
                  >
                    {creator.name}
                  </Link>
                  <p className="copy text-sm">
                    {location.countryBasis === "residency"
                      ? copy.residency
                      : copy.nationality}
                    {" · "}
                    {copy.checked}{" "}
                    <time dateTime={location.checkedAt}>
                      {date.format(new Date(location.checkedAt))}
                    </time>
                  </p>
                  {creator.evidence?.price && (
                    <p className="copy text-sm">
                      {copy.price} {price.format(creator.price)}
                      {" · "}
                      <time dateTime={creator.evidence.price.checkedAt}>
                        {date.format(
                          new Date(creator.evidence.price.checkedAt),
                        )}
                      </time>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <p className="copy mt-2">{copy.empty}</p>
          )}
        </div>
      )}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/creators" className="btn btn-primary btn-sm">
          {copy.directory}
        </Link>
        <Link to="/cities" className="btn btn-outline btn-sm">
          {copy.cities}
        </Link>
      </div>
    </section>
  );
}
