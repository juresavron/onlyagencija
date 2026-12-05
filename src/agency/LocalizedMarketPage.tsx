import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  FileText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
import { getAgencyLocale } from "./locales";
import { resolveCurrentAgencyHost } from "./host.functions";
import { agencyEditorialHref, editorialPaths } from "./editorial/paths";
import { globalEditorialHref } from "./editorial/global-paths";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import CreatorCollage from "./visual/CreatorCollage";
import { getVisualHomepageCopy } from "./visual/copy";
import { mediaMentions } from "./visual/media";
import type { Market } from "./markets";
import type { AgencyLocaleContent } from "./locales/types";
import type { VisualHomepageCopy } from "./visual/copy";
import "./localized-market.css";

const serviceIds = {
  brand: "strategy",
  content: "content",
  audience: "community",
  operations: "operations",
} as const;

function PlanningSample({
  content,
  visual,
}: {
  content: AgencyLocaleContent;
  visual: VisualHomepageCopy;
}) {
  const [view, setView] = useState(0);
  const items =
    view === 0
      ? content.sample.items
      : view === 1
        ? visual.sample.directionItems
        : visual.sample.approvalItems;
  return (
    <div className="visual-work-layout">
      <div className="visual-work-copy">
        <p className="eyebrow">{content.sample.eyebrow}</p>
        <h2 className="h2">{content.sample.title}</h2>
        <p className="copy">{content.sample.disclosure}</p>
        <div
          className="visual-work-controls"
          role="group"
          aria-label={visual.sample.calendarLabel}
        >
          {visual.sample.formatTags.map((label, index) => (
            <button
              type="button"
              key={label}
              aria-pressed={view === index}
              aria-controls="agency-planning-preview"
              id={`agency-planning-view-${index}`}
              onClick={() => setView(index)}
            >
              <span className="visual-step-number" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{label}</span>
              <ArrowUpRight size={17} aria-hidden />
            </button>
          ))}
        </div>
        <figure className="visual-work-photo">
          <img
            src="/agency/photos/creative-workspace.webp"
            alt=""
            width="1200"
            height="800"
            loading="lazy"
            decoding="async"
          />
          <figcaption>
            {visual.photography.caption}{" "}
            <a
              href="/agency/photos/LICENSE.html"
              target="_blank"
              rel="noreferrer"
            >
              {visual.photography.creditLabel}
            </a>
          </figcaption>
        </figure>
      </div>
      <div className="visual-work-surface">
        <div
          className="visual-work-document"
          id="agency-planning-preview"
          role="region"
          aria-labelledby={`agency-planning-view-${view}`}
        >
          <div className="visual-document-top">
            <span>
              <FileText size={17} aria-hidden />
              Onlytop Agency
            </span>
            <span>{visual.sample.calendarLabel}</span>
          </div>
          <p className="visual-document-index" aria-hidden>
            0{view + 1} / 03
          </p>
          <h3 className="h3" aria-live="polite" aria-atomic="true">
            {visual.sample.formatTags[view]}
          </h3>
          <dl className="visual-brief">
            {items.map((item, index) => (
              <div key={item.label}>
                <span className="visual-brief-number" aria-hidden>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="visual-document-flow">
            <span>
              <Sparkles size={16} aria-hidden />
              {visual.sample.ideaLabel}
            </span>
            <ArrowRight size={15} aria-hidden />
            <span>{visual.sample.preparationLabel}</span>
            <ArrowRight size={15} aria-hidden />
            <span>
              <Check size={16} aria-hidden />
              {visual.sample.approvalLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Shared production design; native SEO and country context stay authoritative. */
export default function LocalizedMarketPage({
  market,
  global = false,
}: {
  market: Market;
  global?: boolean;
}) {
  const content = getAgencyLocale(market.id);
  const visual = getVisualHomepageCopy(market.id);
  const applyHref = global
    ? "/apply"
    : `/apply?market=${encodeURIComponent(market.id)}`;
  const countryHost = !global && resolveCurrentAgencyHost()?.kind === "country";
  const guideHref = global
    ? globalEditorialHref("blog")
    : agencyEditorialHref(market.id, "blog", undefined, countryHost)!;
  const servicesHref = global
    ? "/services"
    : agencyEditorialHref(market.id, "services", undefined, countryHost)!;
  const applyLabel = PUBLIC_APPLICATIONS_OPEN
    ? content.nav.apply
    : visual.applicationStatusLabel;
  const hero = global
    ? {
        eyebrow: "OnlyFans & creator management",
        title: "Your content. A business behind it.",
        lead: "Brand direction, content planning and subscriber experience. Clear responsibilities, a practical plan, and you in control.",
        note: "Your creativity. Your accounts. Your call.",
      }
    : content.hero;
  const principles = [
    {
      title: content.process.accessTitle,
      text: content.process.access,
      icon: ShieldCheck,
    },
    {
      title: content.process.feesTitle,
      text: content.process.fees,
      icon: FileText,
    },
    {
      title: content.process.exitTitle,
      text: content.process.exit,
      icon: ArrowUpRight,
    },
  ];
  const processSteps = PUBLIC_APPLICATIONS_OPEN
    ? content.process.steps
    : visual.closedProcessSteps;
  const faqs = PUBLIC_APPLICATIONS_OPEN
    ? content.faq.items
    : [
        visual.closedApplicationsFaq,
        ...content.faq.items.filter((item) => item.topic !== "applications"),
      ];
  return (
    <AgencyFrame>
      <div
        className={`localized-market-page visual-home ${global ? "visual-home-global" : ""}`}
        lang={content.locale}
      >
        <section
          className="visual-hero"
          aria-labelledby="localized-market-title"
        >
          <div className="visual-container visual-hero-grid">
            <div className="visual-hero-copy">
              <p className="eyebrow visual-kicker">
                <span aria-hidden />
                {hero.eyebrow}
              </p>
              <h1 id="localized-market-title">{hero.title}</h1>
              <p className="lead">{hero.lead}</p>
              <div className="visual-actions">
                <a
                  href={PUBLIC_APPLICATIONS_OPEN ? applyHref : "#services"}
                  className="btn btn-primary btn-lg"
                >
                  {PUBLIC_APPLICATIONS_OPEN
                    ? content.nav.apply
                    : content.nav.services}
                  <ArrowUpRight size={18} aria-hidden />
                </a>
                <a
                  href={PUBLIC_APPLICATIONS_OPEN ? "#services" : guideHref}
                  className="visual-text-link"
                >
                  {PUBLIC_APPLICATIONS_OPEN
                    ? content.nav.services
                    : editorialPaths[market.id].blogLabel}
                  {PUBLIC_APPLICATIONS_OPEN ? (
                    <ArrowDown size={17} aria-hidden />
                  ) : (
                    <ArrowUpRight size={17} aria-hidden />
                  )}
                </a>
              </div>
              <p className="visual-hero-note">
                <ShieldCheck size={17} aria-hidden />
                <span>
                  {PUBLIC_APPLICATIONS_OPEN
                    ? hero.note
                    : visual.applicationsClosedNote}
                </span>
              </p>
              {!PUBLIC_APPLICATIONS_OPEN && (
                <a className="visual-status-link" href={applyHref}>
                  {applyLabel}
                  <ArrowRight size={15} aria-hidden />
                </a>
              )}
            </div>
            <CreatorCollage text={visual.collage} />
          </div>
          <div className="visual-container visual-focus">
            <p className="eyebrow">{visual.focusLabel}</p>
            <ul>
              {content.services.items.map((service) => (
                <li key={service.id}>{service.title}</li>
              ))}
            </ul>
          </div>
        </section>

        {mediaMentions.length > 0 && (
          <section
            className="visual-media"
            aria-labelledby="agency-media-title"
          >
            <div className="visual-container">
              <div className="visual-media-heading">
                <h2 id="agency-media-title">{visual.magazine.title}</h2>
                <p>{visual.magazine.description}</p>
              </div>
              <ul className="visual-media-logos">
                {mediaMentions.map((outlet) => (
                  <li key={outlet.name}>
                    <a
                      href={outlet.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${visual.magazine.readArticle}: ${outlet.name}`}
                    >
                      <img
                        src={outlet.logoSrc}
                        alt={outlet.name}
                        width={outlet.logoWidth}
                        height={outlet.logoHeight}
                        loading="lazy"
                        decoding="async"
                      />
                      <ArrowUpRight size={15} aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Section className="localized-market-section visual-services">
          <div id="services" className="localized-market-anchor">
            <div className="visual-heading-row">
              <div>
                <p className="eyebrow">{content.services.eyebrow}</p>
                <h2 className="h2">{content.services.title}</h2>
                <p className="copy">{content.services.lead}</p>
              </div>
              <a className="visual-text-link" href={servicesHref}>
                {editorialPaths[market.id].servicesLabel}
                <ArrowUpRight size={17} aria-hidden />
              </a>
            </div>
            <div className="visual-service-grid">
              {content.services.items.map((service, index) => (
                <article key={service.id} className="visual-service-card">
                  <div className="visual-card-top">
                    <span className="visual-card-number" aria-hidden>
                      0{index + 1}
                    </span>
                    <ArrowUpRight size={22} aria-hidden />
                  </div>
                  <h3 className="h3">{service.title}</h3>
                  <p className="copy">{service.description}</p>
                  <ul>
                    {service.outputs.map((output) => (
                      <li key={output}>
                        <Check size={17} aria-hidden />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={
                      global
                        ? `/services/${serviceIds[service.id]}`
                        : agencyEditorialHref(
                            market.id,
                            "service",
                            serviceIds[service.id],
                            countryHost,
                          )
                    }
                    className="visual-text-link"
                    aria-label={`${editorialPaths[market.id].viewServiceLabel}: ${service.title}`}
                  >
                    {editorialPaths[market.id].viewServiceLabel}
                    <ArrowRight size={17} aria-hidden />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section visual-work">
          <PlanningSample content={content} visual={visual} />
        </Section>

        <Section className="localized-market-section visual-approach">
          <div id="approach" className="localized-market-anchor">
            <SectionHeader
              eyebrow={content.process.eyebrow}
              title={content.process.title}
            />
            <ol className="visual-process-grid">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="visual-step-number" aria-hidden>
                    0{index + 1}
                  </span>
                  <h3 className="h3">{step.title}</h3>
                  <p className="copy">{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="visual-principles-heading">
              <span className="eyebrow">{visual.workingPrinciples}</span>
            </div>
            <div className="visual-principles">
              {principles.map(({ title, text, icon: Icon }) => (
                <article key={title}>
                  <Icon size={25} aria-hidden />
                  <h3 className="h3">{title}</h3>
                  <p className="copy">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section visual-guides">
          <div className="visual-heading-row">
            <div>
              <p className="eyebrow">{visual.blog.eyebrow}</p>
              <h2 className="h2">{visual.blog.title}</h2>
              <p className="copy">{visual.blog.description}</p>
            </div>
            <a className="visual-text-link" href={guideHref}>
              {visual.blog.allGuides}
              <ArrowUpRight size={17} aria-hidden />
            </a>
          </div>
          <div className="visual-guide-grid">
            {visual.blog.guides.map((guide, index) => (
              <a
                className="visual-guide-card"
                key={guide.id}
                href={
                  global
                    ? globalEditorialHref("article", guide.id)
                    : agencyEditorialHref(
                        market.id,
                        "article",
                        guide.id,
                        countryHost,
                      )
                }
              >
                <div className="visual-guide-art" aria-hidden>
                  <span>0{index + 1}</span>
                  {index === 0 ? (
                    <Sparkles size={42} strokeWidth={1.3} />
                  ) : index === 1 ? (
                    <FileText size={42} strokeWidth={1.3} />
                  ) : (
                    <ShieldCheck size={42} strokeWidth={1.3} />
                  )}
                </div>
                <div className="visual-guide-copy">
                  <h3 className="h3">{guide.title}</h3>
                  <p className="copy">{guide.description}</p>
                  <span className="visual-text-link">
                    {visual.blog.readGuide}
                    <ArrowRight size={17} aria-hidden />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Section>

        <Section className="localized-market-section visual-faq">
          <div id="faq" className="localized-market-anchor visual-faq-grid">
            <div>
              <p className="eyebrow">{content.faq.eyebrow}</p>
              <h2 className="h2">{content.faq.title}</h2>
              <p className="copy">{visual.supportingHeadline}</p>
            </div>
            <div className="visual-faq-items">
              {faqs.map((item) => (
                <details key={item.q} className="localized-market-faq group">
                  <summary>
                    <span>{item.q}</span>
                    <ChevronDown size={18} aria-hidden />
                  </summary>
                  <p className="copy">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section visual-closing">
          <div className="visual-closing-panel">
            <Sparkles size={32} strokeWidth={1.4} aria-hidden />
            <h2 className="h2">
              {PUBLIC_APPLICATIONS_OPEN
                ? content.cta.title
                : visual.supportingHeadline}
            </h2>
            <p>
              {PUBLIC_APPLICATIONS_OPEN
                ? content.cta.text
                : visual.applicationsClosedNote}
            </p>
            <div className="visual-actions">
              <a
                href={PUBLIC_APPLICATIONS_OPEN ? applyHref : guideHref}
                className="btn btn-lg visual-white-button"
              >
                {PUBLIC_APPLICATIONS_OPEN
                  ? content.cta.button
                  : visual.blog.allGuides}
                <ArrowUpRight size={18} aria-hidden />
              </a>
              {!PUBLIC_APPLICATIONS_OPEN && (
                <a href={applyHref} className="visual-closing-status">
                  {applyLabel}
                  <ArrowRight size={16} aria-hidden />
                </a>
              )}
            </div>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}
