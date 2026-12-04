import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";
import { ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { EnglishUIContext } from "@/hooks/useTenant";
import { resolveCurrentAgencyHost } from "./host.functions";
import "./onlyworld.css";
import "./agency-navigation.css";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "How we work" },
  { href: "/markets", label: "Markets" },
];

type AgencyVariant = "marketing" | "application";

function Wordmark() {
  return (
    <span className="wordmark">
      Only<span className="text-primary">top</span> Agency
    </span>
  );
}

function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only left-4 top-4 z-50 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute"
    >
      Skip to content
    </a>
  );
}

/** A quiet shell keeps the application action separate from marketing navigation. */
function ApplicationHeader() {
  return (
    <header className="agency-application-header border-b border-border bg-background">
      <SkipLink />
      <div className="agency-application-header-row mx-auto flex max-w-7xl items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-6">
        <a
          href="/"
          aria-label="Onlytop Agency home"
          className="agency-header-brand flex items-center"
        >
          <Wordmark />
        </a>
        <a
          href="/"
          className="agency-back-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          Back to agency
        </a>
      </div>
    </header>
  );
}

/** Retains the source header's keyboard and enlarged-text behavior. */
export function AgencyHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const headerRow = useRef<HTMLDivElement>(null);
  const location = useRouterState({ select: (state) => state.location });
  const activeHref = location.pathname.startsWith("/services")
    ? "/services"
    : location.pathname === "/approach"
      ? "/approach"
      : location.pathname.startsWith("/markets")
        ? "/markets"
        : "";

  function closeWhenFocusLeaves(event: FocusEvent<HTMLElement>) {
    if (open && !event.currentTarget.contains(event.relatedTarget))
      setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const onResize = () => {
      const toggle = menuButton.current;
      if (!toggle || getComputedStyle(toggle).display !== "none") return;
      const focused = document.activeElement;
      if (focused && header.current?.contains(focused)) {
        const href = focused.closest("a")?.getAttribute("href");
        const links = header.current.querySelectorAll<HTMLAnchorElement>(
          ".agency-header-desktop-nav a",
        );
        const replacement =
          [...links].find((link) => link.getAttribute("href") === href) ??
          links[0];
        replacement?.focus();
      }
      setOpen(false);
    };
    const onOutsidePointer = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false);
    };
    const observer = new ResizeObserver(onResize);
    if (headerRow.current) observer.observe(headerRow.current);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointerdown", onOutsidePointer);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onOutsidePointer);
    };
  }, [open]);

  return (
    <header
      ref={header}
      onBlurCapture={closeWhenFocusLeaves}
      className={`agency-header sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] ${scrolled ? "border-border shadow-[var(--shadow-1)]" : "border-transparent"}`}
    >
      <SkipLink />
      <div
        ref={headerRow}
        className={`agency-header-row mx-auto flex max-w-7xl items-center justify-between px-4 transition-[padding] duration-[var(--dur-base)] ease-[var(--ease-out)] ${scrolled ? "py-2" : "py-3"}`}
      >
        <a
          href="/"
          aria-label="Onlytop Agency home"
          onClick={() => setOpen(false)}
          className="agency-header-brand flex items-center transition-opacity duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:opacity-80"
        >
          <Wordmark />
        </a>
        <nav
          className="agency-header-desktop-nav items-center gap-7 text-sm font-medium text-muted-foreground"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "page" : undefined}
              data-active={activeHref === item.href || undefined}
              className="relative inline-flex min-h-11 items-center transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-foreground data-[active=true]:text-foreground data-[active=true]:after:scale-x-100 after:absolute after:bottom-0 after:left-0 after:right-0 after:mx-auto after:h-0.5 after:w-6 after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-[var(--dur-base)] after:ease-[var(--ease-out)] after:content-[''] hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="agency-header-actions flex items-center gap-2">
          <a
            href="/apply"
            aria-label="Apply for support"
            className="agency-header-apply btn btn-primary btn-sm"
          >
            <span className="agency-header-apply-short">Apply</span>
            <span className="agency-header-apply-long">Apply for support</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            className="agency-header-menu-toggle btn btn-secondary btn-icon"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {open ? (
        <div
          id="site-mobile-menu"
          className="agency-header-mobile-panel menu-drop overflow-y-auto border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-[var(--shadow-3)]"
        >
          <nav
            className="mx-auto max-w-7xl px-4 py-3"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={activeHref === item.href ? "page" : undefined}
                  data-active={activeHref === item.href || undefined}
                  className="flex min-h-11 items-center border-b border-b-[var(--hairline)] px-3 text-sm font-medium text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] last:border-b-0 hover:bg-secondary hover:text-foreground data-[active=true]:font-semibold data-[active=true]:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <a
              href="/apply"
              className="btn btn-primary btn-block mt-3"
              onClick={() => setOpen(false)}
            >
              Apply for support{" "}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      ) : (
        <div id="site-mobile-menu" hidden />
      )}
    </header>
  );
}

