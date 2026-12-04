import { ArrowUpRight } from "lucide-react";
import { useT } from "@/hooks/useTenant";

type OfHandlers = {
  onClick: (e: React.MouseEvent) => void;
  onPointerDown: () => void;
};

/**
 * Floating mobile CTA — only after scrolling past the hero, hidden when the
 * in-card CTA is visible.
 */
export function MobileStickyCta({
  ofUrl,
  ctaLabel,
  ofHandlers,
  primaryCtaVisible,
}: {
  ofUrl: string | null;
  /** Price-bearing label, same string the in-card CTA shows. */
  ctaLabel: string;
  ofHandlers: OfHandlers;
  primaryCtaVisible: boolean;
}) {
  const t = useT();
  return (
    <div
      /* Sticky Reveal. The hidden state MUST include `invisible`:
         opacity-0 alone keeps the bar hit-testable, so an invisible
         pointer-events-auto button floated over the page bottom and
         swallowed taps (and could fire the outbound link). visibility
         transitions discretely at the end of the fade, so the exit
         animation still plays. */
      className={`pointer-events-none fixed inset-x-0 bottom-0 z-30 safe-bottom transition-[transform,opacity,visibility] duration-[var(--dur-base)] ease-[var(--ease-out)] lg:hidden ${
        !primaryCtaVisible
          ? "visible translate-y-0 opacity-100"
          : "invisible translate-y-3 opacity-0"
      }`}
      aria-hidden={primaryCtaVisible}
    >
      {/* Soft fade behind the bar — elegant, not a hard panel */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[160%] bg-gradient-to-t from-background via-background/85 to-transparent"
      />
      <div className="mx-auto max-w-md px-3">
        {ofUrl ? (
          <a
            href={ofUrl}
            target="_blank"
            rel="noopener noreferrer nofollow ugc"
            {...ofHandlers}
            tabIndex={primaryCtaVisible ? -1 : 0}
            className="btn btn-primary btn-lg btn-block pointer-events-auto rounded-full shadow-[var(--shadow-cta)]"
          >
            <span className="min-w-0 whitespace-normal text-center leading-snug">
              {ctaLabel}
            </span>
            <ArrowUpRight className="arrow-nudge h-4 w-4 shrink-0" />
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            tabIndex={-1}
            className="btn btn-primary btn-lg btn-block pointer-events-auto cursor-not-allowed rounded-full whitespace-normal text-center leading-snug opacity-60 shadow-[var(--shadow-3)]"
          >
            {t("profile.linkSoon")}
          </button>
        )}
      </div>
    </div>
  );
}
