import { RefreshCw } from "lucide-react";

/**
 * Shared admin error state — react-query failures must never masquerade as
 * friendly empty states ("No creators yet" when the request actually failed).
 * Render this on `isError` before any empty-state branch.
 */
export function QueryErrorCard({
  onRetry,
  label = "Loading failed",
}: {
  onRetry: () => void;
  label?: string;
}) {
  return (
    <div className="card-base border-destructive/30 bg-destructive/5 p-8 text-center">
      <p role="alert" className="text-sm font-medium text-foreground">
        {label}
      </p>
      <p className="caption mt-1 text-[13px]">
        Check your connection and try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="btn btn-secondary btn-sm mt-4"
      >
        <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Try again
      </button>
    </div>
  );
}
