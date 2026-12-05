import { useApplicationI18n } from "./application-i18n";
import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Layers3 } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import InquiryForm from "./InquiryForm";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { agencyEditorialHref, editorialPaths } from "./editorial/paths";
import { resolveCurrentAgencyHost } from "./host.functions";
import { getVisualHomepageCopy } from "./visual/copy";
import "./approach-page.css";
export default function ApplyPage() {
  const { t, agencyCatalog } = useApplicationI18n();
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const isDirectory = new URLSearchParams(search).get("intent") === "directory";
  const marketId = agencyCatalog?.marketId ?? "united-kingdom";
  const copy = getVisualHomepageCopy(marketId);
  const paths = editorialPaths[marketId];
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  const servicesHref = agencyCatalog
    ? agencyEditorialHref(marketId, "services", undefined, countryHost)!
    : "/services";
  const guidesHref = agencyEditorialHref(
    marketId,
    "blog",
    undefined,
    countryHost,
  )!;
  return (
    <AgencyFrame>
      <div className="agency-conversion-page agency-apply-page section-sm mx-auto max-w-3xl px-4 sm:px-6">
        {PUBLIC_APPLICATIONS_OPEN ? (
          <>
            <PageHeader
              eyebrow={isDirectory ? t("pageDirectory") : t("pageSupport")}
              title={isDirectory ? t("pageDirectoryTitle") : t("pageTitle")}
              lead={isDirectory ? t("pageDirectoryLead") : t("pageLead")}
            />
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
                  label: paths.servicesLabel,
                  icon: Layers3,
                },
                {
                  href: guidesHref,
                  label: paths.blogLabel,
                  icon: BookOpen,
                },
              ].map(({ href, label, icon: Icon }) => (
                <a key={href} href={href} className="agency-closed-resource">
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h2 className="h3">{label}</h2>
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
