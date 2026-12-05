import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeader } from "@/components/Section";
import { AgencyFrame } from "./AgencyFrame";
import { getAgencyLocale } from "./locales";
import { resolveCurrentAgencyHost } from "./host.functions";
import { agencyEditorialHref, editorialPaths } from "./editorial/paths";
import type { Market } from "./markets";
import "./localized-market.css";

const serviceIds = {
  brand: "strategy",
  content: "content",
  audience: "community",
  operations: "operations",
} as const;

/** Country agency content has its own language; it never uses directory proof. */
export default function LocalizedMarketPage({ market }: { market: Market }) {
  const content = getAgencyLocale(market.id);
  const applyHref = `/apply?market=${encodeURIComponent(market.id)}`;
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  return (
    <AgencyFrame>
      <div className="localized-market-page" lang={content.locale}>
        <section
          className="localized-market-offer section-sm mx-auto max-w-7xl px-4"
          aria-labelledby="localized-market-title"
        >
          <PageHeader
            eyebrow={content.hero.eyebrow}
            title={
              <span id="localized-market-title">{content.hero.title}</span>
            }
            lead={content.hero.lead}
          >
            <div className="localized-market-actions flex flex-wrap justify-center gap-3">
              <a href={applyHref} className="btn btn-primary btn-lg">
                {content.nav.apply}{" "}
                <ArrowRight
                  className="arrow-nudge h-4 w-4 shrink-0"
                  aria-hidden="true"
                />
              </a>
              <a href="#services" className="btn btn-secondary btn-lg">
                {content.nav.services}
              </a>
            </div>
            <p className="caption mx-auto mt-4 max-w-2xl">
              {content.hero.note}
            </p>
          </PageHeader>
        </section>

        <Section className="localized-market-section">
          <div id="services" className="localized-market-anchor">
            <SectionHeader
              eyebrow={content.services.eyebrow}
              title={content.services.title}
              subtitle={content.services.lead}
            />
            <div className="grid gap-4 md:grid-cols-2">
              {content.services.items.map((service, index) => (
                <article
                  key={service.id}
                  className="localized-market-service card-base flex min-w-0 flex-col p-5 sm:p-6"
                >
                  <span className="eyebrow text-primary" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="h3 mt-3">{service.title}</h3>
                  <p className="copy mt-3">{service.description}</p>
                  <ul className="my-5 space-y-3 border-t border-border pt-4">
                    {service.outputs.map((output) => (
                      <li
                        key={output}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{output}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1">
                    <a
                      href={agencyEditorialHref(
                        market.id,
                        "service",
                        serviceIds[service.id],
                        countryHost,
                      )}
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-foreground hover:underline"
                      aria-label={`${editorialPaths[market.id].viewServiceLabel}: ${service.title}`}
                    >
                      {editorialPaths[market.id].viewServiceLabel}
                      <ArrowRight
                        className="arrow-nudge h-4 w-4 shrink-0"
                        aria-hidden
                      />
                    </a>
                    <a
                      href={`${applyHref}&service=${serviceIds[service.id]}`}
                      className="inline-flex min-h-11 items-center text-sm text-muted-foreground hover:underline"
                      aria-label={`${content.nav.apply}: ${service.title}`}
                    >
                      {content.nav.apply}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section bg-muted/20">
          <SectionHeader
            eyebrow={content.sample.eyebrow}
            title={content.sample.title}
            subtitle={content.sample.disclosure}
          />
          <dl className="localized-market-sample card-base mx-auto max-w-4xl divide-y divide-border px-5 sm:px-7">
            {content.sample.items.map((item) => (
              <div
                key={item.label}
                className="grid gap-2 py-5 sm:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] sm:gap-6"
              >
                <dt className="text-sm font-semibold text-foreground">
                  {item.label}
                </dt>
                <dd className="copy">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section className="localized-market-section">
          <div id="approach" className="localized-market-anchor">
            <SectionHeader
              eyebrow={content.process.eyebrow}
              title={content.process.title}
            />
            <ol className="grid gap-6 md:grid-cols-3">
              {content.process.steps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    className="stat shrink-0 pt-0.5 font-semibold text-primary"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="h3">{step.title}</h3>
                    <p className="copy mt-3">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid gap-5 border-t border-border pt-6 md:grid-cols-3">
              {[
                {
                  title: content.process.feesTitle,
                  text: content.process.fees,
                },
                {
                  title: content.process.accessTitle,
                  text: content.process.access,
                },
                {
                  title: content.process.exitTitle,
                  text: content.process.exit,
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="copy mt-2">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section">
          <div id="faq" className="localized-market-anchor">
            <SectionHeader
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
            />
            <div className="mx-auto max-w-3xl divide-y divide-border border-y border-border">
              {content.faq.items.map((item) => (
                <details key={item.q} className="localized-market-faq group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold text-foreground">
                    <span>{item.q}</span>
                    <ChevronDown
                      className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="copy pb-5">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>

        <Section className="localized-market-section localized-market-cta">
          <div className="card-base mx-auto max-w-3xl bg-[var(--primary-soft)] p-6 text-center sm:p-8">
            <h2 className="h2 text-balance">{content.cta.title}</h2>
            <p className="copy mx-auto mt-3 max-w-2xl">{content.cta.text}</p>
            <a href={applyHref} className="btn btn-primary btn-lg mt-6">
              {content.cta.button}
              <ArrowRight
                className="arrow-nudge h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}
