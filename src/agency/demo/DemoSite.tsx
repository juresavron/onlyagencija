import { useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  MessageCircle,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { services, faqs } from "../content";
import { agencyMarkets } from "../markets";
import DemoFrame from "./DemoFrame";

const serviceExamples = [
  {
    title: "A brand people recognise.",
    note: "Positioning & profile",
    items: [
      "Your point of view, in one clear statement",
      "A profile that explains the subscription",
      "Priorities for the next review",
    ],
    outcome: "A direction you can use every time you create.",
  },
  {
    title: "Ideas with a place in the calendar.",
    note: "Content direction",
    items: [
      "Themes that sound like you",
      "Shoot briefs with clear creative boundaries",
      "A schedule with an owner for each task",
    ],
    outcome: "A content plan that fits the way you work.",
  },
  {
    title: "A considered subscriber experience.",
    note: "Audience & community",
    items: [
      "Discovery channels to focus on",
      "A welcome and recurring-content plan",
      "Conversation boundaries and escalation rules",
    ],
    outcome: "A clearer connection between discovery and the subscription.",
  },
  {
    title: "Everyone knows their part.",
    note: "Operations & reporting",
    items: [
      "A responsibility map for recurring tasks",
      "The minimum account access for the work",
      "Review decisions and agreed next actions",
    ],
    outcome: "Less ambiguity around the work behind the account.",
  },
];

const sampleReviews = [
  {
    quote: "We turned my ideas into a weekly calendar I could actually follow.",
    name: "Creator A",
    context: "Content planning",
  },
  {
    quote: "I knew who would draft, approve and publish each post.",
    name: "Creator B",
    context: "Workflow & operations",
  },
  {
    quote:
      "I saw the fees and account permissions before agreeing to anything.",
    name: "Creator C",
    context: "Brand & strategy",
  },
];

function DemoSectionHeading({
  eyebrow,
  title,
  copy,
  id,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  id?: string;
}) {
  return (
    <div className="demo-section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {copy && <p className="copy">{copy}</p>}
    </div>
  );
}

function Services() {
  const [selected, setSelected] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const example = serviceExamples[selected];
  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (index + 1) % services.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (index + services.length - 1) % services.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? services.length - 1
              : null;
    if (next !== null) {
      event.preventDefault();
      setSelected(next);
      refs.current[next]?.focus();
    }
  }
  return (
    <section
      className="demo-section"
      id="services"
      aria-labelledby="demo-services-title"
    >
      <div className="demo-container">
        <div className="demo-heading-row">
          <DemoSectionHeading
            eyebrow="The work behind the account"
            title="Services"
            id="demo-services-title"
          />
          <a className="demo-text-link" href="/demo/apply">
            Build your scope <ArrowUpRight size={16} aria-hidden />
          </a>
        </div>
        <div className="demo-services-layout">
          <div
            className="demo-service-tabs"
            role="tablist"
            aria-label="Explore agency services"
            aria-orientation="vertical"
          >
            {services.map((service, index) => (
              <button
                key={service.id}
                ref={(element) => {
                  refs.current[index] = element;
                }}
                role="tab"
                id={`demo-tab-${service.id}`}
                aria-controls="demo-service-panel"
                aria-selected={selected === index}
                tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => move(event, index)}
              >
                <span className="demo-tab-number">0{index + 1}</span>
                <span>{service.title}</span>
                <ArrowUpRight size={18} aria-hidden />
              </button>
            ))}
          </div>
          <div
            className="demo-service-panel"
            id="demo-service-panel"
            role="tabpanel"
            aria-labelledby={`demo-tab-${services[selected].id}`}
            tabIndex={0}
          >
            <div className="demo-document-top">
              <span>
                <FileText size={16} aria-hidden /> {example.note}
              </span>
              <span>Example output</span>
            </div>
            <h3 className="h3">{example.title}</h3>
            <ul>
              {example.items.map((item) => (
                <li key={item}>
                  <Check size={17} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="demo-service-outcome">{example.outcome}</p>
            <p className="caption">
              The final proposal names the tasks, the people responsible and the
              review points.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function DemoSite() {
  return (
    <DemoFrame>
      <section className="demo-hero" aria-labelledby="demo-title">
        <div className="demo-container">
          <div className="demo-hero-grid">
            <div className="demo-hero-copy">
              <p className="eyebrow demo-kicker">
                <span /> OnlyFans & creator management
              </p>
              <h1 className="display" id="demo-title">
                Your content.
                <br />A business
                <br />
                <span className="demo-highlight">behind it.</span>
              </h1>
              <p className="lead">
                Strategy, content planning and subscriber experience, with clear
                responsibilities and you in control.
              </p>
              <div className="demo-actions">
                <a className="btn btn-primary btn-lg" href="/demo/apply">
                  Explore your fit <ArrowUpRight size={17} aria-hidden />
                </a>
                <a href="#services" className="demo-text-link">
                  What we do <ArrowDown size={16} aria-hidden />
                </a>
              </div>
              <p className="demo-hero-reassurance">
                <ShieldCheck size={16} aria-hidden /> Your accounts. Your
                boundaries. Your decision.
              </p>
            </div>
            <figure className="demo-hero-visual">
              <img
                src="/agency/photos/creator-studio.webp"
                alt="Illustrative creative portrait with a studio ring light"
                width="1200"
                height="864"
                fetchPriority="high"
              />
              <div className="demo-image-caption">
                <span>Studio portrait</span>
                <span>Illustrative photography · not a client</span>
              </div>
            </figure>
          </div>
        </div>
      </section>

      <Services />

      <section
        className="demo-section demo-stories"
        id="stories"
        aria-labelledby="demo-stories-title"
      >
        <div className="demo-container">
          <div className="demo-heading-row">
            <DemoSectionHeading
              eyebrow="Creator perspective"
              title="Creator reviews"
              id="demo-stories-title"
            />
            <p className="demo-sample-note">
              <span>Illustrative reviews</span>Sample copy for this concept.
              These are not real client testimonials.
            </p>
          </div>
          <div className="demo-review-grid">
            {sampleReviews.map((review, index) => (
              <figure className="demo-review" key={review.name}>
                <div className="demo-review-top">
                  <Quote size={29} strokeWidth={1.5} aria-hidden />
                  <span>Sample testimonial</span>
                </div>
                <blockquote>{review.quote}</blockquote>
                <figcaption>
                  <div className="demo-review-avatar" aria-hidden>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <div>
                    <strong>
                      {review.name} <span>· fictional profile</span>
                    </strong>
                    <p>{review.context}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        className="demo-section demo-case"
        aria-labelledby="demo-case-title"
      >
        <div className="demo-container demo-case-grid">
          <figure className="demo-case-image">
            <img
              src="/agency/photos/portrait-sunlight.webp"
              alt="Illustrative outdoor creative portrait; not the subject of a client case study"
              width="1200"
              height="800"
              loading="lazy"
            />
            <figcaption>Illustrative photography · not a client</figcaption>
          </figure>
          <div>
            <p className="eyebrow">Illustrative case study</p>
            <h2 className="h2" id="demo-case-title">
              A week of content, planned.
            </h2>
            <dl className="demo-case-steps">
              <div>
                <dt>Before</dt>
                <dd>Ideas in notes. No weekly publishing plan.</dd>
              </div>
              <div>
                <dt>Work</dt>
                <dd>
                  Choose themes and assign drafting, approval and posting.
                </dd>
              </div>
              <div>
                <dt>Deliverables</dt>
                <dd>
                  A weekly calendar, shoot briefs and an approval checklist.
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section
        className="demo-section demo-approach"
        id="approach"
        aria-labelledby="demo-approach-title"
      >
        <div className="demo-container">
          <DemoSectionHeading
            eyebrow="A partnership with clear edges"
            title="How we work"
            id="demo-approach-title"
          />
          <div className="demo-principles">
            <article>
              <ShieldCheck size={24} aria-hidden />
              <h3 className="h3">Ownership stays with you.</h3>
              <p className="copy">
                Your accounts and content remain yours. Access is tied to the
                tasks you agree, with a clear way to remove it.
              </p>
            </article>
            <article>
              <ClipboardCheck size={24} aria-hidden />
              <h3 className="h3">The scope is written down.</h3>
              <p className="copy">
                Deliverables, responsibilities, fees and any commission belong
                in the proposal before you decide.
              </p>
            </article>
            <article>
              <MessageCircle size={24} aria-hidden />
              <h3 className="h3">Your boundaries lead.</h3>
              <p className="copy">
                Agree the tone, the content and the approval steps. Review
                proposed changes before they become part of the work.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section
        className="demo-section demo-people"
        aria-labelledby="demo-people-title"
      >
        <div className="demo-container demo-people-grid">
          <div>
            <DemoSectionHeading
              eyebrow="People behind the work"
              title="Who does what"
              id="demo-people-title"
            />
            <blockquote className="demo-founder-statement">
              “We believe good management starts with listening, setting clear
              responsibilities and following through.”
              <cite>Draft founder statement · for review</cite>
            </blockquote>
          </div>
          <div className="demo-role-list">
            {[
              {
                icon: Sparkles,
                title: "Strategy lead",
                text: "Your goals, positioning and priorities.",
              },
              {
                icon: FileText,
                title: "Content lead",
                text: "Themes, briefs and preparation.",
              },
              {
                icon: ClipboardCheck,
                title: "Operations lead",
                text: "Responsibilities, access and review points.",
              },
            ].map((role) => (
              <article key={role.title}>
                <div className="demo-role-mark">
                  <role.icon size={23} aria-hidden />
                </div>
                <div>
                  <span className="demo-role-label">
                    Illustrative team role
                  </span>
                  <h3 className="h3">{role.title}</h3>
                  <p className="copy">{role.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="demo-section"
        id="questions"
        aria-labelledby="demo-questions-title"
      >
        <div className="demo-container demo-faq-grid">
          <div>
            <DemoSectionHeading
              eyebrow="Before you decide"
              title="Common questions"
              id="demo-questions-title"
            />
          </div>
          <div className="demo-faq">
            {["creative-control", "fees", "income", "platforms"].map((id) => {
              const faq = faqs.find((item) => item.id === id)!;
              return (
                <details key={id}>
                  <summary>
                    {faq.question}
                    <ChevronDown size={17} aria-hidden />
                  </summary>
                  <p className="copy">{faq.answer}</p>
                </details>
              );
            })}
            <details>
              <summary>
                What happens after I enquire?
                <ChevronDown size={17} aria-hidden />
              </summary>
              <p className="copy">
                The proposed journey starts with your goals and support needs,
                followed by a discussion of fit and a written scope. The form in
                this demo previews that journey without sending an application.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="demo-section demo-markets">
        <div className="demo-container">
          <p className="eyebrow">Markets</p>
          <ul>
            {agencyMarkets.map((market) => (
              <li key={market.id}>{market.label}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="demo-container demo-close">
        <p className="eyebrow">A conversation before a commitment</p>
        <h2 className="h2">Tell us what you need.</h2>

        <a href="/demo/apply" className="btn btn-lg">
          Preview your enquiry <ArrowUpRight size={18} aria-hidden />
        </a>
        <span>Demo journey · no application is sent</span>
      </section>

      <p className="demo-container demo-disclosure" id="demo-notes">
        Reviews, case study, team roles and founder statement are samples.
      </p>
    </DemoFrame>
  );
}
