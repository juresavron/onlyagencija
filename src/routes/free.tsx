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
import { useCreators, creatorsQueryOptions } from "@/lib/useCreators";
import {
  breadcrumbSchema,
  canonical,
  jsonLd,
  collectionPageSchema,
  buildMeta,
  creatorListItems,
  onPageMonthStamp,
  ROBOTS_NOINDEX,
} from "@/lib/seo";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { selectFreeCreators } from "@/lib/creator-lists";

/**
 * "Free OnlyFans {country}" landing page — free trials and $0 subscriptions.
 * The data has always carried the facet (free_trial, price); this gives the
 * head query an indexable URL instead of a canonicalized-away filter param.
 */

export const Route = createFileRoute("/free")({
  loader: async ({ context }) => {
    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const [data, guide] = await Promise.all([
      context.queryClient.ensureQueryData(creatorsQueryOptions(tenant.key)),
      getBlogGuide(tenant.key, (post) => post.directoryLink === "/free"),
    ]);
    return { creators: data ?? [], guide };
  },
  head: ({ match, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const list = selectFreeCreators(loaderData?.creators ?? []);
    const title = msg(m, "dir.free.metaTitle", { ...tp, site: t.name });
    const desc = msg(m, "dir.free.metaDesc", { ...tp, site: t.name });
    const url = canonical(t, "/free");
    // Zero free profiles → noindexed below, and no month stamp either.
    const base = buildMeta(t, {
      title,
      description: desc,
      path: "/free",
      dated: list.length > 0,
    });
    return {
      ...base,
      // Same thin-page discipline as the empty city pages: with nothing free
      // in the roster this renders a "0" empty state, so it must not be
      // indexed (mx and pt are in exactly that position). Flips back to
      // indexable automatically with the first qualifying creator. The sitemap
      // half of this lives in sitemap.server.ts.
      meta:
        list.length === 0
          ? [
              ...base.meta,
              { name: "robots", content: ROBOTS_NOINDEX },
              { name: "googlebot", content: ROBOTS_NOINDEX },
            ]
          : base.meta,
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            { name: msg(m, "nav.free", tp), url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: msg(m, "dir.free.h1", tp),
            description: desc,
            items: creatorListItems(t, list, list.length),
          }),
        ),
      ],
    };
  },
  component: FreePage,
});

function FreePage() {
  const { guide } = Route.useLoaderData();
  const t = useT();
  const tenant = useTenant();
  // Only a recorded editorial review can supply a freshness date.
  const stampDate = onPageMonthStamp(tenant);
  const { data: creators = [], isLoading } = useCreators();
  const list = selectFreeCreators(creators);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.free") },
          ]}
          title={t("dir.free.h1")}
          lead={t("dir.free.lead", { count: list.length, site: tenant.name })}
          stamp={
            list.length > 0 && stampDate
              ? t("dir.updatedLine", {
                  date: stampDate,
                  count: list.length,
                })
              : undefined
          }
        />

        {isLoading ? (
          <CreatorCardSkeletonGrid count={6} />
        ) : list.length === 0 ? (
          <div className="card-base relative overflow-hidden p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h2 className="h3">{t("dir.free.empty")}</h2>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
              <Link to="/creators" className="btn btn-primary btn-sm">
                {t("shared.notFound.allCreators")}
              </Link>
            </div>
          </div>
        ) : (
          <CreatorGrid className="mt-8">
            {list.map((c, i) => (
              <CreatorCard key={c.slug} creator={c} priority={i < 4} />
            ))}
          </CreatorGrid>
        )}
        {guide && list.length > 0 && <BlogGuideLink guide={guide} />}
      </PageShell>
      <SiteFooter />
    </div>
  );
}
