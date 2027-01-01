import { marketHome } from "./market-links";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { EnglishUIContext } from "@/hooks/useTenant";
import { resolveCurrentAgencyHost } from "./host.functions";
import { useAgencyLocale } from "./use-agency-locale";
import type { AgencyLocaleContent } from "./locales/types";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import { visualHomepageCopy } from "./visual/copy";
import { getRecruitmentCopy } from "./visual/recruitment-copy";
import { globalEditorialHref } from "./editorial/global-paths";
import { blogHref, resolveBlogPath } from "./blog/paths";
import {
  agencyEditorialHref,
  editorialPaths,
  resolveEditorialPath,
} from "./editorial/paths";
import "./onlyworld.css";
import "./agency-navigation.css";
import "./localized-market.css";

const navigation = [
  { href: "/services", label: "Services" },
  { href: "/approach", label: "How we work" },
  { href: "/markets", label: "Markets" },
  { href: globalEditorialHref("blog")!, label: "Guides" },
  { href: "/insights", label: "Blog" },
];
const blogLabels: Record<string, string> = {
  argentina: "Blog",
  spain: "Blog",
  ukraine: "Блог",
  romania: "Blog",
  portugal: "Blog",
  poland: "Blog",
  greece: "Άρθρα",
  "united-kingdom": "Blog",
};

type AgencyVariant = "marketing" | "application";

function applicationLabels(locale?: AgencyLocaleContent) {
  const recruitment = getRecruitmentCopy(locale?.marketId ?? "united-kingdom");
  const copy =
    locale && Object.hasOwn(visualHomepageCopy, locale.marketId)
      ? visualHomepageCopy[locale.marketId as keyof typeof visualHomepageCopy]
      : visualHomepageCopy["united-kingdom"];
  return PUBLIC_APPLICATIONS_OPEN
    ? {
        label: recruitment.actionLabel,
        short: recruitment.shortLabel,
      }
    : {
        label: copy.applicationStatusLabel,
        short: copy.applicationStatusShortLabel,
      };
}

function shellLinks(locale?: AgencyLocaleContent) {
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";
  const homeHref = locale
    ? countryHost
      ? "/"
      : marketHome(locale.marketId)
    : "/";
  return {
    homeHref,
    applyHref: locale ? `/apply?market=${locale.marketId}` : "/apply",
    navigation: locale
      ? [
          {
            href: agencyEditorialHref(
              locale.marketId,
              "services",
              undefined,
              countryHost,
            )!,
            label: editorialPaths[locale.marketId].servicesLabel,
          },
          { href: `${homeHref}#approach`, label: locale.nav.approach },
          { href: `${homeHref}#faq`, label: locale.nav.faq },
          {
            href: agencyEditorialHref(
              locale.marketId,
              "blog",
              undefined,
              countryHost,
            )!,
            label: editorialPaths[locale.marketId].blogLabel,
          },
          ...(["ukraine", "united-kingdom"].includes(locale.marketId)
            ? []
            : [
                {
                  href: blogHref(locale.marketId, undefined, countryHost)!,
                  label: blogLabels[locale.marketId],
                },
              ]),
        ]
      : navigation,
  };
}

function Wordmark() {
  return (
    <span className="wordmark">
      Only<span className="text-primary">top</span> Agency
    </span>
  );
}

function SkipLink({ locale }: { locale?: AgencyLocaleContent }) {
  return (
    <a
      href="#main"
      className="sr-only left-4 top-4 z-50 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute"
    >
      {locale?.nav.skip ?? "Skip to content"}
    </a>
  );
}

/** A quiet shell keeps the application action separate from marketing navigation. */
function ApplicationHeader({ locale }: { locale?: AgencyLocaleContent }) {
  const { homeHref } = shellLinks(locale);
  return (
    <header className="agency-application-header border-b border-border bg-background">
      <SkipLink locale={locale} />
      <div className="agency-application-header-row mx-auto flex max-w-7xl items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-6">
        <a
          href={homeHref}
          aria-label={locale?.nav.homeLabel ?? "Onlytop Agency home"}
          className="agency-header-brand flex items-center"
        >
          <Wordmark />
        </a>
        <a
          href={homeHref}
          className="agency-back-link inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          {locale?.nav.back ?? "Back to agency"}
        </a>
      </div>
    </header>
  );
}

