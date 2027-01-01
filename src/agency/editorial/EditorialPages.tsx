import { WorkingWeek, GuideDecision } from "./WorkingWeek";
import { FeeCalculator } from "./FeeCalculator";
import { Check } from "lucide-react";
import { notFound } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/Section";
import { AgencyFrame } from "../AgencyFrame";
import { resolveCurrentAgencyHost } from "../host.functions";
import { getAgencyLocale } from "../locales";
import { getAgencyEditorial } from "./index";
import { agencyEditorialHref, type EditorialKind } from "./paths";
import type {
  AgencyEditorial,
  AgencyGuide,
  AgencyEditorialService,
  EditorialSection,
} from "./types";
import "./editorial.css";
import { globalEditorialHref } from "./global-paths";
import { PUBLIC_APPLICATIONS_OPEN } from "../application-release";
import { getRecruitmentCopy } from "../visual/recruitment-copy";

function useEditorialLinks(marketId: string, global = false) {
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  return {
    home: global || countryHost ? "/" : `/markets/${marketId}`,
    href: (kind: EditorialKind, id?: string) =>
      (global
        ? globalEditorialHref(kind, id)
        : agencyEditorialHref(marketId, kind, id, countryHost))!,
  };
}

function Breadcrumbs({
  editorial,
  home,
  collection,
  current,
}: {
  editorial: AgencyEditorial;
  home: string;
  collection?: { label: string; href: string };
  current: string;
}) {
  return (
    <nav
      aria-label={editorial.labels.breadcrumb}
      className="agency-editorial-breadcrumb caption mb-5"
    >
      <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <li>
          <a href={home}>{editorial.labels.home}</a>
        </li>
        {collection && (
          <li>
            <span aria-hidden="true">/</span>{" "}
            <a href={collection.href}>{collection.label}</a>
          </li>
        )}
        <li className="agency-editorial-breadcrumb-current">
          <span aria-hidden="true">/</span>{" "}
          <span aria-current="page" className="text-foreground">
            {current}
          </span>
        </li>
      </ol>
    </nav>
  );
}

