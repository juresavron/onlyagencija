import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { CreatorCard } from "@/components/CreatorCard";
import { CreatorCardSkeletonGrid } from "@/components/CreatorCardSkeleton";
import { CreatorGrid } from "@/components/CreatorGrid";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { useCreators, creatorsQueryOptions } from "@/lib/useCreators";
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
import { formatJoined } from "@/lib/format";
import type { Creator } from "@/lib/creators";

/**
 * "New OnlyFans {country}" landing page — newest roster additions first.
 * The marketing copy has always promised "new profiles every week"; this is
 * the indexable surface that demonstrates it (the footer's old sort=new link
 * canonicalized back to /creators, so no page could rank for or prove
 * recency).
 */

const byNewest = (a: Creator, b: Creator) =>
  (b.addedAt ?? "").localeCompare(a.addedAt ?? "");

export const Route = createFileRoute("/new")({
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
    const list = [...(loaderData?.creators ?? [])].sort(byNewest);
    const title = msg(m, "dir.new.metaTitle", { ...tp, site: t.name });
    const desc = msg(m, "dir.new.metaDesc", { ...tp, site: t.name });
    const url = canonical(t, "/new");
    return {
      // dated title; the per-card "Added {date}" lines corroborate on-page,
      // so this route renders no separate dir.updatedLine stamp.
      ...buildMeta(t, {
        title,
        description: desc,
        path: "/new",
        dated: list.length > 0,
      }),
      scripts: [
        jsonLd(
          breadcrumbSchema([
            { name: msg(m, "nav.home", tp), url: canonical(t, "/") },
            { name: msg(m, "nav.new", tp), url },
          ]),
        ),
        jsonLd(
          collectionPageSchema(t, {
            url,
            name: msg(m, "dir.new.h1", tp),
            description: desc,
            items: creatorListItems(t, list),
          }),
        ),
      ],
    };
  },
  component: NewPage,
});

function NewPage() {
  const t = useT();
  const tenant = useTenant();
  const { data: creators = [], isLoading } = useCreators();
  const list = [...creators].sort(byNewest);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="wide">
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.new") },
          ]}
          title={t("dir.new.h1")}
          lead={t("dir.new.lead", { site: tenant.name })}
        />

        {isLoading ? (
          <CreatorCardSkeletonGrid count={6} />
        ) : list.length === 0 ? (
          <div className="card-base relative overflow-hidden p-8 text-center md:p-12">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)]">
              <Sparkles className="h-5 w-5 text-primary" aria-hidden />
            </div>
            <h2 className="h3">{t("dir.empty.launchTitle")}</h2>
            <p className="copy mx-auto mt-2 max-w-md">
              {t("dir.empty.launchBody")}
            </p>
          </div>
        ) : (
          /* Visible dates, not just an ordering: this page exists to
             demonstrate the "new profiles every week" claim, and a claim an
             assistant can echo needs a date on the page, not only in the
             meta description. dir.new.addedOn had no render site at all. */
          <CreatorGrid className="mt-8">
            {list.map((c, i) => (
              /* flex-col + [&>a]:flex-1 keeps the card stretching to the
                 grid row height exactly as it does un-wrapped — a plain
                 wrapper div would collapse the equal-height alignment the
                 card's mt-auto footer depends on. */
              <div key={c.slug} className="flex flex-col [&>a]:flex-1">
                <CreatorCard creator={c} priority={i < 4} />
                {c.addedAt && (
                  <p className="microlabel mt-2 text-center">
                    {t("dir.new.addedOn", {
                      date: formatJoined(
                        c.addedAt.slice(0, 7),
                        tenant.locale.lang,
                      ),
                    })}
                  </p>
                )}
              </div>
            ))}
          </CreatorGrid>
        )}
      </PageShell>
      <SiteFooter />
    </div>
  );
}
