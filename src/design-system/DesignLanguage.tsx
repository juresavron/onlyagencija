import { useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Layers,
  ShieldCheck,
  Type,
} from "lucide-react";
import { AgencyFrame } from "@/agency/AgencyFrame";
import { Section, SectionHeader } from "@/components/Section";
import { PageHeader } from "@/components/PageHeader";

const typography = [
  { name: ".display", className: "display", text: "Built around creators." },
  { name: ".h1", className: "h1", text: "A clear next step." },
  { name: ".h2", className: "h2", text: "Support that makes sense." },
  { name: ".h3", className: "h3", text: "Thoughtful in every detail." },
  {
    name: ".lead",
    className: "lead",
    text: "A little room to breathe, with a clear hierarchy from the first line.",
  },
  {
    name: ".copy",
    className: "copy",
    text: "Everyday body copy uses the same readable scale, spacing, and color as Onlyworld.",
  },
];

const colors = [
  { name: "Background", token: "--background", className: "bg-background" },
  { name: "Foreground", token: "--foreground", className: "bg-foreground" },
  { name: "Primary", token: "--primary", className: "bg-primary" },
  { name: "Muted", token: "--muted", className: "bg-muted" },
];

const principles = [
  {
    icon: Type,
    title: "One type scale",
    text: "Space Grotesk for headings. Inter for body copy. The existing display, heading, and copy classes keep the hierarchy consistent.",
  },
  {
    icon: Layers,
    title: "The same structure",
    text: "Section, SectionHeader, and PageHeader provide the layout. Cards, pills, and fine borders use the actual shared styles.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible by default",
    text: "Visible keyboard focus, readable labels, comfortable touch targets, and reduced-motion support are part of the existing system.",
  },
];

