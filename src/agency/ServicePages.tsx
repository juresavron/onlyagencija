import { ArrowRight, Check, FileText } from "lucide-react";
import { Section } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import { services } from "./content";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { globalEditorialHref } from "./editorial/global-paths";
import ScopeSample from "./ScopeSample";
import "./service-pages.css";

type Service = (typeof services)[number];

type ServiceDetail = {
  scope: string[];
  creatorRole: string[];
  execution: string;
  sampleTitle: string;
  sample: { label: string; value: string }[];
};

const serviceDetails: Record<string, ServiceDetail> = {
  strategy: {
    scope: [
      "Describe the audience, point of view and tone you want your profile to communicate.",
      "Review how your profile explains your content and subscription offer, then identify changes to discuss.",
      "Organise the agreed priorities into a roadmap with decisions and review points.",
    ],
    creatorRole: [
      "Share your goals, current profile and the boundaries you want respected.",
      "Choose the positioning and offer decisions you are comfortable with.",
      "Review changes before they are applied to your accounts.",
    ],
    execution:
      "Profile rewrites, design changes and account updates need their own named owner in the scope. A strategy plan does not imply account management.",
    sampleTitle: "Profile and offer review",
    sample: [
      {
        label: "Positioning",
        value: "What the profile says about your content and point of view.",
      },
      {
        label: "Offer",
        value: "What a subscriber can expect, and where that is explained.",
      },
      {
        label: "Priority",
        value: "Which proposed change to discuss and approve first.",
      },
    ],
  },
  content: {
    scope: [
      "Turn your ideas into content themes and briefs that identify format, preparation and creative boundaries.",
      "Document the intended edit, caption and presentation for the content you plan to create.",
      "Connect public and subscriber content in a calendar with preparation, approval and publication responsibilities.",
    ],
    creatorRole: [
      "Choose what you are comfortable creating and share your available time.",
      "Create the source content unless production is separately agreed.",
      "Approve the plan and the content before publication.",
    ],
    execution:
      "Filming, editing, posting and shoot production are separate execution tasks. They are included only when the proposal names the work and who carries it out.",
    sampleTitle: "Content planning brief",
    sample: [
      {
        label: "Theme",
        value: "A recurring topic and format chosen with the creator.",
      },
      {
        label: "Shoot brief",
        value: "Preparation, source content and creative boundaries.",
      },
      {
        label: "Calendar",
        value: "Who prepares, approves and publishes each piece.",
      },
    ],
  },
  community: {
    scope: [
      "Identify discovery channels and content formats that fit your audience and capacity to participate.",
      "Map the welcome, recurring content and touchpoints that make up the subscriber experience.",
      "Document conversation tone, boundaries and the questions or concerns that need your attention.",
    ],
    creatorRole: [
      "Share the channels you use and the audience experience you want to offer.",
      "Set boundaries for conversations and decide what needs your approval.",
      "Review the channel and subscriber-experience priorities.",
    ],
    execution:
      "An audience plan does not imply daily social posting or inbox management. Reply handling, coverage and escalation responsibilities must be explicitly agreed.",
    sampleTitle: "Subscriber-experience map",
    sample: [
      { label: "Discovery", value: "Channel and format priorities to review." },
      {
        label: "Experience",
        value: "Welcome and recurring-content touchpoints.",
      },
      {
        label: "Conversations",
        value: "Tone, boundaries and creator escalation points.",
      },
    ],
  },
  operations: {
    scope: [
      "Map recurring tasks and identify who prepares, approves and publishes each part of the work.",
      "List the account permissions needed for those tasks, including how changes and removal of access are handled.",
      "Record review decisions, the information behind them and the next actions to discuss.",
    ],
    creatorRole: [
      "Share the routines and tasks you want help organising.",
      "Approve responsibilities and grant only the agreed account permissions.",
      "Review decisions and any proposed changes to the workflow.",
    ],
    execution:
      "A workflow and access checklist do not transfer account ownership. Ongoing administration, publishing and reporting tasks need to be listed in the agreed scope.",
    sampleTitle: "Responsibility map",
    sample: [
      { label: "Task", value: "Prepare the content schedule." },
      {
        label: "Owner",
        value: "Identify who prepares, approves and publishes.",
      },
      { label: "Review", value: "Record the decision and the next action." },
    ],
  },
};

