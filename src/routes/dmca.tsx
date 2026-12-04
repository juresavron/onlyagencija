import { createFileRoute } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { buildMeta } from "@/lib/seo";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getContent } from "@/tenants/content";
import { formatContentMonth } from "@/lib/content-date";

export const Route = createFileRoute("/dmca")({
  head: ({ match }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    return {
      ...buildMeta(t, {
        title: msg(m, "dmca.meta.title", { ...tp, site: t.name }),
        description: msg(m, "dmca.meta.description", { ...tp, site: t.name }),
        path: "/dmca",
      }),
    };
  },
  component: DmcaPage,
});

function DmcaPage() {
  const t = useT();
  const tenant = useTenant();
  const { lastUpdated, dmcaBody: DmcaBody } = getContent(tenant.key);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="narrow">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
          <ShieldAlert className="h-6 w-6 text-primary" />
        </div>
        <PageHeader
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("dmca.breadcrumb") },
          ]}
          title={t("dmca.title")}
          /* /dmca had no lead and showed no date at all. terms.lastUpdated is
             reused deliberately: the string is generic ("Last updated:
             {year}.") and already translated in all 18 catalogs. */
          lead={t("terms.lastUpdated", {
            year: formatContentMonth(lastUpdated, tenant.locale.intl),
          })}
        />
        {/* Centered Edition: the 65ch prose column sits on the page's
            symmetric axis; the text itself stays left-aligned. */}
        <div className="prose-editorial mx-auto">
          <DmcaBody />
        </div>
      </PageShell>
      <SiteFooter />
    </div>
  );
}
