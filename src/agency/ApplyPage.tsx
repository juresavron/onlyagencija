import { useRouterState } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import InquiryForm from "./InquiryForm";
import "./approach-page.css";

export default function ApplyPage() {
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const isDirectory = new URLSearchParams(search).get("intent") === "directory";
  return (
    <AgencyFrame>
      <div className="agency-conversion-page agency-apply-page section-sm mx-auto max-w-3xl px-4 sm:px-6">
        <PageHeader
          eyebrow={isDirectory ? "Directory consideration" : "Creator support"}
          title={isDirectory ? "Your directory enquiry." : "Your application."}
          lead={
            isDirectory
              ? "Ask to be considered for a listing. Sending this form does not create or publish a profile."
              : "Tell us what support you need. We’ll review whether our services fit. Applying carries no commitment."
          }
        />
        <section
          className="agency-apply-panel card-base"
          aria-labelledby="application-form-title"
        >
          <h2 className="sr-only" id="application-form-title">
            Creator application
          </h2>
          <InquiryForm />
        </section>
        <p className="caption agency-application-expectation">
          Any collaboration starts with a conversation. Responsibilities,
          boundaries, and fees are agreed before work begins.
        </p>
      </div>
    </AgencyFrame>
  );
}