/** Retains the source header's keyboard and enlarged-text behavior. */
export function AgencyHeader({
  locale,
}: { locale?: AgencyLocaleContent } = {}) {
  const {
    homeHref,
    applyHref,
    navigation: pageNavigation,
  } = shellLinks(locale);
  const intake = applicationLabels(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [relaxedHeader, setRelaxedHeader] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const headerRow = useRef<HTMLDivElement>(null);
  const location = useRouterState({ select: (state) => state.location });
  const editorialRoute = locale
    ? resolveEditorialPath(locale.marketId, location.pathname)
    : undefined;
  const blogRoute = resolveBlogPath(
    locale?.marketId ?? "global",
    location.pathname,
  );
  const activeHref = blogRoute
    ? pageNavigation.find((item) => item.href.includes("/insights"))?.href
    : locale
      ? editorialRoute
        ? pageNavigation[
            editorialRoute.kind === "blog" || editorialRoute.kind === "article"
              ? 3
              : 0
          ].href
        : location.hash
          ? `${homeHref}#${location.hash.replace(/^#/, "")}`
          : ""
      : location.pathname.startsWith("/services")
        ? "/services"
        : location.pathname === "/approach"
          ? "/approach"
          : location.pathname.startsWith("/markets")
            ? "/markets"
            : location.pathname === "/guides" ||
                location.pathname.startsWith("/guides/")
              ? globalEditorialHref("blog")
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
    if (!headerRow.current) return;
    const update = () =>
      setRelaxedHeader(
        (headerRow.current?.getBoundingClientRect().height ?? 0) >
          window.innerHeight * 0.25,
      );
    const observer = new ResizeObserver(update);
    observer.observe(headerRow.current);
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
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
      data-relaxed={relaxedHeader || undefined}
      onBlurCapture={closeWhenFocusLeaves}
      className={`agency-header sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] ${scrolled ? "border-border shadow-[var(--shadow-1)]" : "border-transparent"}`}
    >
      <SkipLink locale={locale} />
      <div
        ref={headerRow}
        className={`agency-header-row mx-auto flex max-w-7xl items-center justify-between px-4 transition-[padding] duration-[var(--dur-base)] ease-[var(--ease-out)] ${scrolled ? "py-2" : "py-3"}`}
      >
        <a
          href={homeHref}
          aria-label={locale?.nav.homeLabel ?? "Onlytop Agency home"}
          onClick={() => setOpen(false)}
          className="agency-header-brand flex items-center transition-opacity duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:opacity-80"
        >
          <Wordmark />
        </a>
        <nav
          className="agency-header-desktop-nav items-center gap-7 text-sm font-medium text-muted-foreground"
          aria-label={locale?.nav.mainNav ?? "Main navigation"}
        >
          {pageNavigation.map((item) => (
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
            href={applyHref}
            aria-label={intake.label}
            className="agency-header-apply btn btn-primary btn-sm"
          >
            <span className="agency-header-apply-short">{intake.short}</span>
            <span className="agency-header-apply-long">{intake.label}</span>
          </a>
          <button
            ref={menuButton}
            type="button"
            className="agency-header-menu-toggle btn btn-secondary btn-icon"
            aria-label={
              open
                ? (locale?.nav.closeMenu ?? "Close menu")
                : (locale?.nav.openMenu ?? "Open menu")
            }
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
            aria-label={locale?.nav.mobileNav ?? "Mobile navigation"}
          >
            <div className="flex flex-col">
              {pageNavigation.map((item) => (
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
              href={applyHref}
              className="btn btn-primary btn-block mt-3"
              onClick={() => setOpen(false)}
            >
              {intake.label}{" "}
            </a>
          </nav>
        </div>
      ) : (
        <div id="site-mobile-menu" hidden />
      )}
    </header>
  );
}

function LegalLinks({ locale }: { locale?: AgencyLocaleContent }) {
  return (
    <div className="agency-footer-legal flex flex-wrap gap-x-5 text-xs text-muted-foreground">
      {[
        {
          label: locale?.nav.privacy ?? "Application privacy",
          href: locale
            ? `/privacy?market=${locale.marketId}&view=tab`
            : "/privacy?view=tab",
        },
        {
          label: locale?.nav.terms ?? "Website terms",
          href: locale ? `/terms?market=${locale.marketId}` : "/terms",
        },
      ].map((item) => (
        <a
          key={item.href}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${item.label} (${locale?.nav.newTab ?? "opens in a new tab"})`}
          className="inline-flex min-h-11 items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}

export function AgencyFooter({
  variant = "marketing",
  locale,
}: {
  variant?: AgencyVariant;
  locale?: AgencyLocaleContent;
}) {
  const {
    homeHref,
    applyHref,
    navigation: pageNavigation,
  } = shellLinks(locale);
  const application = variant === "application";
  const intake = applicationLabels(locale);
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
                href={homeHref}
                aria-label={locale?.nav.homeLabel ?? "Onlytop Agency home"}
                className="inline-flex min-h-11 items-center"
              >
                <Wordmark />
              </a>
              <p className="copy mt-2 max-w-sm">
                {locale?.nav.tagline ??
                  "Support with content planning and the work behind your accounts."}
              </p>
            </div>
            <nav
              aria-label={locale?.nav.footerNav ?? "Footer navigation"}
              className="agency-footer-links flex flex-wrap gap-x-7 gap-y-1 text-sm text-muted-foreground"
            >
              {pageNavigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={applyHref}
                className="inline-flex min-h-11 items-center font-semibold text-foreground"
              >
                {intake.label}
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
          <LegalLinks locale={locale} />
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
  const locale = useAgencyLocale();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const resolvedVariant =
    variant ?? (pathname === "/apply" ? "application" : "marketing");
  return (
    <EnglishUIContext.Provider value={true}>
      <div
        className={`onlyworld-agency min-h-screen bg-background text-foreground ${locale ? "agency-localized" : ""} ${resolvedVariant === "application" ? "agency-application-shell" : ""}`}
        id="top"
      >
        {resolvedVariant === "application" ? (
          <ApplicationHeader locale={locale} />
        ) : (
          <AgencyHeader locale={locale} />
        )}
        <main id="main">{children}</main>
        <AgencyFooter variant={resolvedVariant} locale={locale} />
      </div>
    </EnglishUIContext.Provider>
  );
}
