import {
  createFileRoute,
  Link,
  notFound,
  redirect,
} from "@tanstack/react-router";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorCardSkeletonGrid } from "@/components/CreatorCardSkeleton";
import { CreatorGrid } from "@/components/CreatorGrid";
import { MapPin, Sparkles, ArrowRight } from "lucide-react";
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
import { cityDisplay } from "@/lib/locative";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { getContent } from "@/tenants/content";
import { citiesForTenant, registryCityName } from "@/tenants/cities";
import { canonicalCitySlug } from "@/tenants/city-aliases";

function titleCase(slug: string) {
  return slug
    .split("-")
    .map((p) => (p ? p.charAt(0).toUpperCase() + p.slice(1) : p))
    .join(" ");
}

export const Route = createFileRoute("/city/$city")({
  loader: async ({ context, params }) => {
    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    // Legacy English city slugs (athens -> athina, cologne -> koln, …) were
    // live long enough to be crawled and shared; 301 them to the canonical
    // registry slug instead of 404ing.
    const canonicalSlug = canonicalCitySlug(tenant.key, params.city);
    if (canonicalSlug) {
      throw redirect({
        to: "/city/$city",
        params: { city: canonicalSlug },
        statusCode: 301,
      });
    }
    const [data, guide] = await Promise.all([
      context.queryClient.ensureQueryData(creatorsQueryOptions(tenant.key)),
      getBlogGuide(
        tenant.key,
        (post) => post.cities?.includes(params.city) ?? false,
      ),
    ]);
    const creators = data ?? [];
    // A city is valid if a visible creator lives there OR it is one of the
    // tenant's curated major cities (a finite, known set that gets an
    // indexable landing page even pre-launch). Any other slug is a hard 404 —
    // without this, /city/{any-string} was a 200 "soft 404" with an indexable
    // head, an unbounded crawlable URL space.
    const isCuratedCity = citiesForTenant(tenant.key).some(
      (c) => c.slug === params.city,
    );
    if (!isCuratedCity && !creators.some((c) => c.citySlug === params.city)) {
      throw notFound();
    }
    return { creators, guide };
  },
  head: ({ match, params, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const slug = params?.city ?? "";
    const all = loaderData?.creators ?? [];
    const list = all.filter((c) => c.citySlug === slug);
    const name = cityDisplay(
      t,
      list[0]?.city ?? registryCityName(t.key, slug) ?? titleCase(slug),
    );
    const title = msg(m, "dir.city.metaTitle", {
      ...tp,
      city: name,
      site: t.name,
    });
    // Zero-creator city: avoid a "0 verified profiles" snippet — use the
    // count-free empty copy (already localized) instead.
    const desc =
      list.length === 0
        ? msg(m, "dir.city.emptyBody", { ...tp, city: name, site: t.name })
        : msg(m, "dir.city.metaDesc", {
            ...tp,
            city: name,
            count: list.length,
            site: t.name,
          });
    const path = `/city/${slug}`;
    const url = canonical(t, path);
    // Empty curated cities are noindexed below — they get no month stamp
    // either; a freshness claim on an empty list would be false.
    const base = buildMeta(t, {
      title,
      description: desc,
      path,
      dated: list.length > 0,
    });
    return {
      ...base,
      // A zero-creator curated city renders an empty state — held out of the
      // sitemap AND noindexed until populated, so the page-level signal
      // matches the sitemap policy (it flips to indexable automatically with
      // the first creator). follow keeps the curated city links crawlable.
      // `googlebot` must be set alongside `robots`: crawler-specific rules take
      // precedence over the generic one, and __root.tsx emits an indexable
      // googlebot tag that head dedup keys on the meta NAME — so overriding
      // only `robots` left Googlebot, specifically, indexing every empty city.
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
            { name: msg(m, "nav.cities", tp), url: canonical(t, "/cities") },
            { name: msg(m, "dir.city.crumb", { ...tp, city: name }), url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: msg(m, "dir.city.h1", { ...tp, city: name }),
            description: desc,
            items: creatorListItems(t, list),
          }),
        ),
      ],
    };
  },
  component: CityPage,
  notFoundComponent: CityNotFound,
});

