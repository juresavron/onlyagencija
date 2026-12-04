import { Link } from "@tanstack/react-router";
import { Plus, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useT, useTenant } from "@/hooks/useTenant";
import { hasBlog } from "@/tenants/content/blog";

export function SiteHeader() {
  const t = useT();
  const tenant = useTenant();
  const [wordmarkPrefix, wordmarkAccent] = tenant.wordmark;
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const showBlog = hasBlog(tenant.key);

  const nav = [
    { to: "/" as const, label: t("nav.home"), exact: true },
    { to: "/creators" as const, label: t("nav.creators") },
    { to: "/best" as const, label: t("nav.best") },
    { to: "/cities" as const, label: t("nav.cities") },
    { to: "/free" as const, label: t("nav.free") },
    { to: "/new" as const, label: t("nav.new") },
    ...(showBlog ? [{ to: "/blog" as const, label: "Blog" }] : []),
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-30 border-b bg-background/85 backdrop-blur-md transition-[border-color,box-shadow] duration-[var(--dur-base)] ease-[var(--ease-out)] ${scrolled ? "border-border shadow-[var(--shadow-1)]" : "border-transparent"}`}
    >
      {/* WCAG 2.4.1. Six nav links, the wordmark and the CTA sit ahead of the
          content on every page, and there was no bypass anywhere in the app —
          nor any id to target had someone typed one. Visually hidden until
          focused. */}
      <a
        href="#main"
        className="sr-only left-4 top-4 z-50 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus:not-sr-only focus:absolute"
      >
        {t("shared.skipToContent")}
      </a>
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-[padding] duration-[var(--dur-base)] ease-[var(--ease-out)] ${scrolled ? "py-2" : "py-3"}`}
      >
        <Link
          to="/"
          className="flex items-center transition-opacity duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:opacity-80"
          onClick={() => setOpen(false)}
          aria-label={t("shared.header.homeAria", { site: tenant.name })}
        >
          <span className="wordmark">
            {wordmarkPrefix}
            <span className="text-primary">{wordmarkAccent}.</span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-4 text-sm font-medium text-muted-foreground lg:flex xl:gap-7"
          aria-label={t("shared.header.mainNav")}
        >
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: !!n.exact }}
              activeProps={{ className: "text-foreground after:scale-x-100" }}
              className="relative transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-foreground hover:after:scale-x-100 after:absolute after:-bottom-1.5 after:left-0 after:right-0 after:mx-auto after:h-0.5 after:w-6 after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-[var(--dur-base)] after:ease-[var(--ease-out)] after:content-['']"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            // The most prominent link slot on all 25 domains pointed at
            // /advertise, which sets noindex (advertise.tsx), is absent from
            // STATIC_PATHS and has no routeSlugs entry on any tenant — so it
            // was also the one unlocalized URL in the header. The label has
            // always said "add profile"; the destination now matches it.
            // /add-profile is localized everywhere, indexable, and already in
            // every sitemap at priority 0.5.
            to="/add-profile"
            aria-label={t("shared.addProfile")}
            /* Icon-only on mobile: a 40px circle matching the adjacent
               btn-icon hamburger; text pill from sm up. The pointer:coarse
               rule in styles.css still bumps both to 44px on touch. */
            className="btn btn-primary btn-sm max-sm:h-10 max-sm:w-10 max-sm:min-h-10 max-sm:p-0"
          >
            <Plus className="h-4 w-4 sm:hidden" />
            <span className="hidden sm:inline">{t("shared.addProfile")}</span>
          </Link>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="btn btn-secondary btn-icon lg:hidden"
            aria-label={
              open ? t("shared.header.closeMenu") : t("shared.header.openMenu")
            }
            aria-expanded={open}
            aria-controls="site-mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="site-mobile-menu"
          className="menu-drop max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-border bg-background pb-[env(safe-area-inset-bottom)] shadow-[var(--shadow-3)] lg:hidden"
        >
          <nav
            className="mx-auto max-w-7xl px-4 py-3"
            aria-label={t("shared.header.mobileNav")}
          >
            <div className="flex flex-col">
              {nav.map((n) => (
                <Link
                  key={n.to}
                  to={n.to}
                  activeOptions={{ exact: !!n.exact }}
                  activeProps={{
                    className:
                      "bg-[var(--primary-soft)] text-foreground shadow-[inset_2px_0_0_var(--primary)]",
                  }}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center border-b border-b-[var(--hairline)] px-3 text-[15px] font-medium text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] last:border-b-0 hover:bg-secondary hover:text-foreground"
                >
                  {n.label}
                </Link>
              ))}
            </div>
            <Link
              to="/add-profile"
              onClick={() => setOpen(false)}
              className="btn btn-primary btn-block mt-3"
            >
              <Plus className="h-4 w-4" /> {t("shared.addProfile")}
            </Link>
          </nav>
          <div className="rule-fade" aria-hidden="true" />
        </div>
      ) : (
        <div id="site-mobile-menu" hidden />
      )}
    </header>
  );
}
