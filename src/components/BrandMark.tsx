import { cn } from "@/lib/utils";

/**
 * Tenant-agnostic logo mark: a location pin with a heart cut out of it —
 * "favourite creators near you", the network's geo-directory idea in one
 * glyph. Custom single-path SVG, flat and inheriting the brand accent via
 * `text-primary` (no gradient / rounded-square chrome). Shared by the site
 * header/footer and the admin chrome. Pass `className` for positioning
 * (e.g. `relative`) or size overrides.
 */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center text-primary",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 32"
        className="h-[30px] w-[30px]"
        fill="currentColor"
        aria-hidden
        focusable="false"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M16 2.5C9.65 2.5 4.5 7.53 4.5 13.7c0 5.3 5 10.9 9.7 15.5a2.55 2.55 0 0 0 3.6 0c4.7-4.6 9.7-10.2 9.7-15.5C27.5 7.53 22.35 2.5 16 2.5Zm0 15.2c-.55-.55-4-2.6-4-5.35 0-1.25.95-2.15 2.05-2.15.75 0 1.45.45 1.95 1.2.5-.75 1.2-1.2 1.95-1.2 1.1 0 2.05.9 2.05 2.15 0 2.75-3.45 4.8-4 5.35Z"
        />
      </svg>
    </span>
  );
}
