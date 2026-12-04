import { useState } from "react";
import { Loader2, Play, CalendarClock } from "lucide-react";
import { Field, inputCls } from "@/components/admin/form-primitives";
import { Panel, PanelHeader, Chevron } from "./Panel";
import {
  runCostUsd,
  useUpdateSource,
  type ImportSource,
} from "@/lib/admin/import";
import { TENANTS } from "@/tenants";

/**
 * Scheduled per-country sources.
 *
 * Previously read-only with a "Run now" button, which left the one thing the
 * config table was built for — tuning a country's keywords and cadence without
 * opening psql — unreachable from the admin. Every field that decides what a
 * run costs and what it returns is editable here.
 */

const FREQUENCIES = ["off", "daily", "weekly", "monthly"] as const;

const relative = (iso: string | null) => {
  if (!iso) return "never run";
  const ms = Date.now() - new Date(iso).getTime();
  const h = Math.round(ms / 3_600_000);
  if (h < 1) return "just now";
  if (h < 24) return `${h}h ago`;
  return `${Math.round(h / 24)}d ago`;
};

export function SourcesPanel({
  sources,
  runningId,
  onRun,
}: {
  sources: ImportSource[];
  runningId: string | null;
  onRun: (src: ImportSource) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const update = useUpdateSource();

  const scheduled = sources.filter(
    (s) => s.enabled && s.frequency !== "off",
  ).length;

  const set = (id: string, patch: Partial<ImportSource>) =>
    update.mutate({ id, patch });

  return (
    <Panel>
      <PanelHeader
        title="Scheduled sources"
        meta={`${scheduled}/${sources.length} on a schedule`}
        hint={
          <>
            One keyword set per country, each on its own cadence. The scraper
            has no country filter — keywords are the only targeting there is, so
            the country here is what pre-fills review, not something the data
            knows.
          </>
        }
      />

      {sources.length === 0 ? (
        <p className="caption px-4 py-6 text-center">
          No sources configured yet.
        </p>
      ) : (
        <ul className="divide-y divide-border/60">
          {sources.map((src) => {
            const open = openId === src.id;
            const busy = runningId === src.id;
            const dormant = !src.enabled || src.frequency === "off";
            return (
              <li key={src.id}>
                <div className="flex flex-wrap items-center gap-3 px-4 py-3 text-sm">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenId(open ? null : src.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <span className="w-9 shrink-0 font-semibold uppercase text-foreground">
                      {src.site_id}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-medium text-foreground">
                        {TENANTS[src.site_id]?.name ?? src.label}
                      </span>
                      <span className="caption block truncate">
                        {src.keywords.join(", ") || src.search_mode}
                      </span>
                    </span>
                    <Chevron open={open} />
                  </button>

                  <div className="flex shrink-0 items-center gap-3">
                    <span
                      className={`microlabel inline-flex items-center gap-1 ${dormant ? "text-muted-foreground" : "text-foreground"}`}
                    >
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden />
                      {dormant ? "manual" : src.frequency}
                    </span>
                    <span className="caption stat hidden sm:inline">
                      {src.max_results}/run · {relative(src.last_run_at)}
                    </span>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={busy}
                      onClick={() => onRun(src)}
                    >
                      {busy ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      Run now
                    </button>
                  </div>
                </div>

                {/* The outcome of the last run, in the source's own row. A run
                    that staged nothing says whether that was the floor or an
                    empty search — the two need opposite responses. */}
                {src.last_status && (
                  <p className="caption -mt-1 px-4 pb-3 pl-[4.25rem]">
                    Last run: {src.last_status}
                  </p>
                )}

                {open && (
                  <div className="grid gap-3 border-t border-border/60 bg-muted/20 px-4 py-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="sm:col-span-2 lg:col-span-4">
                      <Field
                        label="Keywords"
                        hint="Comma separated. This is the whole of the country targeting — the actor has no geo filter."
                      >
                        <input
                          className={inputCls}
                          defaultValue={src.keywords.join(", ")}
                          onBlur={(e) => {
                            const keywords = e.target.value
                              .split(",")
                              .map((k) => k.trim())
                              .filter(Boolean)
                              .slice(0, 25);
                            if (keywords.join("|") !== src.keywords.join("|"))
                              set(src.id, { keywords });
                          }}
                        />
                      </Field>
                    </div>

                    <Field label="Frequency">
                      <select
                        className={inputCls}
                        value={src.frequency}
                        onChange={(e) =>
                          set(src.id, { frequency: e.target.value })
                        }
                      >
                        {FREQUENCIES.map((f) => (
                          <option key={f} value={f}>
                            {f === "off" ? "Manual only" : f}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field
                      label="Max results"
                      hint={`≈ $${runCostUsd(src.max_results).toFixed(2)} per run`}
                    >
                      <input
                        type="number"
                        min={1}
                        max={500}
                        className={inputCls}
                        defaultValue={src.max_results}
                        onBlur={(e) => {
                          const n = Math.min(
                            500,
                            Math.max(1, Number(e.target.value) || 100),
                          );
                          if (n !== src.max_results)
                            set(src.id, { max_results: n });
                        }}
                      />
                    </Field>

                    <Field
                      label="Min subscribers"
                      hint="Sent to the scraper, so rejects are never returned or billed."
                    >
                      <input
                        type="number"
                        min={0}
                        className={inputCls}
                        defaultValue={src.min_subscribers ?? 10}
                        onBlur={(e) => {
                          const n = Math.max(0, Number(e.target.value) || 0);
                          if (n !== src.min_subscribers)
                            set(src.id, { min_subscribers: n });
                        }}
                      />
                    </Field>

                    <Field label="Enabled">
                      <select
                        className={inputCls}
                        value={src.enabled ? "yes" : "no"}
                        onChange={(e) =>
                          set(src.id, { enabled: e.target.value === "yes" })
                        }
                      >
                        <option value="yes">On</option>
                        <option value="no">Paused</option>
                      </select>
                    </Field>

                    <Field label="Require Instagram">
                      <select
                        className={inputCls}
                        value={src.require_instagram ? "yes" : "no"}
                        onChange={(e) =>
                          set(src.id, {
                            require_instagram: e.target.value === "yes",
                          })
                        }
                      >
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                      </select>
                    </Field>

                    <Field label="Free pages only">
                      <select
                        className={inputCls}
                        value={src.free_only ? "yes" : "no"}
                        onChange={(e) =>
                          set(src.id, { free_only: e.target.value === "yes" })
                        }
                      >
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                      </select>
                    </Field>

                    <Field label="Sort by">
                      <select
                        className={inputCls}
                        value={src.sort_by}
                        onChange={(e) =>
                          set(src.id, { sort_by: e.target.value })
                        }
                      >
                        <option value="likes">Likes</option>
                        <option value="subscribers">Subscribers</option>
                        <option value="price">Price</option>
                      </select>
                    </Field>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