function ServiceOptions() {
  return (
    <div className="service-options">
      {services.map((service, index) => (
        <article key={service.id} className="service-option">
          <span className="eyebrow text-primary" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h2 className="h3">{service.title}</h2>
            <p className="copy mt-2">{service.description}</p>
            <ul className="service-output-list mt-4">
              {service.details.map((output) => (
                <li key={output}>
                  <Check
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{output}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={`/services/${service.id}`}
            className="btn btn-secondary btn-sm"
          >
            View service
            <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
          </a>
        </article>
      ))}
    </div>
  );
}

function ScopeExample({ detail }: { detail: ServiceDetail }) {
  return (
    <figure className="service-scope-example card-base">
      <div className="service-scope-example-label">
        <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
        <span className="eyebrow text-primary">Illustrative scope example</span>
      </div>
      <h2 className="h3 mt-4">{detail.sampleTitle}</h2>
      <dl className="service-sample-rows mt-5">
        {detail.sample.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="caption mt-5 border-t border-border pt-4">
        An example of how a planning output can be structured. This is not
        client work or a claim of results. Final outputs belong in your
        proposal.
      </figcaption>
    </figure>
  );
}

function ServiceCallToAction({ service }: { service?: Service }) {
  const statusHref = service ? `/apply?service=${service.id}` : "/apply";
  return (
    <Section className="service-page-cta">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="h2">
          {PUBLIC_APPLICATIONS_OPEN
            ? "Apply for agency support"
            : "Explore support at your pace"}
        </h2>
        <p className="copy mx-auto mt-3 max-w-xl">
          {PUBLIC_APPLICATIONS_OPEN
            ? "Share the work you want help with. Review the services, responsibilities and fees before deciding whether to begin."
            : "Applications are not open yet. Compare the planning work and working terms, and prepare the questions that matter to you."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a
            href={
              PUBLIC_APPLICATIONS_OPEN
                ? statusHref
                : globalEditorialHref("blog")
            }
            className="btn btn-primary"
          >
            {PUBLIC_APPLICATIONS_OPEN
              ? service
                ? "Apply with this service"
                : "Start application"
              : "Read the guides"}
            <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
          </a>
          {!PUBLIC_APPLICATIONS_OPEN && (
            <a href={statusHref} className="btn btn-secondary">
              Application status
              <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}

export function ServicesPage() {
  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-6xl px-4 sm:px-6">
        <PageHeader
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}
          eyebrow="Our services"
          title="The work behind your creator business"
          lead="Brand direction, content planning, subscriber experience and workflows. Choose one area or combine them in a proposed scope."
        />
        <ServiceOptions />
        <div className="service-agreement-note mt-7">
          <h2 className="h3">Planning and execution are distinct</h2>
          <p className="copy mt-2">
            These services describe planning outputs. Content production,
            editing, posting, inbox management and ongoing administration are
            included only when the proposal names those tasks and who performs
            them.
          </p>
          <a
            href="/approach"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline mt-3"
          >
            Review how responsibilities are agreed
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
      <ServiceCallToAction />
    </AgencyFrame>
  );
}

export function ServicePage({ service }: { service: Service }) {
  const detail = serviceDetails[service.id];
  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-6xl px-4 sm:px-6">
        <PageHeader
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Services", to: "/services" },
            { label: service.title },
          ]}
          eyebrow={service.kicker}
          title={service.title}
          lead={service.description}
        />
        <div className="service-detail-grid">
          <section aria-labelledby="service-includes-title">
            <h2 id="service-includes-title" className="h3">
              What this work includes
            </h2>
            <ol className="service-detail-outputs mt-5">
              {service.details.map((output, index) => (
                <li key={output}>
                  <span className="eyebrow text-primary" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{output}</h3>
                    <p className="copy mt-2">{detail.scope[index]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          {service.id === "content" ? (
            <section aria-labelledby="content-planning-sample-heading">
              <h2 className="sr-only" id="content-planning-sample-heading">
                Illustrative content planning example
              </h2>
              <ScopeSample />
            </section>
          ) : (
            <ScopeExample detail={detail} />
          )}
        </div>
        <div className="service-role-grid mt-8">
          <section aria-labelledby="service-your-part-title">
            <h2 id="service-your-part-title" className="h3">
              Your part
            </h2>
            <ul className="service-output-list mt-4">
              {detail.creatorRole.map((role) => (
                <li key={role}>
                  <Check
                    className="h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="service-execution-title">
            <h2 id="service-execution-title" className="h3">
              Execution to agree
            </h2>
            <p className="copy mt-3">{detail.execution}</p>
            <a
              href="/approach"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 hover:underline mt-3"
            >
              Ownership, access and working terms
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </section>
        </div>
        <nav className="service-related mt-8" aria-label="Other services">
          <span className="microlabel">Other services</span>
          <div className="flex flex-wrap gap-2">
            {services
              .filter((item) => item.id !== service.id)
              .map((item) => (
                <a key={item.id} href={`/services/${item.id}`} className="chip">
                  {item.title}
                </a>
              ))}
          </div>
        </nav>
      </div>
      <ServiceCallToAction service={service} />
    </AgencyFrame>
  );
}
