import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Trash2, Pencil, Check, X, Globe } from "lucide-react";
import { useConfirm } from "@/hooks/useConfirm";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/taxonomies")({
  component: TaxonomiesPage,
});

type Tab = "categories" | "languages";

function TaxonomiesPage() {
  const [tab, setTab] = useState<Tab>("categories");
  const { siteId, setSiteId, sites, sitesLoading } = useSiteSwitcher();
  const site = sites.find((s) => s.id === siteId);

  const tabs: { k: Tab; l: string }[] = [
    { k: "categories", l: "Categories" },
    { k: "languages", l: "Languages" },
  ];

  // Categories are per-site — a concrete site must be selected.
  // Languages are a global list and work without one.
  const needsSite = tab !== "languages" && !siteId;

  return (
    <main className="mx-auto w-full max-w-4xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title="Categories"
        description={
          tab === "languages"
            ? "Languages are shared across all sites."
            : site
              ? `Categories for ${site.name} (${site.domain}).`
              : "Categories are managed per site."
        }
      />

      <div className="flex gap-1 rounded-full border border-border bg-card p-1 shadow-[var(--shadow-1)]">
        {tabs.map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k)}
            aria-pressed={tab === t.k}
            className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${tab === t.k ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {t.l}
          </button>
        ))}
      </div>

      {needsSite ? (
        <div className="card-base p-10 text-center shadow-[var(--shadow-1)] md:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)] text-primary">
            <Globe className="h-6 w-6" />
          </div>
          <div className="h3 mt-4">Select a site</div>
          <p className="caption mx-auto mt-1 max-w-sm">
            Categories are edited one site at a time. Pick a site to continue.
          </p>
          <div className="mx-auto mt-4 max-w-xs">
            <select
              className="select"
              value=""
              disabled={sitesLoading}
              onChange={(e) => e.target.value && setSiteId(e.target.value)}
            >
              <option value="" disabled>
                Choose a site…
              </option>
              {sites.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} — {s.domain}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : (
        <>
          {tab === "categories" && (
            <ListEditor
              table="categories"
              siteId={siteId!}
              orderBy="label"
              removeKey="label"
              addLabel="Add category"
              fields={[
                {
                  key: "label",
                  placeholder: "New category",
                  inputClassName: cn("input", "flex-1"),
                  displayClassName:
                    "flex-1 text-sm font-medium text-foreground",
                  enterSubmits: true,
                  autoFocus: true,
                },
              ]}
            />
          )}
          {tab === "languages" && (
            <ListEditor
              table="languages"
              orderBy="code"
              removeKey="code"
              addLabel="Add language"
              addWrap
              fields={[
                {
                  key: "code",
                  placeholder: "Code (EL)",
                  inputClassName: cn("input", "w-24 uppercase"),
                  displayClassName:
                    "tag w-16 justify-center py-1 font-semibold tracking-wider",
                  uppercase: true,
                },
                {
                  key: "label",
                  placeholder: "Name (Greek)",
                  inputClassName: cn("input", "flex-1"),
                  displayClassName: "flex-1 text-sm text-foreground",
                  enterSubmits: true,
                },
              ]}
            />
          )}
        </>
      )}
    </main>
  );
}

type ListRow = {
  id: string;
  sort_order: number;
  [key: string]: string | number;
};

type ListField = {
  key: string;
  /** Add-form placeholder */
  placeholder: string;
  /** .input-derived className (carries the width / uppercase variant) */
  inputClassName: string;
  /** Non-edit display span className */
  displayClassName: string;
  /** trim().toUpperCase() the value on add / save (e.g. language code) */
  uppercase?: boolean;
  /** Enter in this input submits the add / edit */
  enterSubmits?: boolean;
  /** Focus this input when a row enters edit mode */
  autoFocus?: boolean;
};