function CityNotFound() {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-32 text-center"
      >
        <h1 className="h1">{t("dir.city.notFound")}</h1>
        <Link to="/" className="btn btn-secondary btn-sm mt-6">
          {t("dir.backHome")}
        </Link>
      </main>
      <SiteFooter />
    </div>
  );
}

function CityPage() {
  const { guide } = Route.useLoaderData();
  const t = useT();
  const tenant = useTenant();
  // null on a MONTH_STAMP_HOLDOUT tenant — the on-page half of the
  // month-stamp experiment, suppressed in step with the meta title.
  const stampDate = onPageMonthStamp(tenant);
  const { city: citySlug } = Route.useParams();
  const { data: creators = [], isLoading } = useCreators();
  const list = creators.filter((c) => c.citySlug === citySlug);
  const cityName = cityDisplay(
    tenant,
    list[0]?.city ??
      registryCityName(tenant.key, citySlug) ??
      titleCase(citySlug),
  );
  const suggestions = creators
    .filter((c) => c.citySlug !== citySlug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.cities"), to: "/cities" },
            { label: t("dir.city.crumb", { city: cityName }) },
          ]}
          title={t("dir.city.h1", { city: cityName })}
          lead={t("dir.city.lead", {
            city: cityName,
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

        <section>
          {/* Centered Edition: local section titles sit on the same symmetric
              axis as the PageHeader; text-balance stops ragged wraps. */}
          <h2 className="h2 mb-8 text-balance text-center">
            {t("dir.city.sectionTitle", { city: cityName })}
          </h2>
          {isLoading ? (
            <CreatorCardSkeletonGrid count={6} />
          ) : list.length === 0 ? (
            <div className="space-y-8">
              <div className="card-base relative overflow-hidden p-8 text-center md:p-12">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
                  <Sparkles className="h-5 w-5 text-primary" aria-hidden />
                </div>
                <h3 className="h3">
                  {t("dir.city.emptyTitle", { city: cityName })}
                </h3>
                <p className="copy mx-auto mt-2 max-w-md">
                  {t("dir.city.emptyBody", { city: cityName })}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  <Link to="/add-profile" className="btn btn-primary btn-sm">
                    {t("dir.city.addProfile")}
                  </Link>
                  <Link to="/cities" className="btn btn-secondary btn-sm">
                    {t("dir.city.allCities")}
                  </Link>
                </div>
              </div>

              {suggestions.length > 0 && (
                <div>
                  {/* Centered Edition: title + view-all stack on the symmetric
                      axis (SectionHeader pattern), link below with Arrow Nudge. */}
                  <div className="mb-6 text-center">
                    <h3 className="h3 text-balance">
                      {t("dir.city.meanwhileTitle")}
                    </h3>
                    <Link
                      to="/creators"
                      className="mt-2 inline-flex min-h-8 items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-11"
                    >
                      {t("dir.city.allCreators")}{" "}
                      <ArrowRight
                        className="arrow-nudge h-3.5 w-3.5"
                        aria-hidden
                      />
                    </Link>
                  </div>
                  <CreatorGrid>
                    {suggestions.map((cr) => (
                      <CreatorCard key={cr.slug} creator={cr} />
                    ))}
                  </CreatorGrid>
                </div>
              )}
            </div>
          ) : (
            <CreatorGrid>
              {list.map((cr, i) => (
                <CreatorCard key={cr.slug} creator={cr} priority={i < 4} />
              ))}
            </CreatorGrid>
          )}
        </section>

        {/* Long-form per-city prose — tenant content pack, not the catalog. */}
        {/* Centered Edition: icon disc + title stack on the symmetric axis;
            the paragraph stays LEFT-aligned for long-form readability inside
            a centered column (same treatment as DirectoryIntro). */}
        {list.length > 0 && (
          <section className="card-base mx-auto mt-16 max-w-3xl p-6 text-center md:p-8">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary-soft)]">
              <MapPin className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h2 className="h3 mt-4 text-balance">
              {getContent(tenant.key).cityScene.title(cityName)}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-left copy">
              {getContent(tenant.key).cityScene.body(cityName, tenant.name, {
                count: list.length,
                freeCount: list.filter(
                  (creator) => !creator.freeTrial && creator.price <= 0,
                ).length,
              })}
            </p>
          </section>
        )}
        {guide && list.length > 0 && <BlogGuideLink guide={guide} />}
      </PageShell>
      <SiteFooter />
    </div>
  );
}
