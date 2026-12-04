import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
import ScopeSample from "./ScopeSample";
import { faqs, services } from "./content";
import { agencyMarkets } from "./markets";
import "./agency.css";

const serviceOutputs: Record<string, string> = {
  strategy:
    "Positioning notes, a profile review and priorities for your next steps.",
  content: "Content themes, shoot briefs and a proposed publishing calendar.",
  community:
    "Discovery priorities, conversation guidelines and retention ideas.",
  operations:
    "A responsibility map, access checklist and review notes with next steps.",
};

const commitments = [
  {
    title: "Your accounts stay yours.",
    text: "Ownership stays with you. Any access belongs in the agreed scope.",
  },
  {
    title: "Your boundaries guide the work.",
    text: "Agree what you create, what needs approval and what stays off limits.",
  },
  {
    title: "Agree the scope first.",
    text: "Review responsibilities, permissions and fees before deciding to proceed.",
  },
];
const startingSteps = [
  {
    number: "01",
    title: "Tell us what you need.",
    text: "Share your goals and support needs.",
  },
  {
    number: "02",
    title: "Discuss the fit.",
    text: "Clarify the work and responsibilities.",
  },
  {
    number: "03",
    title: "Review the scope. Then decide.",
    text: "Review the proposal before you commit.",
  },
];
const homeFaqIds = ["who-for", "creative-control", "fees", "getting-started"];

