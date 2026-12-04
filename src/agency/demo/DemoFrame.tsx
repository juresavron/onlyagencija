import { useEffect, useRef, useState, type ReactNode } from "react";
import { demoBackHref, demoContextHref } from "./demo-context";
import { useDemoContext } from "./use-demo-context";
import { ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react";
import "../onlyworld.css";
import "./demo.css";

const links = [
  ["Services", "services"],
  ["Creator stories", "stories"],
  ["Our approach", "approach"],
  ["Questions", "questions"],
];

export function DemoWordmark() {
  return (
    <span className="wordmark">
      Only<span className="text-primary">top</span> Agency
    </span>
  );
}

export default function DemoFrame({
  children,
  application = false,
  backHref,
}: {
  children: ReactNode;
  application?: boolean;
  backHref?: string;
}) {
  const context = useDemoContext();
  const homeHref = demoBackHref(context, backHref);
  const applyHref = demoContextHref("/demo/apply", context);
  const [open, setOpen] = useState(false);
  const [relaxedHeader, setRelaxedHeader] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const headerRow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = headerRow.current;
    if (!element) return;
    const update = () =>
      setRelaxedHeader(
        element.getBoundingClientRect().height > window.innerHeight * 0.25,
      );
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    if (!open || application) return;
    const closeWhenDesktopReturns = () => {
      if (
        !toggle.current ||
        getComputedStyle(toggle.current).display !== "none"
      )
        return;
      const active = document.activeElement;
      const mobileNavigation =
        header.current?.querySelector("#demo-mobile-nav");
      if (
        active &&
        (mobileNavigation?.contains(active) || active === toggle.current)
      ) {
        const href = active.closest("a")?.getAttribute("href");
        const links = header.current?.querySelectorAll<HTMLAnchorElement>(
          ".demo-desktop-nav a",
        );
        const replacement =
          links &&
          ([...links].find((link) => link.getAttribute("href") === href) ??
            links[0]);
        replacement?.focus();
      }
      setOpen(false);
    };
    const observer = new ResizeObserver(closeWhenDesktopReturns);
    if (headerRow.current) observer.observe(headerRow.current);
    window.addEventListener("resize", closeWhenDesktopReturns);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", closeWhenDesktopReturns);
    };
  }, [open, application]);
  return (
    <div className="onlyworld-agency agency-demo" id="top">
      <a href="#main" className="demo-skip">
        Skip to content
      </a>
      <div className="demo-notice">
        <span>DESIGN DEMO</span>
        <p>Illustrative content.</p>
        <a href={`${homeHref}#demo-notes`}>
          About this demo <ArrowUpRight size={13} aria-hidden />
        </a>
      </div>
      <header
        ref={header}
        className="demo-header"
        data-relaxed={relaxedHeader || undefined}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            setOpen(false);
        }}
      >
        <div ref={headerRow} className="demo-container demo-header-row">
          <a href={homeHref} aria-label="Onlytop Agency demo home">
            <DemoWordmark />
          </a>
          {application ? (
            <a href={homeHref} className="demo-back">
              <ArrowLeft size={16} aria-hidden />
              <span className="demo-full-label">Back to the concept</span>
              <span className="demo-compact-label">Back</span>
            </a>
          ) : (
            <>
              <nav className="demo-desktop-nav" aria-label="Demo navigation">
                {links.map(([label, id]) => (
                  <a key={id} href={`${homeHref}#${id}`}>
                    {label}
                  </a>
                ))}
              </nav>
              <div className="demo-header-actions">
                <a href={applyHref} className="btn btn-primary">
                  <span className="demo-full-label">Find your fit</span>
                  <span className="demo-compact-label">Apply</span>
                  <ArrowUpRight size={16} aria-hidden />
                </a>
                <button
                  ref={toggle}
                  className="demo-menu-toggle btn btn-secondary btn-icon"
                  aria-expanded={open}
                  aria-controls="demo-mobile-nav"
                  aria-label={open ? "Close navigation" : "Open navigation"}
                  onClick={() => setOpen(!open)}
                >
                  {open ? (
                    <X size={20} aria-hidden />
                  ) : (
                    <Menu size={20} aria-hidden />
                  )}
                </button>
              </div>
            </>
          )}
        </div>
        {open && !application && (
          <nav
            id="demo-mobile-nav"
            className="demo-mobile-nav demo-container"
            aria-label="Mobile demo navigation"
          >
            {links.map(([label, id]) => (
              <a
                key={id}
                href={`${homeHref}#${id}`}
                onClick={() => setOpen(false)}
              >
                {label}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">{children}</main>
      <footer className="demo-footer">
        <div className="demo-container">
          <div className="demo-footer-bottom">
            <p>© {new Date().getFullYear()} Onlytop Agency · Website concept</p>
            <a href="/">
              View the current site <ArrowUpRight size={14} aria-hidden />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
