import { ReactNode } from "react";

/**
 * Shared admin page header. Type follows the National Edition system: title on
 * the `.h1` scale (600 weight), eyebrow `.microlabel`, description `.caption`.
 * Actions slot pins top-right and wraps on mobile. Props are additive-only —
 * other admin surfaces import this against the current signature.
 */
export function PageHeader({
  title,
  description,
  actions,
  eyebrow,
  media,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  eyebrow?: ReactNode;
  media?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
        {media}
        <div className="min-w-0">
          {eyebrow && <div className="microlabel mb-1">{eyebrow}</div>}
          <h1 className="h1 truncate">{title}</h1>
          {description && (
            <p className="caption mt-1 line-clamp-2">{description}</p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
