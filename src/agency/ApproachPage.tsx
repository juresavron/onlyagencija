import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
import { principles, processSteps } from "./content";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { globalEditorialHref } from "./editorial/global-paths";
import "./approach-page.css";

const scopeChecklist = [
  "The services, outputs and review points included",
  "Who creates, edits, approves, publishes and handles replies",
  "Account permissions and how access can be removed",
  "Fees, payment terms and any commission",
  "Timing, scope changes and how the agreement can end",
];

export default function ApproachPage() {
  return (
    <AgencyFrame>
      <div className="agency-conversion-page agency-approach-page">
        <div className="section-sm mx-auto max-w-6xl px-4 sm:px-6">
          <PageHeader
            eyebrow="How we work"
            title="Your accounts. A defined scope."
            lead="Agree what the work includes, who is responsible and what needs your approval before deciding to begin."
            breadcrumbs={[
              { label: "Home", to: "/" },
              { label: "Our approach" },
            ]}
          />
          <section aria-labelledby="working-roles-title">
            <h2 className="h3 mb-5" id="working-roles-title">
              Ownership, access and working terms
            </h2>
            <div className="agency-approach-principles">
              {principles.map((principle, index) => (
                <article
                  key={principle.title}
                  className="agency-approach-principle"
                >
                  <span className="microlabel text-primary" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <h3 className="h3">{principle.title}</h3>
                  <p className="copy">{principle.description}</p>
                </article>
              ))}
            </div>
          </section>
          <section
            className="agency-scope-checklist mt-8"
            aria-labelledby="scope-checklist-title"
          >
            <div>
              <p className="eyebrow text-primary">Before commitment</p>
              <h2 className="h3 mt-2" id="scope-checklist-title">
                What belongs in your proposal
              </h2>
              <p className="copy mt-3">
                Planning and execution are distinct. A content plan does not
                automatically include filming, editing, posting or inbox
                management. Name the tasks and the person responsible for each.
              </p>
              <a href="/services" className="agency-conversion-text-link mt-3">
                See the service outputs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <ul>
              {scopeChecklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="mt-10" aria-labelledby="approach-process-title">
            <h2 className="h3" id="approach-process-title">
              {PUBLIC_APPLICATIONS_OPEN
                ? "From application to agreed scope"
                : "Preparing for an agreed scope"}
            </h2>
            <ol className="agency-approach-process mt-5">
              {processSteps.map((step) => (
                <li key={step.number}>
                  <span className="eyebrow text-primary">{step.number}</span>
                  <h3 className="text-base font-semibold mt-3">{step.title}</h3>
                  <p className="copy mt-2">{step.description}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <Section className="agency-approach-cta">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="h2">
              {PUBLIC_APPLICATIONS_OPEN
                ? "Apply for agency support"
                : "Understand the work before you decide"}
            </h2>
            <p className="copy mt-3">
              {PUBLIC_APPLICATIONS_OPEN
                ? "Tell us what you create and the work you want help with. Review your application before sending."
                : "Applications are not open yet. Explore the planning services and read the guides to prepare your questions."}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={PUBLIC_APPLICATIONS_OPEN ? "/apply" : "/services"}
                className="btn btn-primary"
              >
                {PUBLIC_APPLICATIONS_OPEN
                  ? "Start application"
                  : "Explore services"}
                <ArrowRight
                  className="arrow-nudge h-4 w-4"
                  aria-hidden="true"
                />
              </a>
              {!PUBLIC_APPLICATIONS_OPEN && (
                <a
                  href={globalEditorialHref("blog")}
                  className="btn btn-secondary"
                >
                  Read the guides
                  <ArrowRight
                    className="arrow-nudge h-4 w-4"
                    aria-hidden="true"
                  />
                </a>
              )}
            </div>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}
