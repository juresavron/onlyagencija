import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, Type } from "lucide-react";
import { AgencyFrame } from "@/agency/AgencyFrame";
import { PageHeader } from "@/components/PageHeader";
import { Section, SectionHeader } from "@/components/Section";

export const Route = createFileRoute("/design-language")({
  component: DesignLanguage,
  head: () => ({
    meta: [
      { title: "Design foundations — Onlytop Agency" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});

const colors = [
  {
    name: "Brand blue",
    token: "--primary",
    use: "Actions, highlights and selected states",
  },
  {
    name: "Page surface",
    token: "--background",
    use: "White or theme-appropriate page canvas",
  },
  {
    name: "Ink",
    token: "--foreground",
    use: "Headings, small copy and supporting links",
  },
  {
    name: "Supporting copy",
    token: "--muted-foreground",
    use: "Readable secondary information",
  },
  { name: "Soft blue", token: "--primary-soft", use: "Quiet grouped surfaces" },
  { name: "Boundary", token: "--border", use: "Cards and fine dividing rules" },
];

/** Internal reference only; the production server keeps this route unavailable. */
function DesignLanguage() {
  const [feedback, setFeedback] = useState(
    "Choose an action to preview its feedback.",
  );
  return (
    <AgencyFrame>
      <div className="section-sm mx-auto max-w-7xl px-4 sm:px-6">
        <PageHeader
          eyebrow="Onlytop Agency / Internal reference"
          title="Design foundations"
          lead="One blue source system, with a photographic production homepage and readable native service and editorial pages."
        />
        <p className="copy mx-auto max-w-3xl text-center">
          Use the current agency tokens and Onlyworld components. Production
          homepages share the approved phone/photo collage; the isolated demo
          keeps its own clearly labelled illustrative proof and enquiry.
        </p>
        <nav
          className="mt-6 flex flex-wrap justify-center gap-2"
          aria-label="Design foundation sections"
        >
          <a href="#typography" className="btn btn-secondary">
            Typography <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
          <a href="#colors" className="btn btn-secondary">
            Colors
          </a>
          <a href="#controls" className="btn btn-secondary">
            Controls
          </a>
          <a href="#structure" className="btn btn-secondary">
            Structure & motion
          </a>
        </nav>
      </div>
      <Section>
        <div id="typography">
          <SectionHeader
            eyebrow="01 / Typography"
            title="A hierarchy for each kind of reading."
            subtitle="Hero expression, native scripts and long-form reading have distinct roles within the same self-hosted font system."
          />
          <div className="card-base mx-auto max-w-5xl divide-y divide-border">
            <div className="grid gap-3 p-5 sm:p-6 md:grid-cols-[12rem_minmax(0,1fr)]">
              <div>
                <h3 className="text-sm font-semibold">Global hero</h3>
                <p className="caption mt-1">
                  Anton · global English homepage only
                </p>
              </div>
              <p
                className="text-4xl leading-tight"
                style={{
                  fontFamily: '"Anton", "Inter", sans-serif',
                  fontWeight: 400,
                }}
              >
                YOUR CONTENT. YOUR DIRECTION.
              </p>
            </div>
            <div className="grid gap-3 p-5 sm:p-6 md:grid-cols-[12rem_minmax(0,1fr)]">
              <div>
                <h3 className="text-sm font-semibold">
                  Native and page headings
                </h3>
                <p className="caption mt-1">
                  Space Grotesk with script-complete Inter fallback
                </p>
              </div>
              <div>
                <p className="h2">A clear direction.</p>
                <p
                  className="mt-3 text-xl font-semibold"
                  lang="uk"
                  style={{ fontFamily: '"Inter", sans-serif' }}
                >
                  Твій контент. Твої рішення.
                </p>
                <p
                  className="mt-2 text-xl font-semibold"
                  lang="el"
                  style={{ fontFamily: '"Inter", sans-serif' }}
                >
                  Το περιεχόμενό σου. Οι αποφάσεις σου.
                </p>
              </div>
            </div>
            <div className="grid gap-3 p-5 sm:p-6 md:grid-cols-[12rem_minmax(0,1fr)]">
              <div>
                <h3 className="text-sm font-semibold">
                  Body and supporting text
                </h3>
                <p className="caption mt-1">
                  Inter · clear measures and restrained labels
                </p>
              </div>
              <div>
                <p className="copy">
                  Use readable body copy for services and guides. Keep labels
                  short, supporting notes smaller, and long-form paragraphs in a
                  focused reading column.
                </p>
                <p className="caption mt-3">
                  Caption: context and source information remain visible and
                  truthful.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div id="colors">
          <SectionHeader
            eyebrow="02 / Color"
            title="Exact blue. Clear neutral copy."
            subtitle="The brand blue is #00AFF0. There are no pink decorations or alternative teal text accents."
          />
          <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {colors.map((color) => (
              <div key={color.token} className="card-base overflow-hidden">
                <div
                  className="h-20 border-b border-border"
                  style={{ background: `var(${color.token})` }}
                  aria-hidden
                />
                <div className="p-5">
                  <h3 className="h3">{color.name}</h3>
                  <p className="caption mt-1">
                    <code>{color.token}</code>
                  </p>
                  <p className="copy mt-3">{color.use}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="copy mx-auto mt-6 max-w-3xl text-center">
            Primary actions keep white text and icons on blue. On the blue
            closing panel, white inverse actions use readable ink labels. Small
            explanatory text stays neutral rather than using blue as body ink.
          </p>
        </div>
      </Section>
      <Section>
        <div id="controls">
          <SectionHeader
            eyebrow="03 / Controls"
            title="Use the source controls and their real states."
            subtitle="Links navigate; buttons act. Keep visible labels, native form semantics and keyboard focus."
          />
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            <div className="card-base p-5 sm:p-6">
              <h3 className="h3">Actions</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() =>
                    setFeedback(
                      "Primary action selected. This component preview submits nothing.",
                    )
                  }
                >
                  Primary action{" "}
                  <ArrowRight className="arrow-nudge h-4 w-4" aria-hidden />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() =>
                    setFeedback(
                      "Secondary action selected. This component preview submits nothing.",
                    )
                  }
                >
                  Secondary action
                </button>
                <button type="button" className="btn btn-primary" disabled>
                  Disabled
                </button>
              </div>
              <p className="caption mt-5" role="status">
                {feedback}
              </p>
            </div>
            <div className="card-base p-5 sm:p-6">
              <h3 className="h3">Labelled field</h3>
              <label className="field-label mt-5" htmlFor="foundation-email">
                Example email
              </label>
              <input
                className="input"
                id="foundation-email"
                type="email"
                placeholder="you@example.com"
                aria-describedby="foundation-email-help"
              />
              <p className="field-help" id="foundation-email-help">
                Component example only. Nothing is submitted or saved.
              </p>
              <label className="mt-5 flex min-h-11 items-center gap-3 text-sm">
                <input type="checkbox" defaultChecked />
                <span>Blue selection with a white tick</span>
              </label>
            </div>
          </div>
        </div>
      </Section>
      <Section>
        <div id="structure" className="mx-auto max-w-5xl">
          <SectionHeader
            eyebrow="04 / Structure and motion"
            title="Reuse the foundations; keep the composition purposeful."
          />
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="h3 flex items-center gap-2">
                <Type className="h-5 w-5" aria-hidden /> Shared structure
              </h3>
              <p className="copy mt-3">
                Section, SectionHeader and PageHeader retain the common page
                rhythm. Production marketing sections may use the approved
                visual composition; guides keep a narrower prose measure.
                Resource cards use the source card surface and pill actions.
              </p>
            </div>
            <div>
              <h3 className="h3 flex items-center gap-2">
                <Check className="h-5 w-5" aria-hidden /> Interaction checks
              </h3>
              <p className="copy mt-3">
                Keep targets at least 44px, clear focus indicators, readable
                errors and reduced-motion behavior. Source timing is 120ms for
                feedback, 200ms for small transitions and 320ms for short
                entrances.
              </p>
            </div>
          </div>
          <p className="caption mt-8 border-t border-border pt-5">
            This is an internal working reference, not a public application form
            or an accessibility certification. Keep real imagery credited,
            public intake closed, and fictional proof confined to the labelled
            demo.
          </p>
        </div>
      </Section>
    </AgencyFrame>
  );
}
