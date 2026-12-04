import { useEffect, useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Search, Users, BadgeCheck, Flame, Sparkles } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { pingSearchEngines } from "@/lib/sitemap.functions";
import { useConfirm } from "@/hooks/useConfirm";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { CreatorsTable } from "@/components/admin/CreatorsTable";
import { CreatorForm } from "@/components/admin/creator-form/CreatorForm";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { StatCard } from "@/components/admin/StatCard";
import {
  type BulkField,
  type CreatorRow,
  type CreatorFilter,
  type CreatorSortKey,
  type CreatorSortDir,
  type CreatorStats,
  CREATOR_PAGE_SIZE,
  emptyCreatorForSite,
  useAdminCreators,
  useBulkCreatorField,
  useBulkDeleteCreators,
  useDeleteCreator,
} from "@/lib/admin/creators";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";

export const Route = createFileRoute("/admin/")({
  validateSearch: (search: Record<string, unknown>): { edit?: string } => ({
    edit: typeof search.edit === "string" ? search.edit : undefined,
  }),
  component: AdminPanel,
});

/**
 * Name the rows a destructive bulk action is about to touch.
 *
 * A confirmation that says only "Delete 9 creators?" asks the operator to trust
 * a number against a selection they may have built with shift-click across a
 * sorted, filtered list. Past a handful the names stop being readable, so it
 * names the first few and counts the rest.
 */
function namesFor(rows: CreatorRow[]): string {
  const shown = rows.slice(0, 4).map((c) => c.name);
  const rest = rows.length - shown.length;
  const list = shown.join(", ");
  return rest > 0 ? `${list} and ${rest} more.` : `${list}.`;
}

