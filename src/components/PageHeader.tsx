import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { useT } from "@/hooks/useTenant";

type Crumb = { label: string; to?: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Small freshness line under the lead (dir.updatedLine on listing pages) —
   *  the on-page corroboration of the month stamp the dated meta title claims. */
  stamp?: ReactNode;
  breadcrumbs?: Crumb[];
  /** Agency catalogs can label breadcrumb navigation without tenant UI copy. */
  breadcrumbLabel?: string;
  /** Centered Edition: every public page header renders centered at all
   *  breakpoints; the prop is retained so existing call sites keep compiling. */
  align?: "left" | "center";
  children?: ReactNode;
};

export function PageHeader({
  eyebrow,
  title,
  lead,
  stamp,
  breadcrumbs,
  breadcrumbLabel,
  children,
}: Props) {
  const t = useT();
  return (
    <header className="mb-8 text-center md:mb-10">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav
          aria-label={breadcrumbLabel ?? t("profile.breadcrumbAria")}
          className="caption mb-4 flex flex-wrap items-center justify-center"
        >
          {breadcrumbs.map((c, i) => (
            <span key={i}>
              {c.to ? (
                <Link
                  to={c.to}
                  className="inline-flex items-center transition-colors hover:text-foreground pointer-coarse:min-h-11"
                >
                  {c.label}
                </Link>
              ) : (
                <span className="text-foreground">{c.label}</span>
              )}
              {i < breadcrumbs.length - 1 && (
                <span className="mx-2 text-muted-foreground/40">/</span>
              )}
            </span>
          ))}
        </nav>
      )}
      {eyebrow && <div className="eyebrow mb-3 text-primary">{eyebrow}</div>}
      <h1 className="h1">{title}</h1>
      {lead && <p className="lead mx-auto mt-4 max-w-2xl">{lead}</p>}
      {stamp && <p className="caption mt-3">{stamp}</p>}
      {children && <div className="mt-6">{children}</div>}
    </header>
  );
}
