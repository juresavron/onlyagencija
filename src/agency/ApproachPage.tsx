import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
import { principles, processSteps } from "./content";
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
              From application to agreed scope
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
            <h2 className="h2">Apply for agency support</h2>
            <p className="copy mt-3">
              Tell us what you create and the work you want help with. Review
              your application before sending.
            </p>
            <a href="/apply" className="btn btn-primary mt-6">
              Start application
              <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}