export default function AgencyHome() {
  return (
    <AgencyFrame>
      <section className="agency-home-hero" aria-labelledby="agency-home-title">
        <div className="agency-home-container agency-hero-layout">
          <div className="agency-hero-copy">
            <p className="eyebrow agency-hero-eyebrow">
              Creator management, your way
            </p>
            <h1 className="display" id="agency-home-title">
              You create.
              <span>We take it</span>
              <span className="agency-hero-highlight">further.</span>
            </h1>
            <p className="lead agency-hero-lead">
              Brand strategy, content planning and subscriber support for
              paid-content creators. Built around your ambitions, your
              boundaries and your voice.
            </p>
            <div className="agency-home-actions">
              <a href="/apply" className="btn btn-primary btn-lg">
                Let’s talk{" "}
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
              </a>
              <a href="#services" className="btn btn-secondary btn-lg">
                Explore services <ArrowDown className="h-4 w-4" aria-hidden />
              </a>
            </div>
            <p className="caption agency-hero-note">
              Your creativity. Your accounts. Your call.
            </p>
          </div>
          <figure className="agency-home-hero-photo">
            <div className="agency-hero-image img-frame">
              <img
                src="/agency/photos/creator-studio.webp"
                alt="Illustrative creative portrait framed by a ring light"
                width="1200"
                height="864"
                fetchPriority="high"
              />
            </div>
            <figcaption>
              <span>For the way you create.</span>
              <span className="caption">
                Illustrative photography · not a client
              </span>
            </figcaption>
          </figure>
        </div>
        <div className="agency-home-container">
          <div className="agency-hero-services" aria-label="Our focus">
            <span className="eyebrow">Your talent. A clear direction.</span>
            <ul>
              <li>Strategy</li>
              <li>Content</li>
              <li>Community</li>
              <li>Operations</li>
            </ul>
            <ArrowUpRight aria-hidden className="h-5 w-5" />
          </div>
        </div>
      </section>

      <div id="services" className="agency-section-anchor">
        <Section className="agency-home-services">
          <div className="agency-section-heading">
            <div>
              <p className="eyebrow text-primary">The work</p>
              <h2 className="h2 mt-2">Your next chapter, with a plan.</h2>
              <p className="copy mt-3">
                Four areas of support. One scope built around you.
              </p>
            </div>
            <a href="/services" className="agency-home-text-link">
              All service details{" "}
              <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
            </a>
          </div>
          <div className="agency-service-overview">
            {services.map((service, index) => (
              <a
                key={service.id}
                href={`/services/${service.id}`}
                className="agency-service-preview group"
              >
                <span className="agency-service-number eyebrow" aria-hidden>
                  0{index + 1}
                </span>
                <div>
                  <h3 className="h3">{service.title}</h3>
                  <p className="copy agency-service-description">
                    {serviceOutputs[service.id]}
                  </p>
                </div>
                <ArrowRight
                  className="arrow-nudge agency-service-arrow h-4 w-4"
                  aria-hidden
                />
              </a>
            ))}
          </div>
        </Section>
      </div>

      <Section className="agency-home-example">
        <div className="agency-example-layout">
          <div className="agency-example-copy">
            <p className="eyebrow text-primary">From idea to working plan</p>
            <h2 className="h2 mt-3">Less guesswork. A brief you can use.</h2>
            <p className="copy mt-4">
              See how an idea and a boundary become a clear brief, with
              practical next steps and an approval rule.
            </p>
          </div>
          <ScopeSample />
          <a
            href="/services/content"
            className="agency-home-text-link agency-example-link"
          >
            Explore content planning
            <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
          </a>
        </div>
      </Section>

      <div id="approach" className="agency-section-anchor">
        <Section className="agency-home-relationship">
          <div className="agency-section-heading">
            <div>
              <p className="eyebrow text-primary">Working together</p>
              <h2 className="h2 mt-2">Clear roles. Your decision.</h2>
            </div>
          </div>
          <div className="agency-relationship-layout">
            <div>
              <ul className="agency-home-commitments">
                {commitments.map((item) => (
                  <li key={item.title}>
                    <Check className="h-4 w-4 text-primary" aria-hidden />
                    <div>
                      <h3 className="h3">{item.title}</h3>
                      <p className="copy mt-2">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="/approach" className="agency-home-text-link">
                How we work{" "}
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
              </a>
            </div>
            <div className="agency-home-starting">
              <h3 className="eyebrow text-primary">How it starts</h3>
              <ol className="agency-home-process">
                {startingSteps.map((step) => (
                  <li key={step.number}>
                    <span className="agency-process-number" aria-hidden>
                      {step.number}
                    </span>
                    <div>
                      <h4 className="font-semibold text-foreground">
                        {step.title}
                      </h4>
                      <p className="copy mt-1">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Section>
      </div>

      <div id="markets" className="agency-section-anchor">
        <Section className="agency-home-practical">
          <div className="agency-practical-layout">
            <div>
              <p className="eyebrow text-primary">Our eight markets</p>
              <h2 className="h2 mt-2">Find your starting point.</h2>
              <p className="copy mt-3">
                Explore agency support for your market, then carry your
                selection into the application.
              </p>
              <ul className="agency-home-market-list">
                {agencyMarkets.map((market) => (
                  <li key={market.id}>
                    <a href={`/markets/${market.id}`} className="group">
                      <span>{market.label}</span>
                      <ArrowRight
                        className="arrow-nudge h-3.5 w-3.5"
                        aria-hidden
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div id="faq" className="agency-section-anchor agency-home-faq">
              <h2 className="h3">Before you apply</h2>
              <div className="agency-home-faq-list">
                {homeFaqIds.map((id) => {
                  const faq = faqs.find((item) => item.id === id);
                  if (!faq) return null;
                  return (
                    <details key={faq.id} className="group">
                      <summary>
                        <span>{faq.question}</span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                          aria-hidden
                        />
                      </summary>
                      <p className="copy">{faq.answer}</p>
                    </details>
                  );
                })}
              </div>
            </div>
          </div>
        </Section>
      </div>

      <div id="apply" className="agency-section-anchor">
        <Section className="agency-home-close">
          <div className="agency-home-close-inner">
            <SectionHeader
              eyebrow="Your next chapter"
              title="Let’s make room for what’s next."
              subtitle="Tell us where you want to go. We’ll start with a conversation about the support you need."
            />
            <a href="/apply" className="btn btn-primary btn-lg">
              Start your application{" "}
              <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
            </a>
            <p className="caption mt-4">
              Profile links and portfolio photos are optional.
            </p>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}