function AdminPanel() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const { edit } = Route.useSearch();
  const linked = useQuery({
    queryKey: ["admin-linked-creator", edit],
    enabled: !!edit,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("id", edit!)
        .single();
      if (error) throw error;
      return data;
    },
  });
  const { isAdmin } = useAdminAuth();
  const { siteId, sites } = useSiteSwitcher();
  const site = sites.find((s) => s.id === siteId);
  const { confirm, dialog: confirmDialog } = useConfirm();
  const [editing, setEditing] = useState<CreatorRow | null>(null);
  const [creating, setCreating] = useState(false);
  useEffect(() => {
    if (linked.data) {
      setEditing(linked.data);
      void navigate({ to: "/admin", search: {}, replace: true });
    }
  }, [linked.data, navigate]);
  const [q, setQ] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CreatorFilter>("all");
  const [sortKey, setSortKey] = useState<CreatorSortKey>("name");
  const [sortDir, setSortDir] = useState<CreatorSortDir>("asc");
  const [paging, setPaging] = useState({ siteId, page: 0 });
  const page = paging.siteId === siteId ? paging.page : 0;
  const changingQuery = q.trim() !== query;

  useEffect(() => {
    if (!changingQuery) return;
    const timeout = window.setTimeout(() => setQuery(q.trim()), 250);
    return () => window.clearTimeout(timeout);
  }, [q, changingQuery]);

  const { data, isLoading, isError, isPlaceholderData, refetch } =
    useAdminCreators(isAdmin, {
      siteId,
      query,
      filter,
      sortKey,
      sortDir,
      page,
    });
  const lastPage =
    data && Math.max(0, Math.ceil(data.total / CREATOR_PAGE_SIZE) - 1);
  const outOfRange =
    !isPlaceholderData && lastPage !== undefined && page > lastPage;
  useEffect(() => {
    if (outOfRange) {
      setPaging({ siteId, page: lastPage });
    } else if (paging.siteId !== siteId) {
      setPaging({ siteId, page: 0 });
    }
  }, [outOfRange, lastPage, siteId, paging.siteId]);

  const del = useDeleteCreator();
  const bulk = useBulkCreatorField();
  const bulkDel = useBulkDeleteCreators();

  useEffect(() => {
    if (linked.isError)
      toast.error("Could not open the linked creator. Refresh to retry.");
  }, [linked.isError]);

  const inventory = useMemo(() => {
    const statsMap = new Map<string, CreatorStats>();
    const rows = (data?.rows ?? []).map(({ creator, stats }) => {
      if (stats) statsMap.set(creator.id, stats);
      return creator;
    });
    return { rows, statsMap };
  }, [data]);
  const stats = data?.summary;

  async function remove(id: string, name: string) {
    const ok = await confirm({
      title: `Delete "${name}"?`,
      description: "This can't be undone.",
      confirmLabel: "Delete",
      destructive: true,
    });
    if (!ok) return;
    del.mutate(id, {
      onSuccess: () => toast.success("Creator deleted"),
    });
  }

  /**
   * Hiding profiles is confirmed; showing them and the curation flags are not.
   *
   * The asymmetry is deliberate. Turning trending on for eight rows is undone
   * by turning it off for the same eight — the selection is still there, and
   * the bar's own label already says which way it is about to go. Hiding is the
   * one field change with a public consequence: those profiles leave the live
   * country sites, and the operator should have to mean it.
   */
  async function bulkField(
    selected: CreatorRow[],
    field: BulkField,
    value: boolean,
  ) {
    const ids = selected.map((c) => c.id);
    if (ids.length === 0) return;
    if (field === "is_visible" && !value) {
      const affected = selected.filter((c) => c.is_visible);
      const ok = await confirm({
        title: `Hide ${affected.length} ${affected.length === 1 ? "profile" : "profiles"}?`,
        description: `${namesFor(affected)} will stop appearing on their country sites. You can show them again from here.`,
        confirmLabel: "Hide",
        destructive: true,
      });
      if (!ok) return;
    }
    bulk.mutate({ ids, field, value });
  }

  async function bulkDelete(selected: CreatorRow[]) {
    if (selected.length === 0) return;
    const live = selected.filter((c) => c.is_visible).length;
    const ok = await confirm({
      title: `Delete ${selected.length} ${selected.length === 1 ? "creator" : "creators"}?`,
      description: [
        namesFor(selected),
        live > 0
          ? `${live} of them ${live === 1 ? "is" : "are"} live on a country site right now.`
          : null,
        "This cannot be undone.",
      ]
        .filter(Boolean)
        .join(" "),
      confirmLabel: `Delete ${selected.length}`,
      destructive: true,
    });
    if (!ok) return;
    bulkDel.mutate(selected.map((c) => c.id));
  }

  const filters: { k: CreatorFilter; l: string; n?: number }[] = [
    { k: "all", l: "All", n: stats?.total },
    { k: "verified", l: "Verified", n: stats?.verified },
    { k: "trending", l: "Trending", n: stats?.trending },
    { k: "free", l: "Free trial", n: stats?.free },
    { k: "hidden", l: "Hidden", n: stats?.hidden },
  ];
  const verifiedShare = stats?.total
    ? Math.round((stats.verified / stats.total) * 100)
    : undefined;
  const pending = isLoading || isPlaceholderData || changingQuery || outOfRange;
  const busy = bulk.isPending || bulkDel.isPending;

  return (
    <>
      <main className="mx-auto w-full max-w-7xl space-y-6 overflow-x-hidden px-4 py-6 sm:py-8">
        <PageHeader
          title="Creators"
          description={
            site
              ? `Managing creators for ${site.name} (${site.domain}).`
              : "Managing creators across all sites."
          }
          actions={
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => {
                setEditing({
                  ...emptyCreatorForSite(siteId),
                  id: "",
                } as CreatorRow);
                setCreating(true);
              }}
            >
              <Plus className="h-4 w-4" aria-hidden />
              <span className="hidden sm:inline">New creator</span>
              <span className="sm:hidden">New</span>
            </button>
          }
        />

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard
            icon={Users}
            label="Total creators"
            value={stats?.total ?? "—"}
            hint={
              stats &&
              (stats.hidden > 0 ? `${stats.hidden} hidden` : "All visible")
            }
            tone="primary"
          />
          <StatCard
            icon={BadgeCheck}
            label="Verified"
            value={stats?.verified ?? "—"}
            hint={
              verifiedShare !== undefined
                ? `${verifiedShare}% of roster`
                : undefined
            }
            tone="success"
          />
          <StatCard
            icon={Flame}
            label="Trending"
            value={stats?.trending ?? "—"}
            hint={stats?.free ? `${stats.free} on free trial` : undefined}
            tone="warning"
          />
          <StatCard
            icon={Sparkles}
            label="Cities"
            value={stats?.cities ?? "—"}
            tone="muted"
          />
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setPaging({ siteId, page: 0 });
              }}
              placeholder="Search by name, handle, or city…"
              aria-label="Search creators"
              className="input pl-9"
            />
          </div>
          <div
            className="-mx-4 flex w-auto gap-1.5 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:justify-start sm:overflow-visible sm:px-0 [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] sm:[mask-image:none]"
            style={{ scrollSnapType: "x proximity" }}
            role="group"
            aria-label="Filter creators"
          >
            {filters.map((f) => {
              const active = filter === f.k;
              return (
                <button
                  key={f.k}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(f.k);
                    setPaging({ siteId, page: 0 });
                  }}
                  className={`chip chip-sm shrink-0 snap-start ${active ? "chip-active" : ""}`}
                >
                  {f.l}
                  {!!f.n && (
                    <span
                      className={`stat inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                        active
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {f.n}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {isError && !changingQuery ? (
          <QueryErrorCard onRetry={() => refetch()} />
        ) : (
          <CreatorsTable
            key={JSON.stringify([
              siteId,
              q.trim(),
              filter,
              sortKey,
              sortDir,
              page,
            ])}
            rows={inventory.rows}
            statsMap={inventory.statsMap}
            isLoading={pending}
            sortKey={sortKey}
            sortDir={sortDir}
            onSort={(key, direction) => {
              setSortKey(key);
              setSortDir(direction);
              setPaging({ siteId, page: 0 });
            }}
            onEdit={(c) => {
              setEditing(c);
              setCreating(false);
            }}
            onDelete={remove}
            allCount={stats?.total}
            onBulkField={bulkField}
            onBulkDelete={bulkDelete}
            bulkBusy={busy}
          />
        )}
        {!isError && data && data.total > 0 && (
          <nav
            aria-label="Creator pages"
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <p role="status" className="caption">
              {pending
                ? "Loading creators…"
                : `Showing ${page * CREATOR_PAGE_SIZE + 1}–${page * CREATOR_PAGE_SIZE + inventory.rows.length} of ${data.total} creators`}
            </p>
            <div className="flex items-center gap-2">
              <button
                className="btn btn-secondary btn-sm"
                type="button"
                disabled={pending || busy || page === 0}
                onClick={() => setPaging({ siteId, page: page - 1 })}
              >
                Previous
              </button>
              <button
                className="btn btn-secondary btn-sm"
                type="button"
                disabled={pending || busy || page >= (lastPage ?? 0)}
                onClick={() => setPaging({ siteId, page: page + 1 })}
              >
                Next
              </button>
            </div>
          </nav>
        )}
      </main>

      {editing && (
        <CreatorForm
          row={editing}
          isNew={creating}
          onClose={() => setEditing(null)}
          onSaved={(_saved, opts) => {
            // "Create & add another" resets the form itself — the drawer
            // stays open for the next entry.
            if (!opts?.another) setEditing(null);
            qc.invalidateQueries({ queryKey: ["admin-creators"] });
            qc.invalidateQueries({ queryKey: ["creators"] });
            pingSearchEngines().catch(() => {});
          }}
        />
      )}
      {confirmDialog}
    </>
  );
}
