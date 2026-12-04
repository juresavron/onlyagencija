import { lazy, Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { buildMeta } from "@/lib/seo";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { DEV_TENANT, type SiteConfig } from "@/tenants";

const ProfileSubmissionForm = lazy(() =>
  import("@/components/ProfileSubmissionForm").then((m) => ({
    default: m.ProfileSubmissionForm,
  })),
);

export const Route = createFileRoute("/add-profile")({
  head: ({ match }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    return {
      ...buildMeta(t, {
        title: msg(m, "addProfile.meta.title", { ...tp, site: t.name }),
        description: msg(m, "addProfile.meta.description", {
          ...tp,
          site: t.name,
        }),
        path: "/add-profile",
      }),
    };
  },
  component: SubmitPage,
});

function SubmitPage() {
  const t = useT();
  const tenant = useTenant();

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="narrow">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
          <Plus className="h-6 w-6 text-primary" />
        </div>
        <PageHeader
          align="center"
          title={
            <span className="block text-balance">{t("addProfile.title")}</span>
          }
          lead={t("addProfile.lead", { site: tenant.name })}
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("addProfile.breadcrumb") },
          ]}
        />
        <div className="card-base p-6 shadow-[var(--shadow-1)] md:p-8">
          <Suspense fallback={<div className="shimmer h-64 rounded-xl" />}>
            {/* ProfileSubmissionForm internals (labels, validation, toasts)
                are owned by the forms area; it takes no props today, so its
                strings are translated there rather than passed in here. */}
            <ProfileSubmissionForm />
          </Suspense>
        </div>
      </PageShell>
      <SiteFooter />
    </div>
  );
}
