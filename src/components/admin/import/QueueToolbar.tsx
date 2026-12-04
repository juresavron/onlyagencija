import { Search, Trash2 } from "lucide-react";
import { inputCls } from "@/components/admin/form-primitives";
import { TENANTS } from "@/tenants";

export type QueueFilter = "ready" | "blocked" | "all";

const LIVE_TENANTS = Object.values(TENANTS).filter((t) => t.live);

/**
 * Search, filter and bulk dismissal for the queue.
 *
 * The queue mixes two populations that need opposite handling: rows a human
 * should read, and rows no edit can rescue (a duplicate, or a profile under
 * the subscriber floor). Defaulting to "ready" means opening the page shows
 * work rather than a backlog of things already decided.
 */
export function QueueToolbar({
  query,
  onQuery,
  country,
  onCountry,
  filter,
  onFilter,
  counts,
  onDismissBlocked,
  dismissing,
  dismissCount,
}: {
  query: string;
  onQuery: (v: string) => void;
  country: string;
  onCountry: (v: string) => void;
  filter: QueueFilter;
  onFilter: (v: QueueFilter) => void;
  counts: { ready: number; blocked: number; all: number };
  onDismissBlocked: () => void;
  dismissing: boolean;
  dismissCount: number;
}) {
  const tabs: Array<{ key: QueueFilter; label: string; n: number }> = [
    { key: "ready", label: "Ready", n: counts.ready },
    { key: "blocked", label: "Blocked", n: counts.blocked },
    { key: "all", label: "All", n: counts.all },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div
        role="tablist"
        aria-label="Queue filter"
        className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5"
      >
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={filter === t.key}
            onClick={() => onFilter(t.key)}
            className={`h-7 rounded-md px-3 text-xs font-medium transition-colors duration-[var(--dur-fast)] ${
              filter === t.key
                ? "bg-background text-foreground shadow-[var(--shadow-1)]"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}{" "}
            <span className="stat tabular-nums opacity-70">{t.n}</span>
          </button>
        ))}
      </div>

      <div className="relative min-w-0 flex-1 sm:max-w-xs">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden
        />
        <input
          className={`${inputCls} pl-9`}
          placeholder="Search name or handle"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          aria-label="Search candidates"
        />
      </div>

      <select
        className={`${inputCls} w-auto`}
        value={country}
        onChange={(e) => onCountry(e.target.value)}
        aria-label="Filter by suggested country"
      >
        <option value="">All countries</option>
        <option value="none">No country suggested</option>
        {LIVE_TENANTS.map((t) => (
          <option key={t.key} value={t.key}>
            {t.name}
          </option>
        ))}
      </select>

      {/* Bulk dismissal, offered only where it applies. Rejecting sets a
          status — the rows and their raw payloads stay, so a threshold change
          can bring them back. */}
      {filter === "blocked" && counts.blocked > 0 && (
        <button
          type="button"
          className="btn btn-secondary btn-sm ml-auto"
          disabled={dismissing || !dismissCount}
          onClick={onDismissBlocked}
        >
          <Trash2 className="h-4 w-4" /> Dismiss shown {dismissCount}
        </button>
      )}
    </div>
  );
}
