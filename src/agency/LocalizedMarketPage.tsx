import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Section, SectionHeader } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
import { getAgencyLocale } from "./locales";
import { resolveCurrentAgencyHost } from "./host.functions";
import { agencyEditorialHref, editorialPaths } from "./editorial/paths";
import { globalEditorialHref } from "./editorial/global-paths";
import type { GuideId } from "./editorial/types";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import CreatorCollage from "./visual/CreatorCollage";
import AgencyMetrics from "./visual/AgencyMetrics";
import AgencyResults from "./visual/AgencyResults";
import AgencyReach from "./visual/AgencyReach";
import AgencyTestimonials from "./visual/AgencyTestimonials";
import { getVisualHomepageCopy } from "./visual/copy";
import { getRecruitmentCopy } from "./visual/recruitment-copy";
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
  id,
}: {
  content: AgencyLocaleContent;
  visual: VisualHomepageCopy;
  id?: string;
}) {
  const [view, setView] = useState(0);
  const items =
    view === 0
      ? content.sample.items
      : view === 1
        ? visual.sample.directionItems
        : visual.sample.approvalItems;
  return (
    <div className="visual-work-layout localized-market-anchor" id={id}>
      <div className="visual-work-copy">
        <h2 className="h2">{content.sample.title}</h2>
        <p className="copy">{content.sample.disclosure}</p>
      </div>
      <div className="visual-work-surface">
        <div
          className="visual-work-document"
          id="agency-planning-preview"
          role="region"
          aria-labelledby={`agency-planning-view-${view}`}
        >
          <div className="visual-document-top">
            <span>Onlytop Agency</span>
            <span>{visual.sample.calendarLabel}</span>
          </div>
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
                {label}
              </button>
            ))}
          </div>
          <dl className="visual-brief" aria-live="polite" aria-atomic="true">
            {items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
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
  const recruitment = getRecruitmentCopy(market.id);
  const applyHref = global
    ? "/apply"
    : `/apply?market=${encodeURIComponent(market.id)}`;
  const countryHost = !global && resolveCurrentAgencyHost()?.kind === "country";
  const guideHref = global
    ? globalEditorialHref("blog")
    : agencyEditorialHref(market.id, "blog", undefined, countryHost)!;
  const articleHref = (id: GuideId) =>
    global
      ? globalEditorialHref("article", id)
      : agencyEditorialHref(market.id, "article", id, countryHost);
  const servicesHref = global
    ? "/services"
    : agencyEditorialHref(market.id, "services", undefined, countryHost)!;
  const applyLabel = PUBLIC_APPLICATIONS_OPEN
    ? content.nav.apply
    : visual.applicationStatusLabel;
  const hero = content.hero;
  const sampleId =
    global || hero.showPlanningLinks ? "planning-sample" : undefined;
  const principles = [
    {
      title: content.process.accessTitle,
      text: content.process.access,
      guideId: "account-ownership",
      guideLabel: content.process.guideLabels.accountOwnership,
    },
    {
      title: content.process.feesTitle,
      text: content.process.fees,
      guideId: "fees",
      guideLabel: content.process.guideLabels.fees,
    },
    {
      title: content.process.exitTitle,
      text: content.process.exit,
      guideId: "contracts",
      guideLabel: content.process.guideLabels.contracts,
    },
  ] as const;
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
              {!global && (
                <p className="eyebrow visual-kicker">{hero.eyebrow}</p>
              )}
              <h1 id="localized-market-title">
                {global ? (
                  <>
                    <span className="visual-hero-line">OnlyFans</span>{" "}
                    <span className="visual-hero-line">agency</span>{" "}
                    <span className="visual-hero-line visual-hero-emphasis">
                      for creators
                    </span>
                  </>
                ) : (
                  hero.title.split(/(OnlyFans)/).map((part, index) =>
                    part === "OnlyFans" ? (
                      <span className="visual-hero-emphasis" key={index}>
                        {part}
                      </span>
                    ) : (
                      part
                    ),
                  )
                )}
              </h1>
              <p className="lead">
                {global
                  ? "We help you build a content calendar and prepare recording briefs. You approve the content, and we agree the scope and fees before work starts."
                  : hero.lead}
              </p>
              <div className="visual-actions">
                <a
                  href={PUBLIC_APPLICATIONS_OPEN ? applyHref : "#services"}
                  className="btn btn-primary btn-lg"
                >
                  {PUBLIC_APPLICATIONS_OPEN
                    ? content.nav.apply
                    : content.nav.services}
                </a>
                <a
                  href={PUBLIC_APPLICATIONS_OPEN ? "#services" : guideHref}
                  className="visual-text-link"
                >
                  {PUBLIC_APPLICATIONS_OPEN
                    ? content.nav.services
                    : editorialPaths[market.id].blogLabel}
                </a>
              </div>
              {sampleId && (
                <div className="flex flex-wrap gap-x-5 pt-1 max-[900px]:justify-center">
                  <a className="visual-text-link" href={`#${sampleId}`}>
                    {content.sample.title}
                  </a>
                  <a className="visual-text-link" href={articleHref("fees")}>
                    {content.process.guideLabels.fees}
                  </a>
                </div>
              )}
              <p className="visual-hero-note">
                {PUBLIC_APPLICATIONS_OPEN
                  ? `${recruitment.title}. ${recruitment.statusLabel}.`
                  : visual.applicationsClosedNote}
              </p>
              {!PUBLIC_APPLICATIONS_OPEN && (
                <a className="visual-status-link" href={applyHref}>
                  {applyLabel}
                </a>
              )}
            </div>
            <CreatorCollage text={visual.collage} />
          </div>
        </section>

        <AgencyMetrics marketId={market.id} />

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
              </a>
            </div>
            <div className="visual-service-grid">
              {content.services.items.map((service) => (
                <article key={service.id} className="visual-service-card">
                  <h3 className="h3">{service.title}</h3>
                  <p className="copy">{service.description}</p>
                  <ul>
                    {service.outputs.map((output) => (
                      <li key={output}>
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
                  </a>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section visual-work">
          <PlanningSample content={content} visual={visual} id={sampleId} />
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
                    {index + 1}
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
              {principles.map(({ title, text, guideId, guideLabel }) => (
                <article key={guideId}>
                  <h3 className="h3">{title}</h3>
                  <p className="copy">{text}</p>
                  <a className="visual-text-link" href={articleHref(guideId)}>
                    {guideLabel}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <AgencyTestimonials marketId={market.id} />
        <AgencyResults marketId={market.id} />

        <AgencyReach marketId={market.id} global={global} />

        <Section className="localized-market-section visual-guides">
          <div className="visual-heading-row">
            <div>
              <p className="eyebrow">{visual.blog.eyebrow}</p>
              <h2 className="h2">{visual.blog.title}</h2>
              <p className="copy">{visual.blog.description}</p>
            </div>
            <a className="visual-text-link" href={guideHref}>
              {visual.blog.allGuides}
            </a>
          </div>
          <div className="visual-guide-grid">
            {visual.blog.guides.map((guide) => (
              <a
                className="visual-guide-card"
                key={guide.id}
                href={articleHref(guide.id)}
              >
                <div className="visual-guide-copy">
                  <h3 className="h3">{guide.title}</h3>
                  <p className="copy">{guide.description}</p>
                  <span className="visual-text-link">
                    {visual.blog.readGuide}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Section>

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
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <Section className="localized-market-section visual-faq">
          <div id="faq" className="localized-market-anchor visual-faq-grid">
            <div>
              <p className="eyebrow">{content.faq.eyebrow}</p>
              <h2 className="h2">{content.faq.title}</h2>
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
          <div
            className={`visual-closing-panel${PUBLIC_APPLICATIONS_OPEN ? " agency-recruitment" : ""}`}
          >
            <h2 className="h2">
              {PUBLIC_APPLICATIONS_OPEN
                ? recruitment.title
                : visual.supportingHeadline}
            </h2>
            <p>
              {PUBLIC_APPLICATIONS_OPEN
                ? recruitment.description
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
              </a>
              {!PUBLIC_APPLICATIONS_OPEN && (
                <a href={applyHref} className="visual-closing-status">
                  {applyLabel}
                </a>
              )}
            </div>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}
