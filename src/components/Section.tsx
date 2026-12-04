import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

/**
 * Unified section header used across the homepage and other marketing pages.
 * Centered Edition: the eyebrow + h2 + optional subtitle stack sits on a
 * symmetric axis at every breakpoint; the optional view-all link moves below
 * the subtitle as a centered inline link (visible on all breakpoints).
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  link,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  link?: { to: string; label: string };
}) {
  return (
    <div className="mb-8 text-center md:mb-10">
      <div className="eyebrow eyebrow-rule text-primary">{eyebrow}</div>
      <h2 className="h2 mt-2 text-balance">{title}</h2>
      {subtitle && <p className="copy mx-auto mt-2 max-w-2xl">{subtitle}</p>}
      {link && (
        <Link
          to={link.to}
          className="mt-2 inline-flex min-h-8 items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground pointer-coarse:min-h-11"
        >
          {/* Arrow Nudge */}
          {link.label} <ArrowRight className="arrow-nudge h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}

/** Standardized section wrapper: fading hairline divider on top + consistent rhythm. */
export function Section({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div aria-hidden className="rule-fade" />
      <div className="section mx-auto max-w-7xl px-4">{children}</div>
    </section>
  );
}
