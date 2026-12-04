import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

/**
 * Shared chrome for the import page's panels.
 *
 * The page is three stacked concerns — what is scheduled, what to pull in by
 * hand, what is waiting for review — and before this they were three
 * differently-shaped blocks of ad-hoc markup. One header shape makes the
 * hierarchy readable at a glance instead of by reading.
 */

export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`card-base overflow-hidden shadow-[var(--shadow-1)] ${className}`}
    >
      {children}
    </section>
  );
}

export function PanelHeader({
  title,
  meta,
  hint,
  actions,
}: {
  title: string;
  meta?: ReactNode;
  hint?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border/60 px-4 py-3">
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <h2 className="text-[12px] font-semibold uppercase tracking-wider text-foreground">
            {title}
          </h2>
          {meta && (
            <span className="stat text-[11px] text-muted-foreground">
              {meta}
            </span>
          )}
        </div>
        {hint && <p className="caption mt-1 max-w-2xl">{hint}</p>}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </header>
  );
}

/**
 * Disclosure toggle. A button rather than <details> so the open state is React
 * state — the queue needs to close every other row when one opens, which
 * <details> cannot express.
 */
export function Chevron({ open }: { open: boolean }) {
  return (
    <ChevronDown
      className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-[var(--dur-fast)] ${open ? "rotate-180" : ""}`}
      aria-hidden
    />
  );
}
