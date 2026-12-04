import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { buildMeta, jsonLd } from "@/lib/seo";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { getContent } from "@/tenants/content";
import { categorySlug } from "@/lib/category-slug";

export const Route = createFileRoute("/faq")({
  head: ({ match }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    const title = msg(m, "faq.meta.title", { ...tp, site: t.name });
    const desc = msg(m, "faq.meta.description", { ...tp, site: t.name });
    const faq = getContent(t.key).faq;
    return {
      ...buildMeta(t, { title, description: desc, path: "/faq" }),
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      ],
    };
  },
  component: FAQPage,
});

/**
 * Stable anchor id for a FAQ question, so an answer can be deep-linked and
 * cited (…/faq#faq-is-onlyfans-legal-in-the-uk).
 *
 * categorySlug only keeps Latin-ASCII, so a fully Greek or Cyrillic question
 * folds to an empty string — every entry on those tenants would otherwise
 * collide on one id. Those fall back to a positional id, which is stable as
 * long as the pack's question order is (it is: the packs are hand-authored
 * arrays).
 */
function faqAnchor(question: string, index: number): string {
  const slug = categorySlug(question).slice(0, 60).replace(/-+$/, "");
  return slug ? `faq-${slug}` : `faq-${index + 1}`;
}

function FAQPage() {
  const t = useT();
  const tenant = useTenant();
  const faq = getContent(tenant.key).faq;

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <PageShell width="narrow">
        <PageHeader
          align="center"
          title={<span className="block text-balance">{t("faq.title")}</span>}
          lead={t("faq.lead", { site: tenant.name })}
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.faq") },
          ]}
        />
        {/* Each Q&A carries a stable id and a real heading element. Without
            them an assistant (or a person) could not deep-link or cite a
            specific answer — the whole page was one anonymous blob of
            <summary> text. The id is derived from the question so it stays
            stable across reorderings but changes if the question is
            rewritten, which is the correct behaviour for a citation target.
            `open` on the first entry means the highest-intent answer is in
            the served HTML for fetchers that do not expand <details>. */}
        <div className="space-y-3">
          {faq.map((f, i) => (
            <details
              key={f.q}
              id={faqAnchor(f.q, i)}
              open={i === 0}
              className="group card-base scroll-mt-24 p-5 transition-[box-shadow,border-color] duration-[var(--dur-base)] ease-[var(--ease-out)] open:border-primary/25 open:shadow-[var(--shadow-1)]"
            >
              <summary className="cursor-pointer list-none rounded-lg marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--ring)]">
                <h2 className="flex min-h-[44px] items-center justify-between gap-4 text-base font-semibold text-foreground">
                  {f.q}
                  <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)] group-open:rotate-180" />
                </h2>
              </summary>
              <p className="mt-2 copy">{f.a}</p>
            </details>
          ))}
        </div>
        {/* Closing contact moment — §4e feature-panel treatment (corner wash + confident CTA). */}
        <div className="card-base relative isolate mt-12 overflow-hidden p-8 text-center shadow-[var(--shadow-1)] md:p-12">
          <div
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(480px 280px at 0% 0%, var(--primary-soft), transparent 70%)",
            }}
          />
          <p className="text-sm text-muted-foreground">
            {t("faq.more.question")}
          </p>
          <Link to="/contact" className="btn btn-primary mt-5 min-h-[44px]">
            {t("faq.more.contact")}
          </Link>
        </div>
      </PageShell>
      <SiteFooter />
    </div>
  );
}
