import { ChevronLeft, ChevronRight } from "lucide-react";
import { pageRange } from "@/lib/analytics";

export function Pager({
  page,
  pageSize,
  total,
  onChange,
}: {
  page: number;
  pageSize: number;
  total: number;
  onChange: (p: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  if (totalPages <= 1) return null;
  const start = (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);
  const range = pageRange(page, totalPages);
  return (
    <div className="flex flex-col items-center justify-between gap-2 border-t border-border px-4 py-2.5 text-[11px] sm:flex-row sm:px-5">
      <span className="text-muted-foreground tabular-nums">
        Showing {start}–{end} of {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2 font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3 w-3" /> Previous
        </button>
        <div className="hidden items-center gap-0.5 sm:flex">
          {range.map((r, i) =>
            r === "…" ? (
              <span key={`e${i}`} className="px-1 text-muted-foreground">
                …
              </span>
            ) : (
              <button
                key={r}
                type="button"
                onClick={() => onChange(r)}
                className={`inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-md px-1.5 text-[11px] font-medium tabular-nums transition-colors ${
                  r === page
                    ? "bg-foreground text-background"
                    : "border border-border bg-background text-foreground hover:bg-muted"
                }`}
              >
                {r}
              </button>
            ),
          )}
        </div>
        <span className="text-muted-foreground tabular-nums sm:hidden">
          {page} / {totalPages}
        </span>
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onChange(page + 1)}
          className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2 font-medium text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next <ChevronRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
