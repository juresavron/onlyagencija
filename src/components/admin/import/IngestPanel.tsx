import { useState } from "react";
import { Download, Loader2 } from "lucide-react";
import { Field, inputCls } from "@/components/admin/form-primitives";
import { Panel, PanelHeader, Chevron } from "./Panel";
import { TENANTS } from "@/tenants";

const LIVE_TENANTS = Object.values(TENANTS).filter((t) => t.live);

/**
 * Pull a finished Apify dataset into the queue by ID.
 *
 * Collapsed by default. It used to sit at the top of the page in full, which
 * gave the rarest path the most prominent slot: the scheduled sources do the
 * routine work, and this is for a run started by hand in the Apify console.
 */
export function IngestPanel({
  running,
  onIngest,
}: {
  running: boolean;
  onIngest: (datasetId: string, siteId: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [datasetId, setDatasetId] = useState("");
  const [siteId, setSiteId] = useState("");

  return (
    <Panel>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left"
      >
        <PanelHeader
          title="Ingest a dataset"
          meta="free — no actor run"
          actions={<Chevron open={open} />}
        />
      </button>

      {open && (
        <div className="flex flex-wrap items-end gap-3 px-4 py-4">
          <div className="min-w-0 flex-1">
            <Field
              label="Apify dataset ID"
              hint="From a finished run (Storage → Dataset). Ingesting is free; the run itself is what costs."
            >
              <input
                className={inputCls}
                value={datasetId}
                onChange={(e) => setDatasetId(e.target.value)}
                placeholder="9X6eAlZ3EsC9Kxjpe"
              />
            </Field>
          </div>
          <div className="w-full sm:w-56">
            <Field label="Country" hint="Pre-fills each candidate's picker.">
              <select
                className={inputCls}
                value={siteId}
                onChange={(e) => setSiteId(e.target.value)}
              >
                <option value="">Decide per candidate</option>
                {LIVE_TENANTS.map((t) => (
                  <option key={t.key} value={t.key}>
                    {t.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            disabled={running || !datasetId.trim()}
            onClick={() => onIngest(datasetId.trim(), siteId)}
          >
            {running ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            {running ? "Fetching…" : "Fetch into queue"}
          </button>
        </div>
      )}
    </Panel>
  );
}
