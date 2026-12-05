import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "@/agency/AgencyFrame";
import { useApplicationI18n } from "@/agency/application-i18n";

export const Route = createFileRoute("/terms")({ component: Terms });

function Terms() {
  const { t, agencyCatalog } = useApplicationI18n();
  const marketId = agencyCatalog?.marketId;
  const homeHref = marketId ? `/markets/${marketId}` : "/";
  const privacyHref = marketId ? `/privacy?market=${marketId}` : "/privacy";
  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-3xl px-4 sm:px-6">
        <PageHeader
          breadcrumbLabel={t("breadcrumbAria")}
          breadcrumbs={[
            { label: t("home"), to: homeHref },
            { label: t("termsNav") },
          ]}
          eyebrow={t("termsEyebrow")}
          title={t("termsTitle")}
          lead={t("termsLead")}
        />
        <div className="space-y-7">
          {(
            [
              ["termsApplicationsTitle", "termsApplications"],
              ["termsServicesTitle", "termsServices"],
              ["termsExamplesTitle", "termsExamples"],
            ] as const
          ).map(([title, text]) => (
            <section key={title}>
              <h2 className="h3">{t(title)}</h2>
              <p className="copy mt-3">{t(text)}</p>
            </section>
          ))}
          <section>
            <h2 className="h3">{t("termsInformationTitle")}</h2>
            <p className="copy mt-3">{t("termsInformation")}</p>
            <a
              className="inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-4"
              href={privacyHref}
            >
              {t("privacyNav")}
            </a>
          </section>
        </div>
        <p className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
          {t("termsCloseTab")}
        </p>
      </div>
    </AgencyFrame>
  );
}