function EditorialList({
  items,
  label,
  href,
  headingLevel = 2,
}: {
  items: (AgencyGuide | AgencyEditorialService)[];
  label: string;
  href: (id: string) => string;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map((item) => (
        <a
          key={item.id}
          href={href(item.id)}
          className="agency-editorial-card card-base card-hover flex min-w-0 flex-col p-5 sm:p-6"
          aria-labelledby={`editorial-card-${item.id}`}
        >
          <Heading className="h3" id={`editorial-card-${item.id}`}>
            {item.title}
          </Heading>
          <p className="copy mb-5 mt-3">{item.description}</p>
          <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-foreground">
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}

function NativeList({ items }: { items: string[] }) {
  return (
    <ul className="agency-editorial-list space-y-3">
      {items.map((item) => (
        <li key={item} className="copy flex items-start gap-3">
          <Check className="mt-1 h-4 w-4 shrink-0 text-primary" aria-hidden />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Contents({
  label,
  sections,
  extra,
}: {
  label: string;
  sections: EditorialSection[];
  extra: { id: string; label: string }[];
}) {
  return (
    <nav
      aria-label={label}
      className="agency-editorial-contents card-base p-5 sm:p-6"
    >
      <h2 className="text-sm font-semibold text-foreground">{label}</h2>
      <ol className="mt-3 space-y-2">
        {[
          ...sections.map((section, index) => ({
            id: `section-${index + 1}`,
            label: section.heading,
          })),
          ...extra,
        ].map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="copy inline-flex py-1 underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function BodySections({ sections }: { sections: EditorialSection[] }) {
  return sections.map((section, index) => (
    <section
      key={section.heading}
      id={`section-${index + 1}`}
      className="agency-editorial-body-section"
    >
      <h2 className="h2">{section.heading}</h2>
      {section.paragraphs.map((paragraph) => (
        <p key={paragraph} className="copy mt-4">
          {paragraph}
        </p>
      ))}
      {!!section.bullets?.length && (
        <div className="mt-5">
          <NativeList items={section.bullets} />
        </div>
      )}
      {section.table && (
        <div
          className="agency-editorial-table-scroll mt-5"
          role="region"
          aria-labelledby={`section-${index + 1}-table`}
          tabIndex={0}
        >
          <table className="agency-editorial-table">
            <caption id={`section-${index + 1}-table`}>
              {section.table.caption}
            </caption>
            <thead>
              <tr>
                {section.table.columns.map((column) => (
                  <th key={column} scope="col">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, columnIndex) => (
                    <td key={columnIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  ));
}

function ApplicationStatus({
  editorial,
  service,
  global = false,
}: {
  editorial: AgencyEditorial;
  service?: string;
  global?: boolean;
}) {
  const params = new URLSearchParams(
    global ? undefined : { market: editorial.marketId },
  );
  if (service) params.set("service", service);
  return (
    <aside className="agency-editorial-application card-base bg-[var(--primary-soft)] p-5 sm:p-6">
      <p className="copy">
        {PUBLIC_APPLICATIONS_OPEN
          ? getRecruitmentCopy(editorial.marketId).description
          : editorial.labels.applicationNote}
      </p>
      <a
        href={params.size ? `/apply?${params}` : "/apply"}
        className="btn btn-secondary mt-4"
      >
        {PUBLIC_APPLICATIONS_OPEN
          ? getRecruitmentCopy(editorial.marketId).actionLabel
          : editorial.labels.apply}
      </a>
    </aside>
  );
}

function EditorialIndex({
  marketId,
  kind,
  global = false,
}: {
  marketId: string;
  kind: "blog" | "services";
  global?: boolean;
}) {
  const editorial = getAgencyEditorial(marketId);
  const locale = getAgencyLocale(marketId);
  const links = useEditorialLinks(marketId, global);
  const collection = kind === "blog" ? editorial.blog : editorial.services;
  return (
    <AgencyFrame>
      <div className="agency-editorial" lang={locale.locale}>
        <Section className="agency-editorial-heading">
          <Breadcrumbs
            editorial={editorial}
            home={links.home}
            current={collection.title}
          />
          <PageHeader title={collection.title} lead={collection.description} />
          <div className="mx-auto max-w-5xl">
            {kind === "services" && (
              <WorkingWeek
                market={marketId}
                fees={links.href("article", "fees")}
                exit={links.href("article", "contracts")}
              />
            )}
            <EditorialList
              items={
                kind === "blog" ? editorial.guides : editorial.servicePages
              }
              label={
                kind === "blog"
                  ? editorial.labels.readGuide
                  : editorial.labels.viewService
              }
              href={(id) =>
                links.href(kind === "blog" ? "article" : "service", id)
              }
            />
            <p className="caption mt-6">{editorial.labels.editorialNote}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={links.href(kind === "blog" ? "services" : "blog")}
                className="btn btn-secondary"
              >
                {kind === "blog"
                  ? editorial.labels.allServices
                  : editorial.labels.allGuides}
              </a>
            </div>
          </div>
        </Section>
      </div>
    </AgencyFrame>
  );
}

export function AgencyGuidesPage({
  marketId,
  global = false,
}: {
  marketId: string;
  global?: boolean;
}) {
  return <EditorialIndex marketId={marketId} kind="blog" global={global} />;
}

export function AgencyServicesPage({ marketId }: { marketId: string }) {
  return <EditorialIndex marketId={marketId} kind="services" />;
}

export function AgencyArticlePage({
  marketId,
  articleId,
  global = false,
}: {
  marketId: string;
  articleId: string;
  global?: boolean;
}) {
  const editorial = getAgencyEditorial(marketId);
  const article = editorial.guides.find((guide) => guide.id === articleId);
  const locale = getAgencyLocale(marketId);
  const links = useEditorialLinks(marketId, global);
  if (!article) throw notFound();
  const guides = editorial.guides.filter((guide) =>
    article.relatedGuides.includes(guide.id),
  );
  const services = editorial.servicePages.filter((service) =>
    article.relatedServices.includes(service.id),
  );
  return (
    <AgencyFrame>
      <article
        className="agency-editorial agency-editorial-article"
        lang={locale.locale}
      >
        <Section className="agency-editorial-heading">
          <Breadcrumbs
            editorial={editorial}
            home={links.home}
            collection={{
              label: editorial.labels.allGuides,
              href: links.href("blog"),
            }}
            current={article.title}
          />
          <div className="agency-editorial-article-header">
            <PageHeader title={article.title} lead={article.lead}>
              <p className="caption">{editorial.labels.byline}</p>
            </PageHeader>
          </div>
          <div className="agency-editorial-reading">
            {article.id === "fees" && <FeeCalculator market={marketId} />}
            <Contents
              label={editorial.labels.contents}
              sections={article.sections}
              extra={[
                ...(article.checklist.length
                  ? [{ id: "checklist", label: editorial.labels.checklist }]
                  : []),
                ...(article.sources?.length
                  ? [{ id: "sources", label: editorial.labels.sources }]
                  : []),
              ]}
            />
            <BodySections sections={article.sections} />
            <GuideDecision
              market={marketId}
              id={article.id}
              services={links.href("services")}
              fees={links.href("article", "fees")}
              exit={links.href("article", "contracts")}
            />
            {!!article.checklist.length && (
              <section
                id="checklist"
                className="agency-editorial-body-section card-base bg-muted/20 p-5 sm:p-6"
              >
                <h2 className="h2 mb-5">{editorial.labels.checklist}</h2>
                <NativeList items={article.checklist} />
              </section>
            )}
            {!!article.sources?.length && (
              <section id="sources" className="agency-editorial-body-section">
                <h2 className="h2 mb-4">{editorial.labels.sources}</h2>
                <ul className="agency-editorial-sources">
                  {article.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url}>{source.label}</a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <p className="caption mt-8">{editorial.labels.editorialNote}</p>
          </div>
        </Section>
        {!!services.length && (
          <Section className="agency-editorial-related">
            <h2 className="h2 mb-6 text-center">
              {editorial.labels.relatedServices}
            </h2>
            <div className="mx-auto max-w-5xl">
              <EditorialList
                items={services}
                headingLevel={3}
                label={editorial.labels.viewService}
                href={(id) => links.href("service", id)}
              />
            </div>
          </Section>
        )}
        {!!guides.length && (
          <Section className="agency-editorial-related">
            <h2 className="h2 mb-6 text-center">
              {editorial.labels.relatedGuides}
            </h2>
            <div className="mx-auto max-w-5xl">
              <EditorialList
                items={guides}
                headingLevel={3}
                label={editorial.labels.readGuide}
                href={(id) => links.href("article", id)}
              />
            </div>
          </Section>
        )}
        <Section className="agency-editorial-related">
          <div className="agency-editorial-reading">
            <ApplicationStatus editorial={editorial} global={global} />
            <a href={links.href("blog")} className="btn btn-secondary mt-5">
              {editorial.labels.allGuides}
            </a>
          </div>
        </Section>
      </article>
    </AgencyFrame>
  );
}

export function AgencyEditorialServicePage({
  marketId,
  serviceId,
}: {
  marketId: string;
  serviceId: string;
}) {
  const editorial = getAgencyEditorial(marketId);
  const service = editorial.servicePages.find((item) => item.id === serviceId);
  const locale = getAgencyLocale(marketId);
  const links = useEditorialLinks(marketId);
  if (!service) throw notFound();
  const guides = editorial.guides.filter((guide) =>
    service.relatedGuides.includes(guide.id),
  );
  return (
    <AgencyFrame>
      <article className="agency-editorial" lang={locale.locale}>
        <Section className="agency-editorial-heading">
          <Breadcrumbs
            editorial={editorial}
            home={links.home}
            collection={{
              label: editorial.services.title,
              href: links.href("services"),
            }}
            current={service.title}
          />
          <PageHeader title={service.title} lead={service.lead} />
          <div className="agency-editorial-reading">
            <Contents
              label={editorial.labels.contents}
              sections={service.sections}
              extra={[
                { id: "outputs", label: editorial.labels.outputs },
                { id: "creator-role", label: editorial.labels.creatorRole },
                { id: "execution", label: editorial.labels.execution },
              ]}
            />
            <BodySections sections={service.sections} />
            <section id="outputs" className="agency-editorial-body-section">
              <h2 className="h2 mb-5">{editorial.labels.outputs}</h2>
              <NativeList items={service.outputs} />
            </section>
            <section
              id="creator-role"
              className="agency-editorial-body-section"
            >
              <h2 className="h2 mb-5">{editorial.labels.creatorRole}</h2>
              <NativeList items={service.creatorRole} />
            </section>
            <section
              id="execution"
              className="agency-editorial-body-section card-base bg-muted/20 p-5 sm:p-6"
            >
              <h2 className="h2 mb-4">{editorial.labels.execution}</h2>
              <p className="copy">{service.executionBoundary}</p>
            </section>
            <p className="caption mt-8">{editorial.labels.editorialNote}</p>
          </div>
        </Section>
        {!!guides.length && (
          <Section className="agency-editorial-related">
            <h2 className="h2 mb-6 text-center">
              {editorial.labels.relatedGuides}
            </h2>
            <div className="mx-auto max-w-5xl">
              <EditorialList
                items={guides}
                headingLevel={3}
                label={editorial.labels.readGuide}
                href={(id) => links.href("article", id)}
              />
            </div>
          </Section>
        )}
        <Section className="agency-editorial-related">
          <div className="agency-editorial-reading">
            <ApplicationStatus editorial={editorial} service={service.id} />
            <a href={links.href("services")} className="btn btn-secondary mt-5">
              {editorial.labels.allServices}
            </a>
          </div>
        </Section>
      </article>
    </AgencyFrame>
  );
}
