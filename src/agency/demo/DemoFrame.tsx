import { useRef, useState, type ReactNode } from "react";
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
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="onlyworld-agency agency-demo" id="top">
      <a href="#main" className="demo-skip">
        Skip to content
      </a>
      <div className="demo-notice">
        <span>DESIGN DEMO</span>
        <p>Reviews, case study and team presentation are illustrative.</p>
        <a href="/demo#demo-notes">
          About the sample content <ArrowUpRight size={13} aria-hidden />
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
          <a href="/demo" aria-label="Onlytop Agency demo home">
            <DemoWordmark />
          </a>
          {application ? (
            <a href="/demo" className="demo-back">
              <ArrowLeft size={16} aria-hidden /> Back to the concept
            </a>
          ) : (
            <>
              <nav className="demo-desktop-nav" aria-label="Demo navigation">
                {links.map(([label, id]) => (
                  <a key={id} href={`/demo#${id}`}>
                    {label}
                  </a>
                ))}
              </nav>
              <div className="demo-header-actions">
                <a href="/demo/apply" className="btn btn-primary">
                  Find your fit <ArrowUpRight size={16} aria-hidden />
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
              <a key={id} href={`/demo#${id}`} onClick={() => setOpen(false)}>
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
          {!application && (
            <div className="demo-footer-top">
              <div>
                <a href="/demo" aria-label="Onlytop Agency demo home">
                  <DemoWordmark />
                </a>
                <p className="copy">
                  Creative work.
                  <br />
                  Clear responsibilities.
                </p>
              </div>
              <div>
                <p className="eyebrow">Explore</p>
                <nav aria-label="Demo footer navigation">
                  {links.map(([label, id]) => (
                    <a key={id} href={`/demo#${id}`}>
                      {label}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="demo-footer-contact">
                <p className="eyebrow">Start with a conversation</p>
                <p className="copy">
                  A clear idea of the work, before any commitment.
                </p>
                <a href="/demo/apply">
                  Preview an enquiry <ArrowUpRight size={16} aria-hidden />
                </a>
              </div>
            </div>
          )}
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
