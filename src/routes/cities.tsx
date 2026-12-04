import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { useCities } from "@/lib/useCities";
import { creatorsQueryOptions } from "@/lib/useCreators";
import {
  canonical,
  jsonLd,
  breadcrumbSchema,
  collectionPageSchema,
  buildMeta,
  onPageMonthStamp,
} from "@/lib/seo";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";

export const Route = createFileRoute("/cities")({
  loader: async ({ context }) => {
    const tenant = (context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const data = await context.queryClient.ensureQueryData(
      creatorsQueryOptions(tenant.key),
    );
    return { creators: data ?? [] };
  },
  head: ({ match, loaderData }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const title = msg(m, "dir.cities.metaTitle", { ...tp, site: t.name });
    const desc = msg(m, "dir.cities.metaDesc", { ...tp, site: t.name });
    const url = canonical(t, "/cities");
    // ItemList of populated city pages — the hub page's own list entity
    // (empty cities are noindexed, so they stay out of the list too).
    const creators = loaderData?.creators ?? [];
    const citySlugs = new Map<string, string>();
    for (const c of creators)
      if (c.citySlug && !citySlugs.has(c.citySlug))
        citySlugs.set(c.citySlug, c.city);
    return {
      ...buildMeta(t, {
        title,
        description: desc,
        path: "/cities",
        dated: creators.length > 0,
      }),
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            { name: msg(m, "nav.cities", tp), url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: msg(m, "dir.cities.h1", tp),
            description: desc,
            items: [...citySlugs].map(([slug, name]) => ({
              name,
              url: canonical(t, `/city/${slug}`),
            })),
          }),
        ),
      ],
    };
  },
  component: CitiesPage,
});

function CitiesPage() {
  const t = useT();
  const tenant = useTenant();
  // Only a recorded editorial review may supply a freshness date.
  const stampDate = onPageMonthStamp(tenant);
  const { cities, creators, isLoading } = useCities();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.cities") },
          ]}
          title={t("dir.cities.h1")}
          lead={t("dir.cities.lead")}
          stamp={
            creators.length > 0 && stampDate
              ? t("dir.updatedLine", {
                  date: stampDate,
                  count: creators.length,
                })
              : undefined
          }
        />

        {!isLoading && cities.length === 0 ? (
          <div className="card-base p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
              <MapPin className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h3 className="h3">{t("dir.cities.empty")}</h3>
            <p className="copy mx-auto mt-2 max-w-sm">
              {t("dir.empty.launchBody")}
            </p>
            <Link to="/add-profile" className="btn btn-primary btn-sm mt-5">
              {t("dir.city.addProfile")}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {/* Populated cities lead; a zero-count card drops its stat row
                instead of advertising "0 profiles". */}
            {[...cities]
              .map((ct) => ({
                ...ct,
                count: creators.filter((cr) => cr.citySlug === ct.slug).length,
              }))
              .sort((a, b) => b.count - a.count)
              .map((ct) => {
                const count = ct.count;
                return (
                  <Link
                    key={ct.slug}
                    to="/city/$city"
                    params={{ city: ct.slug }}
                    className="card-base card-hover group relative overflow-hidden p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      {/* Long city names (Θεσσαλονίκη) get a smaller size on
                        small screens so they fit the 2-up grid whole; min-w-0
                        + hyphens-auto let them shrink and break politely where
                        the tenant locale has a dictionary, break-words is the
                        last resort against mid-word overflow. */}
                      <div className="h3 min-w-0 break-words hyphens-auto text-[17px] leading-snug transition-colors group-hover:text-primary sm:text-[1.1875rem]">
                        {ct.name}
                      </div>
                      {/* Arrow Nudge: opacity reveal + 2px slide on hover. On
                        coarse pointers hover never fires, so the arrow rests
                        at half strength as the card's link affordance. Hidden
                        below sm — it stole width the city name needs there. */}
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-primary opacity-0 transition-[opacity,transform] duration-[var(--dur-base)] ease-[var(--ease-out)] pointer-coarse:opacity-50 group-hover:translate-x-0.5 group-hover:opacity-100 max-sm:hidden"
                        aria-hidden
                      />
                    </div>
                    {/* The stat row really is dropped at zero now. The comment
                        above has claimed this since the page was written, but
                        the block rendered unconditionally — so most cards on
                        most of the 19 /cities pages advertised "0 profiles",
                        which is both a thin-inventory signal and a promise the
                        city page cannot keep. Only 43 registry cities across
                        the whole network have a creator in them. */}
                    {count > 0 && (
                      <div className="mt-3 flex items-baseline gap-2">
                        <span className="stat text-2xl font-semibold text-foreground [font-family:var(--font-display)]">
                          {count}
                        </span>
                        <span className="microlabel inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" aria-hidden />{" "}
                          {t("dir.cities.profiles")}
                        </span>
                      </div>
                    )}
                  </Link>
                );
              })}
          </div>
        )}
      </PageShell>
      <SiteFooter />
    </div>
  );
}