export default function DesignLanguage() {
  const [feedback, setFeedback] = useState(
    "Choose a button to try its feedback state.",
  );
  const [formFeedback, setFormFeedback] = useState("");

  function tryForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormFeedback(
      "Valid email format. This demonstration does not send or store your email.",
    );
  }

  return (
    <AgencyFrame>
      <div className="section mx-auto max-w-7xl px-4">
        <PageHeader
          eyebrow="Onlyagencija / Onlyworld system"
          title="Design foundations"
          lead="Onlyworld’s shared components and original blue, with subtle pink agency details."
        />
        <p className="copy mt-6 max-w-2xl">
          This page is a working reference for the agency’s visual language.
          Typography, buttons, forms, cards, and motion come from Onlyworld’s
          shared components. Blue remains the primary color; small pink details
          bring warmth to the agency’s visual language.
        </p>
        <nav
          aria-label="Design foundation sections"
          className="mt-6 flex flex-wrap gap-2"
        >
          <a href="#typography" className="btn btn-secondary min-h-11">
            Typography <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="#colors" className="btn btn-secondary min-h-11">
            Colors
          </a>
          <a href="#components" className="btn btn-secondary min-h-11">
            Components
          </a>
          <a href="#motion" className="btn btn-secondary min-h-11">
            Motion
          </a>
        </nav>
      </div>

      <Section>
        <SectionHeader
          eyebrow="Shared foundations"
          title="Reuse the system that works."
          subtitle="The same layout and interaction rules, applied consistently across the agency."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="card-base relative isolate overflow-hidden p-6"
            >
              <div
                className="absolute inset-0 -z-10"
                style={{
                  background:
                    "radial-gradient(320px 200px at 0% 0%, var(--primary-soft), transparent 70%)",
                }}
                aria-hidden="true"
              />
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
              </div>
              <h3 className="h3">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <div id="typography" className="scroll-mt-24">
        <Section>
          <SectionHeader
            eyebrow="01 / Typography"
            title="A familiar, consistent hierarchy."
            subtitle="Live specimens of the source classes. No additional font family or alternate type scale."
          />
          <div className="card-base divide-y divide-border overflow-hidden">
            {typography.map(({ name, className, text }) => (
              <div
                key={name}
                className="grid gap-3 p-6 md:grid-cols-[8rem_1fr] md:gap-6"
              >
                <p className="microlabel pt-1">
                  <code>{name}</code>
                </p>
                <p className={className}>{text}</p>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <div id="colors" className="scroll-mt-24">
        <Section>
          <SectionHeader
            eyebrow="02 / Color"
            title="Original blue. Subtle pink details."
            subtitle="These swatches use the agency’s semantic colors, including its light and dark modes."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {colors.map(({ name, token, className }) => (
              <div key={token} className="card-base overflow-hidden">
                <div
                  className={`h-24 border-b border-border ${className}`}
                  aria-hidden="true"
                />
                <div className="p-5">
                  <h3 className="h3">{name}</h3>
                  <p className="caption mt-1">
                    <code>{token}</code>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Section>
      </div>

      <div id="components" className="scroll-mt-24">
        <Section>
          <SectionHeader
            eyebrow="03 / Components"
            title="Real controls. Shared styles."
            subtitle="The button and field classes used throughout Onlyworld, with local demonstration feedback."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="card-base p-6">
              <h3 className="h3">Buttons</h3>
              <p className="copy mt-2">
                One primary action, a secondary option, and a quiet supporting
                action.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  className="btn btn-primary min-h-11"
                  onClick={() =>
                    setFeedback(
                      "Primary button selected. No external action was taken.",
                    )
                  }
                >
                  Primary action{" "}
                  <ArrowRight
                    className="arrow-nudge h-4 w-4"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary min-h-11"
                  onClick={() =>
                    setFeedback(
                      "Secondary button selected. No external action was taken.",
                    )
                  }
                >
                  Secondary action
                </button>
                <button
                  type="button"
                  className="btn btn-ghost min-h-11"
                  onClick={() =>
                    setFeedback(
                      "Ghost button selected. No external action was taken.",
                    )
                  }
                >
                  Supporting action
                </button>
              </div>
              <p
                className="caption mt-5 min-h-10"
                role="status"
                aria-live="polite"
              >
                {feedback}
              </p>
              <p className="caption border-t border-border pt-4">
                <code>.btn .btn-primary / .btn-secondary / .btn-ghost</code>
              </p>
            </div>
            <form className="card-base p-6" onSubmit={tryForm}>
              <h3 className="h3">Form field</h3>
              <p className="copy mt-2">
                A persistent label, a native email input, and a clear feedback
                message.
              </p>
              <div className="field mt-6">
                <label className="field-label" htmlFor="foundation-email">
                  Email address
                </label>
                <input
                  id="foundation-email"
                  name="email"
                  type="email"
                  className="input"
                  placeholder="you@example.com"
                  autoComplete="off"
                  aria-describedby="foundation-email-hint"
                  required
                  onChange={() => setFormFeedback("")}
                />
                <p id="foundation-email-hint" className="caption mt-2">
                  Component demonstration only. Nothing is sent or stored.
                </p>
              </div>
              <button type="submit" className="btn btn-primary mt-5 min-h-11">
                Try form feedback{" "}
                <Check className="h-4 w-4" aria-hidden="true" />
              </button>
              <p
                className="caption mt-4 min-h-10"
                role="status"
                aria-live="polite"
              >
                {formFeedback}
              </p>
            </form>
          </div>
        </Section>
      </div>

      <div id="motion" className="scroll-mt-24">
        <Section>
          <SectionHeader
            eyebrow="04 / Motion"
            title="Small movements, clear feedback."
            subtitle="The existing duration tokens keep the app responsive and restrained."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                duration: "120 ms",
                token: "--dur-fast",
                title: "Immediate feedback",
                text: "Button color, opacity, focus, and press feedback.",
              },
              {
                duration: "200 ms",
                token: "--dur-base",
                title: "Everyday interaction",
                text: "Card lift, arrow nudge, chips, and menu transitions.",
              },
              {
                duration: "320 ms",
                token: "--dur-slow",
                title: "Content entrance",
                text: "The shared entrance and dialog motion, used sparingly.",
              },
            ].map(({ duration, token, title, text }) => (
              <div key={token} className="card-base card-hover p-6">
                <p className="h2 text-primary">{duration}</p>
                <h3 className="h3 mt-4">{title}</h3>
                <p className="copy mt-2">{text}</p>
                <p className="caption mt-5">
                  <code>{token}</code>
                </p>
              </div>
            ))}
          </div>
          <p className="copy mx-auto mt-8 max-w-2xl text-center">
            The global reduced-motion rules remove movement when requested by
            the visitor. Hover effects apply only to pointers that can hover;
            keyboard focus stays visible, and the controls on this page have a
            44 px minimum target.
          </p>
        </Section>
      </div>
    </AgencyFrame>
  );
}
