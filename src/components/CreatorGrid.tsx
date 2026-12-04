import { cn } from "@/lib/utils";

/**
 * Standard responsive grid for creator cards (2 → 3 → 4 columns:
 * base → sm → xl). The breakpoints MATCH the frozen `sizes` contract on the
 * card image ("50vw" below sm, "33vw" from sm, fixed 280px from xl) — the
 * grid previously stayed 2-up until lg while `sizes` promised 3-up from sm,
 * so tablets fetched images ~25–30% smaller than their rendered slot and the
 * covers (the product) rendered soft exactly where cards were largest.
 * Change grid columns and CreatorCard `sizes` atomically, never separately.
 * Single source of truth for the column/gap config used across the home,
 * directory, city and skeleton grids.
 */
export function CreatorGrid({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 xl:grid-cols-4",
        className,
      )}
    >
      {children}
    </div>
  );
}
