import Conversation from "./Conversation";
import { useApplicationI18n } from "./application-i18n";
import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Layers3 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import InquiryForm from "./InquiryForm";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { agencyEditorialHref, editorialPaths } from "./editorial/paths";
import { globalEditorialHref } from "./editorial/global-paths";
import { selectedSupport } from "./support-plan";
import { resolveCurrentAgencyHost } from "./host.functions";
import { getVisualHomepageCopy } from "./visual/copy";
import { getRecruitmentCopy } from "./visual/recruitment-copy";
import "./approach-page.css";
export default function ApplyPage() {
  const { t, agencyCatalog, serviceTitle } = useApplicationI18n();
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const params = new URLSearchParams(search);
  const isDirectory = params.get("intent") === "directory";
  const selected = selectedSupport(
    (params.get("service") ?? params.get("services") ?? "").split(","),
  );
  const selectedService = selected.length === 1 ? selected[0] : undefined;
  const marketId = agencyCatalog?.marketId ?? "united-kingdom";
  const copy = getVisualHomepageCopy(marketId);
  const recruitment = getRecruitmentCopy(marketId);
  const paths = editorialPaths[marketId];
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  const servicesHref = agencyCatalog
    ? agencyEditorialHref(
        marketId,
        selectedService ? "service" : "services",
        selectedService?.id,
        countryHost,
      )!
    : selectedService
      ? `/services/${selectedService.id}`
      : "/services";
  const guidesHref = agencyCatalog
    ? agencyEditorialHref(marketId, "blog", undefined, countryHost)!
    : globalEditorialHref("blog");
  return (
    <AgencyFrame>
      <div className="agency-conversion-page agency-apply-page section-sm mx-auto max-w-3xl px-4 sm:px-6">
        {PUBLIC_APPLICATIONS_OPEN ? (
          <>
            <PageHeader
              eyebrow={isDirectory ? t("pageDirectory") : recruitment.eyebrow}
              title={isDirectory ? t("pageDirectoryTitle") : recruitment.title}
              lead={
                isDirectory ? t("pageDirectoryLead") : recruitment.description
              }
            />
            {!isDirectory && <Conversation />}
            <section
              className="agency-apply-panel card-base"
              aria-labelledby="application-form-title"
            >
              <h2 className="sr-only" id="application-form-title">
                {t("formLabel")}
              </h2>
              <InquiryForm />
            </section>
            <p className="caption agency-application-expectation">
              {t("pageExpectation")}
            </p>
          </>
        ) : (
          <>
            <PageHeader
              eyebrow={t("pageSupport")}
              title={copy.applicationStatusLabel}
              lead={t("applicationsClosed")}
            />
            <div className="agency-closed-resources">
              {[
                {
                  href: servicesHref,
                  label: selectedService
                    ? serviceTitle(selectedService.id)
                    : paths.servicesLabel,
                  help: t(
                    selectedService
                      ? "closedSelectedServiceHelp"
                      : "closedServicesHelp",
                  ),
                  icon: Layers3,
                },
                {
                  href: guidesHref,
                  label: paths.blogLabel,
                  help: t("closedGuidesHelp"),
                  icon: BookOpen,
                },
              ].map(({ href, label, help, icon: Icon }) => (
                <a key={href} href={href} className="agency-closed-resource">
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="agency-closed-resource-copy">
                    <span className="h3">{label}</span>
                    <span className="caption">{help}</span>
                  </span>
                  <ArrowRight
                    className="arrow-nudge h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </AgencyFrame>
  );
}