function ListEditor({
  table,
  siteId,
  orderBy,
  removeKey,
  addWrap,
  addLabel,
  fields,
}: {
  table: string;
  /** Set for per-site tables (categories); omit for global (languages). */
  siteId?: string;
  orderBy: string;
  removeKey: string;
  addWrap?: boolean;
  addLabel: string;
  fields: ListField[];
}) {
  const qc = useQueryClient();
  const { confirm, dialog } = useConfirm();
  const blankDraft = () => {
    const o: Record<string, string> = {};
    for (const f of fields) o[f.key] = "";
    return o;
  };
  const [draft, setDraft] = useState<Record<string, string>>(blankDraft);
  const [editId, setEditId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Record<string, string>>({});

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: [table, siteId ?? "global"],
    queryFn: async () => {
      let q = supabase
        .from(table as never)
        .select("*")
        .order("sort_order")
        .order(orderBy);
      if (siteId) q = q.eq("site_id", siteId);
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as unknown as ListRow[];
    },
  });

  const refresh = () => qc.invalidateQueries({ queryKey: [table] });

  /** Collect trimmed (and uppercased) field values, or null if any is empty. */
  function collect(
    source: Record<string, string>,
  ): Record<string, string> | null {
    const out: Record<string, string> = {};
    for (const f of fields) {
      let v = (source[f.key] ?? "").trim();
      if (f.uppercase) v = v.toUpperCase();
      if (!v) return null;
      out[f.key] = v;
    }
    return out;
  }

  const [adding, setAdding] = useState(false);
  async function add() {
    if (adding) return;
    const values = collect(draft);
    if (!values) return;
    setAdding(true);
    const max = (data ?? []).reduce((m, r) => Math.max(m, r.sort_order), 0);
    const { error } = await supabase.from(table as never).insert({
      ...values,
      sort_order: max + 10,
      ...(siteId ? { site_id: siteId } : {}),
    } as never);
    setAdding(false);
    if (error) toast.error(error.message);
    else {
      setDraft(blankDraft());
      refresh();
      toast.success("Added");
    }
  }
  async function remove(id: string, keyVal: string) {
    const ok = await confirm({
      title: `Delete "${keyVal}"?`,
      description: "This can't be undone.",
      confirmLabel: "Delete",
      destructive: true,
    });
    if (!ok) return;
    const { error } = await supabase
      .from(table as never)
      .delete()
      .eq("id", id);
    if (error) toast.error(error.message);
    else {
      refresh();
      toast.success("Deleted");
    }
  }
  async function saveEdit() {
    if (!editId) return;
    const values = collect(editValues);
    if (!values) return;
    const { error } = await supabase
      .from(table as never)
      .update({ ...values } as never)
      .eq("id", editId);
    if (error) toast.error(error.message);
    else {
      setEditId(null);
      refresh();
      toast.success("Saved");
    }
  }
  function startEdit(r: ListRow) {
    const o: Record<string, string> = {};
    for (const f of fields) o[f.key] = String(r[f.key]);
    setEditId(r.id);
    setEditValues(o);
  }

  if (isError) return <QueryErrorCard onRetry={() => refetch()} />;

  return (
    <div className="card-base overflow-hidden shadow-[var(--shadow-1)]">
      <div
        className={`flex ${addWrap ? "flex-wrap " : ""}items-center gap-2 border-b border-border p-3`}
      >
        {fields.map((f) => (
          <input
            key={f.key}
            value={draft[f.key] ?? ""}
            onChange={(e) =>
              setDraft((d) => ({ ...d, [f.key]: e.target.value }))
            }
            onKeyDown={
              f.enterSubmits
                ? (e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      add();
                    }
                  }
                : undefined
            }
            placeholder={f.placeholder}
            aria-label={f.placeholder}
            className={f.inputClassName}
          />
        ))}
        <button
          onClick={add}
          disabled={adding}
          className="btn btn-primary btn-sm shrink-0"
        >
          <Plus className="h-4 w-4" /> {addLabel}
        </button>
      </div>
      {isLoading ? (
        <ul className="divide-y divide-border">
          {Array.from({ length: 5 }).map((_, i) => (
            <li key={i} className="flex items-center gap-3 px-3 py-3">
              <div className="shimmer h-4 w-6 shrink-0 rounded" />
              <div className="shimmer h-4 flex-1 rounded" />
              <div className="shimmer h-8 w-8 shrink-0 rounded" />
            </li>
          ))}
        </ul>
      ) : (data ?? []).length === 0 ? (
        <div className="caption p-10 text-center">No entries yet.</div>
      ) : (
        <ul className="divide-y divide-border">
          {(data ?? []).map((r, i) => (
            <li key={r.id} className="flex items-center gap-2 px-3 py-2">
              {/* Sort-order position — rows come back ordered by sort_order. */}
              <span className="stat w-6 shrink-0 text-center text-xs text-muted-foreground/60">
                {i + 1}
              </span>
              {editId === r.id ? (
                <>
                  {fields.map((f) => (
                    <input
                      key={f.key}
                      autoFocus={f.autoFocus}
                      value={editValues[f.key] ?? ""}
                      onChange={(e) =>
                        setEditValues((v) => ({
                          ...v,
                          [f.key]: e.target.value,
                        }))
                      }
                      onKeyDown={
                        f.enterSubmits
                          ? (e) => {
                              if (e.key === "Enter") saveEdit();
                              if (e.key === "Escape") setEditId(null);
                            }
                          : undefined
                      }
                      className={f.inputClassName}
                    />
                  ))}
                  <button
                    onClick={saveEdit}
                    aria-label="Save"
                    className="inline-flex items-center justify-center rounded-lg p-1.5 text-primary transition-colors hover:bg-primary/10 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    aria-label="Cancel"
                    className="inline-flex items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </>
              ) : (
                <>
                  {fields.map((f) => (
                    <span key={f.key} className={f.displayClassName}>
                      {r[f.key]}
                    </span>
                  ))}
                  <button
                    onClick={() => startEdit(r)}
                    aria-label="Edit"
                    className="inline-flex items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(r.id, String(r[removeKey]))}
                    aria-label="Delete"
                    className="inline-flex items-center justify-center rounded-lg p-1.5 text-destructive transition-colors hover:bg-destructive/10 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {dialog}
    </div>
  );
}
