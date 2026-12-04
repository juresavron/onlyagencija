import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Tag } from "lucide-react";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorCardSkeletonGrid } from "@/components/CreatorCardSkeleton";
import { CreatorGrid } from "@/components/CreatorGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { useCreators, creatorsQueryOptions } from "@/lib/useCreators";
import { categoryLabelFromSlug } from "@/lib/category-slug";
import {
  breadcrumbSchema,
  canonical,
  jsonLd,
  collectionPageSchema,
  buildMeta,
  creatorListItems,
  onPageMonthStamp,
  MIN_CATEGORY_FOR_INDEX,
  ROBOTS_NOINDEX,
} from "@/lib/seo";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import type { Creator } from "@/lib/creators";

/**
 * Category landing page — the indexable surface for "{category} OnlyFans
 * {country}" queries. Mirrors the city-page pattern: the slug must resolve
 * to a category carried by >=1 visible creator, anything else is a hard 404
 * (no soft-404 URL space). Slugs derive from the per-site category labels
 * via categorySlug, the same function the sitemap and chip links use.
 */

function labelsFor(creators: Creator[]): string[] {
  return Array.from(new Set(creators.flatMap((c) => c.categories)));
}

export const Route = createFileRoute("/category/$cat")({
  loader: async ({ context, params }) => {
    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const data = await context.queryClient.ensureQueryData(
      creatorsQueryOptions(tenant.key),
    );
    const creators = data ?? [];
    const label = categoryLabelFromSlug(params.cat, labelsFor(creators));
    if (!label) throw notFound();
    return { creators, label };
  },
  head: ({ match, params, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const label = loaderData?.label ?? params?.cat ?? "";
    const all = loaderData?.creators ?? [];
    const list = all.filter((c) => c.categories.includes(label));
    const title = msg(m, "dir.category.metaTitle", {
      ...tp,
      category: label,
      site: t.name,
    });
    const desc = msg(m, "dir.category.metaDesc", {
      ...tp,
      category: label,
      site: t.name,
    });
    const path = `/category/${params?.cat ?? ""}`;
    const url = canonical(t, path);
    const indexable = list.length >= MIN_CATEGORY_FOR_INDEX;
    const base = buildMeta(t, {
      title,
      description: desc,
      path,
      // No month stamp on a page held out of the index — the freshness claim
      // exists to win a SERP click this page is not competing for.
      dated: indexable,
    });
    return {
      ...base,
      // Below MIN_CATEGORY_FOR_INDEX this page's entire unique content is an
      // H1, a one-line lead and a card or two — strictly a worse version of
      // the profile it links to, across 25 template-identical domains. Held
      // out of the index until populated, matching the sitemap policy in
      // sitemap.server.ts and the discipline cities and /free already apply.
      // It flips back automatically with the second creator. follow keeps the
      // outbound links crawlable.
      // `googlebot` must be set alongside `robots`: crawler-specific rules
      // take precedence over the generic one, and __root.tsx emits an
      // indexable googlebot tag that head dedup keys on the meta NAME — so
      // overriding only `robots` would leave Googlebot, specifically,
      // indexing every thin category. Same trap documented in city.$city.tsx.
      meta: indexable
        ? base.meta
        : [
            ...base.meta,
            { name: "robots", content: ROBOTS_NOINDEX },
            { name: "googlebot", content: ROBOTS_NOINDEX },
          ],
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            {
              name: msg(m, "nav.creators", tp),
              url: canonical(t, "/creators"),
            },
            { name: label, url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: msg(m, "dir.category.h1", { ...tp, category: label }),
            description: desc,
            items: creatorListItems(t, list),
          }),
        ),
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
});

function CategoryNotFound() {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-32 text-center"
      >
        <h1 className="h1">{t("dir.empty.title")}</h1>
        <Link to="/creators" className="btn btn-secondary btn-sm mt-6">
          {t("shared.notFound.allCreators")}
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function CategoryPage() {
  const t = useT();
  const tenant = useTenant();
  // Only a recorded editorial review may supply a freshness date.
  const stampDate = onPageMonthStamp(tenant);
  const { label } = Route.useLoaderData();
  const { data: creators = [], isLoading } = useCreators();
  const list = creators.filter((c) => c.categories.includes(label));

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.creators"), to: "/creators" },
            { label },
          ]}
          title={t("dir.category.h1", { category: label })}
          lead={t("dir.category.lead", {
            category: label,
            count: list.length,
            site: tenant.name,
          })}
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
              <Tag className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h2 className="h3">{t("dir.category.empty")}</h2>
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
      </PageShell>
      <SiteFooter />
    </div>
  );
}
