import { createFileRoute, useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "@/agency/AgencyFrame";
import { useApplicationI18n } from "@/agency/application-i18n";
import { PUBLIC_APPLICATIONS_OPEN } from "@/agency/application-release";
import { agencyEditorialHref, editorialPaths } from "@/agency/editorial/paths";
import { globalEditorialHref } from "@/agency/editorial/global-paths";
import { resolveCurrentAgencyHost } from "@/agency/host.functions";
import { selectedSupport } from "@/agency/support-plan";
import { getPrivacyPolicyCopy } from "@/agency/locales/privacy-policy-copy";

export const Route = createFileRoute("/terms")({ component: Terms });

function Terms() {
  const { t, agencyCatalog } = useApplicationI18n();
  const marketId = agencyCatalog?.marketId;
  const policy = getPrivacyPolicyCopy(marketId);
  const homeHref = marketId ? `/markets/${marketId}` : "/";
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const incoming = new URLSearchParams(search);
  const statusQuery = new URLSearchParams();
  if (marketId) statusQuery.set("market", marketId);
  const service = selectedSupport([incoming.get("service") ?? ""])[0];
  if (service) statusQuery.set("service", service.id);
  const statusHref = statusQuery.size ? `/apply?${statusQuery}` : "/apply";
  const privacyQuery = new URLSearchParams({ returnTo: statusHref });
  if (marketId) privacyQuery.set("market", marketId);
  const privacyHref = `/privacy?${privacyQuery}`;
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  const paths = editorialPaths[marketId ?? "united-kingdom"];
  const servicesHref = marketId
    ? agencyEditorialHref(marketId, "services", undefined, countryHost)!
    : "/services";
  const guidesHref = marketId
    ? agencyEditorialHref(marketId, "blog", undefined, countryHost)!
    : globalEditorialHref("blog")!;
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
          lead={t(PUBLIC_APPLICATIONS_OPEN ? "termsLead" : "closedLegalTitle")}
        />
        {!PUBLIC_APPLICATIONS_OPEN && (
          <aside
            className="mb-7 rounded-xl border border-border bg-muted/30 p-4"
            role="note"
            aria-label={t("closedLegalTitle")}
          >
            <p className="copy">{t("closedLegalNotice")}</p>
            <details className="mt-3">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold">
                {t("privacyLaunchTitle")}
              </summary>
              <p className="caption mt-2">{t("privacyLaunch")}</p>
            </details>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
              {[
                [statusHref, t("closedStatusLink")],
                [servicesHref, paths.servicesLabel],
                [guidesHref, paths.blogLabel],
              ].map(([href, label]) => (
                <a
                  key={href}
                  href={href}
                  className="inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4"
                >
                  {label}
                </a>
              ))}
            </div>
          </aside>
        )}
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
            <p className="copy mt-3">
              {PUBLIC_APPLICATIONS_OPEN
                ? policy.termsInformation
                : t("termsInformation")}
            </p>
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
