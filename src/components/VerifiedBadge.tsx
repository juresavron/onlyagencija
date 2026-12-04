import * as React from "react";

/**
 * Verified badge — 8-point starburst with concave scallops between points and
 * a white checkmark, the path geometry Instagram uses.
 *
 * The owner-selected shape is retained. Callers may render it only after a
 * recorded identity/profile-link check; it is the directory's check and does
 * not imply platform verification, identity documents or checked offers.
 * The localized accessible label explains that narrow meaning.
 *
 * Fill uses currentColor so callers theme via text color — use the shared
 * trust-blue token: `text-[var(--verified)]` (constant network-wide).
 */
export const VerifiedBadge = React.forwardRef<
  SVGSVGElement,
  React.SVGProps<SVGSVGElement> & { title?: string }
>(function VerifiedBadge({ className, title, ...props }, ref) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 40 40"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h6.234L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.04v-6.232L40 25.359 36.905 20 40 14.641l-5.37-3.1V5.15h-6.04L25.358 0l-5.36 3.094Z"
      />
      <path
        fill="#FFFFFF"
        d="m18 26.181-5.249-5.25 1.671-1.671 3.578 3.577 8.144-8.143 1.671 1.706z"
      />
    </svg>
  );
});
