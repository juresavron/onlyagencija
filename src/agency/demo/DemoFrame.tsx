import { useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { demoContextHref } from "./demo-context";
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
}: {
  children: ReactNode;
  application?: boolean;
}) {
  const search = useRouterState({
    select: (state) => state.location.searchStr,
  });
  const homeHref = demoContextHref("/demo", search);
  const applyHref = demoContextHref("/demo/apply", search);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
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
        className="demo-header"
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
        <div className="demo-container demo-header-row">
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