function LegalLinks() {
  return (
    <div className="agency-footer-legal flex flex-wrap gap-x-5 text-xs text-muted-foreground">
      {[
        { label: "Application privacy", href: "/privacy?view=tab" },
        { label: "Website terms", href: "/terms" },
      ].map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.label} (opens in a new tab)`}
          className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
        >
          {item.label} <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export function AgencyFooter({
  variant = "marketing",
}: {
  variant?: AgencyVariant;
}) {
  const application = variant === "application";
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  return (
    <footer
      className={`agency-footer border-t border-border bg-muted/20 ${application ? "agency-application-footer" : ""}`}
    >
      <div
        className={`mx-auto max-w-7xl px-4 ${application ? "py-4 sm:px-6" : "py-8 sm:py-10"}`}
      >
        {!application && (
          <div className="agency-footer-top flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
            <div>
              <a
                href="/"
                aria-label="Onlytop Agency home"
                className="inline-flex min-h-11 items-center"
              >
                <Wordmark />
              </a>
              <p className="copy mt-2 max-w-sm">
                Creator management. Clear responsibilities. Your creative
                control.
              </p>
            </div>
            <nav
              aria-label="Footer navigation"
              className="agency-footer-links flex flex-wrap gap-x-7 gap-y-1 text-sm text-muted-foreground"
            >
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="/apply"
                className="inline-flex min-h-11 items-center font-semibold text-foreground"
              >
                Apply for support
              </a>
            </nav>
          </div>
        )}
        <div
          className={`agency-footer-bottom flex flex-wrap items-center justify-between gap-x-8 gap-y-1 ${application ? "" : "mt-6 border-t border-border pt-3"}`}
        >
          <p className="stat text-xs text-muted-foreground">
            © {new Date().getFullYear()} Onlytop Agency.
          </p>
          {!application && !countryHost && (
            <a
              href="/directory"
              className="agency-footer-directory inline-flex min-h-11 items-center text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Creator directory · Coming soon
            </a>
          )}
          <LegalLinks />
        </div>
      </div>
    </footer>
  );
}

export function AgencyFrame({
  children,
  variant,
}: {
  children: ReactNode;
  variant?: AgencyVariant;
}) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const resolvedVariant =
    variant ?? (pathname === "/apply" ? "application" : "marketing");
  return (
    <EnglishUIContext.Provider value={true}>
      <div
        className={`onlyworld-agency min-h-screen bg-background text-foreground ${resolvedVariant === "application" ? "agency-application-shell" : ""}`}
        id="top"
      >
        {resolvedVariant === "application" ? (
          <ApplicationHeader />
        ) : (
          <AgencyHeader />
        )}
        <main id="main">{children}</main>
        <AgencyFooter variant={resolvedVariant} />
      </div>
    </EnglishUIContext.Provider>
  );
}
