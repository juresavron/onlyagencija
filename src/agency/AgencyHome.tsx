import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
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

const servicePhotos = [
  {
    src: "/agency/photos/portrait-blue.webp",
    alt: "Illustrative portrait of a woman wearing a blue sweater",
    position: "center 35%",
  },
  {
    src: "/agency/photos/creator-studio.webp",
    alt: "Illustrative portrait of a creator with blue hair through a ring light",
    position: "center",
  },
  {
    src: "/agency/photos/portrait-sunlight.webp",
    alt: "Illustrative portrait of a woman wearing sunglasses against a yellow wall",
    position: "center",
  },
  {
    src: "/agency/photos/creative-workspace.webp",
    alt: "Illustrative working scene of a person at a laptop",
    position: "center",
  },
];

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
            <p className="eyebrow text-primary">
              Creator management · On your terms
            </p>
            <h1 className="display" id="agency-home-title">
              Your talent.
              <span className="text-primary">Our full focus.</span>
            </h1>
            <p className="lead agency-hero-lead">
              Management for paid-content creators who want a clearer direction
              and a more considered way of working.
            </p>
            <p className="copy agency-hero-support">
              Keep your voice. Get practical support with strategy, content,
              audience and the everyday business around it.
            </p>
            <div className="agency-home-actions">
              <a href="/apply" className="btn btn-primary btn-lg">
                Apply now{" "}
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
              </a>
              <a href="/services" className="btn btn-secondary btn-lg">
                Our services{" "}
                <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>
          <figure className="agency-home-hero-photo">
            <div className="agency-hero-image img-frame">
              <img
                src="/agency/photos/creator-studio.webp"
                alt="Illustrative portrait of a creator with blue hair through a ring light"
                width="1200"
                height="864"
                fetchPriority="high"
              />
            </div>
            <figcaption className="agency-hero-caption">
              <span className="microlabel">
                Creator first. In every detail.
              </span>
              <span>Editorial photography · not client endorsements</span>
            </figcaption>
          </figure>
        </div>
        <div className="agency-home-container agency-hero-market-wrap">
          <nav className="agency-hero-markets" aria-label="Agency markets">
            <span className="microlabel">Your market:</span>
            <ul>
              {agencyMarkets.map((market) => (
                <li key={market.id}>
                  <a href={`/markets/${market.id}`} className="chip chip-sm">
                    {market.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div id="services" className="agency-section-anchor">
        <Section className="agency-home-services">
          <SectionHeader
            eyebrow="The work behind your next move"
            title="Four services. One connected plan."
            subtitle="From a clearer brand to a more organised day-to-day. Explore where support could make the biggest difference to your creator business."
          />
          <div className="agency-photo-services">
            {services.map((service, index) => (
              <a
                key={service.id}
                href={`/services/${service.id}`}
                className="agency-photo-service card-base card-hover group"
              >
                <div className="agency-service-image img-frame">
                  <img
                    src={servicePhotos[index].src}
                    alt={servicePhotos[index].alt}
                    width="600"
                    height="450"
                    loading="lazy"
                    className="img-drift"
                    style={{ objectPosition: servicePhotos[index].position }}
                  />
                </div>
                <div className="agency-photo-service-copy">
                  <div className="agency-service-meta">
                    <span className="eyebrow text-primary" aria-hidden>
                      0{index + 1}
                    </span>
                    <ArrowRight
                      className="arrow-nudge h-4 w-4 text-primary"
                      aria-hidden
                    />
                  </div>
                  <h3 className="h3">{service.title}</h3>
                  <p className="copy agency-service-description">
                    {serviceOutputs[service.id]}
                  </p>
                  <span className="agency-photo-service-cta">
                    Explore this service
                  </span>
                </div>
              </a>
            ))}
          </div>
          <div className="agency-services-action">
            <a href="/services" className="btn btn-secondary">
              See how the services work together
              <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
            </a>
          </div>
        </Section>
      </div>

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
              eyebrow="Your next step"
              title="Tell us what you want to work on."
              subtitle="Share your goals and the help you are looking for. Review your details before sending an application."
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
