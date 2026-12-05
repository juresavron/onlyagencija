import { useApplicationI18n } from "./application-i18n";
import { useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import InquiryForm from "./InquiryForm";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import "./approach-page.css";
export default function ApplyPage() {
  const { t } = useApplicationI18n();
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const isDirectory = new URLSearchParams(search).get("intent") === "directory";
  return (
    <AgencyFrame>
      <div className="agency-conversion-page agency-apply-page section-sm mx-auto max-w-3xl px-4 sm:px-6">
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
          {PUBLIC_APPLICATIONS_OPEN ? (
            <InquiryForm />
          ) : (
            <p className="copy" role="status">
              {t("applicationsClosed")}
            </p>
          )}
        </section>
        <p className="caption agency-application-expectation">
          {t("pageExpectation")}
        </p>
      </div>
    </AgencyFrame>
  );
}
