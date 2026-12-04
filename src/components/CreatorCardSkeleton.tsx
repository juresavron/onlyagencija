import { CreatorGrid } from "@/components/CreatorGrid";

/**
 * Loading placeholder mirroring CreatorCard's final layout exactly:
 * 4:5 image block, name/handle/meta lines, two description lines, tag row
 * and the pinned full-width CTA. Uses the Shimmer motion pattern.
 */
export function CreatorCardSkeleton() {
  return (
    <div
      aria-hidden
      className="card-base flex flex-col overflow-hidden shadow-[var(--shadow-1)]"
    >
      <div className="shimmer aspect-[4/5]" />
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="shimmer h-5 w-2/3 rounded" />
        <div className="shimmer mt-1 h-3 w-1/3 rounded" />
        <div className="shimmer mt-1.5 h-3 w-1/4 rounded" />
        <div className="shimmer mt-2.5 h-3 w-full rounded" />
        <div className="shimmer mt-1.5 h-3 w-5/6 rounded" />
        <div className="mt-3 flex gap-1">
          <div className="shimmer h-5 w-12 rounded-md" />
          <div className="shimmer h-5 w-10 rounded-md" />
          <div className="shimmer h-5 w-14 rounded-md" />
        </div>
        {/* Mirrors the real pinned footer: hairline-topped text row with a
            trailing icon — NOT a button pill (the old 40px pill morphed into
            the 33px text row on pop-in, a visible fidelity break on every
            listing load). */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-[var(--hairline)] pt-3">
            <div className="shimmer h-5 w-24 rounded" />
            <div className="shimmer h-4 w-4 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CreatorCardSkeletonGrid({ count = 6 }: { count?: number }) {
  return (
    <CreatorGrid>
      {Array.from({ length: count }).map((_, i) => (
        <CreatorCardSkeleton key={i} />
      ))}
    </CreatorGrid>
  );
}
