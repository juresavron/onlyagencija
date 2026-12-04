import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Plus, Star, AlertTriangle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useConfirm } from "@/hooks/useConfirm";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { CreatorForm } from "@/components/admin/creator-form/CreatorForm";
import { ManagedWizard } from "@/components/admin/managed/ManagedWizard";
import { PersonCard } from "@/components/admin/managed/PersonCard";
import { groupByPerson } from "@/lib/admin/managed";
import {
  duplicateIndex,
  type AuditRow,
  type CopyRow,
} from "@/lib/admin/managed-copy";
import {
  useToggleCreatorField,
  humanizePgError,
  type CreatorRow,
} from "@/lib/admin/creators";

export const Route = createFileRoute("/admin/managed")({
  component: ManagedPage,
});

/**
 * Managed creators — creators the operator represents, listed on EVERY country
 * site (the one sanctioned exception to the disjoint-roster rule).
 *
 * On the public sites they are indistinguishable from any other profile; this
 * page exists because CREATING one is 19 inserts with per-country copy, which
 * the per-site creator form makes miserable. The wizard collects the identity
 * once and the localized copy per country, then inserts one ordinary
 * `creators` row per site with is_managed=true.
 *
 * AFTER creation the thing that keeps needing changing is the per-country copy,
 * and it lives in `CountryRow` now rather than behind the full creator form —
 * see that file for why. The full form is still one click away per row, because
 * everything else about a listing really is an ordinary creator edit.
 */
function ManagedPage() {
  const qc = useQueryClient();
  const { isAdmin } = useAdminAuth();
  const [wizardOpen, setWizardOpen] = useState(false);
  const [editing, setEditing] = useState<CreatorRow | null>(null);
  // The wizard creates every row hidden and tells the operator to "publish per
  // country from the list" — so the list has to actually be able to do that.
  // Without it the only route to visible was Edit → the full creator form →
  // find the switch, and a creator added here simply never appeared anywhere.
  const toggle = useToggleCreatorField();
  const { confirm, dialog } = useConfirm();
  const [removing, setRemoving] = useState<string | null>(null);

  const rowsQ = useQuery({
    queryKey: ["admin-managed"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("creators")
        .select("*")
        .eq("is_managed", true)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as CreatorRow[];
    },
  });

  // Cross-site duplicate-copy report. This is the safety rail for the whole
  // feature: identical bios across sites rebuild the duplicate-content
  // cluster the disjoint-roster rule exists to prevent.
  const auditQ = useQuery({
    queryKey: ["admin-managed-audit"],
    enabled: isAdmin,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("managed_copy_audit");
      if (error) throw error;
      return data ?? [];
    },
  });

  /** Group site rows by person; see lib/admin/managed.ts for the arithmetic. */
  const people = useMemo(() => groupByPerson(rowsQ.data ?? []), [rowsQ.data]);

  /**
   * The audit, indexed so each country row can ask whether ITS copy is the
   * duplicated one. The report is also still shown whole below the header —
   * it is the only place the offending text itself is quoted.
   */
  const duplicateIdx = useMemo(
    () => duplicateIndex((auditQ.data ?? []) as AuditRow[]),
    [auditQ.data],
  );

  function refresh() {
    qc.invalidateQueries({ queryKey: ["admin-managed"] });
    qc.invalidateQueries({ queryKey: ["admin-managed-audit"] });
    qc.invalidateQueries({ queryKey: ["admin-creators"] });
  }

  /**
   * A saved copy edit, applied to the cache rather than refetched.
   *
   * Refetching would be simpler and is wrong here: the list re-renders from new
   * row objects, and the operator is mid-flow inside one of them — "Save & next"
   * exists precisely so they can write twenty-five of these without leaving the
   * page. Patching keeps every derived count, the meter and the filter honest
   * while leaving the editor exactly where it was.
   *
   * The audit is the one thing that genuinely cannot be recomputed here — it
   * compares text across sites in SQL — so it alone is invalidated.
   */
  function applyCopy(row: CreatorRow, patch: CopyRow) {
    qc.setQueryData<CreatorRow[]>(["admin-managed"], (prev) =>
      (prev ?? []).map((r) => (r.id === row.id ? { ...r, ...patch } : r)),
    );
    qc.invalidateQueries({ queryKey: ["admin-managed-audit"] });
    qc.invalidateQueries({ queryKey: ["admin-creators"] });
  }

  /**
   * Drop one country listing. This is a real DELETE of a public profile, so it
   * is confirmed and it names the country — the row it removes is one card in a
   * grid of near-identical ones, and the buttons repeat per country.
   */
  async function removeFromCountry(r: CreatorRow, site: string) {
    if (
      !(await confirm({
        title: `Remove ${r.name} from ${site}?`,
        description: r.is_visible
          ? `This listing is LIVE on ${site}. Deleting it removes the public profile and its per-country copy. This cannot be undone.`
          : `Deletes this country's listing and the copy written for it. This cannot be undone.`,
        confirmLabel: "Remove",
        destructive: true,
      }))
    )
      return;
    setRemoving(r.id);
    const { error } = await supabase.from("creators").delete().eq("id", r.id);
    setRemoving(null);
    if (error) {
      toast.error(humanizePgError(error).message);
      return;
    }
    toast.success(`${r.name} removed from ${site}`);
    refresh();
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 overflow-x-hidden px-4 py-6 sm:py-8">
      <PageHeader
        title="Managed creators"
        description="Creators you represent — listed on every country site with per-country copy, always trending. Publicly they look like any other profile."
        actions={
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setWizardOpen(true)}
          >
            <Plus className="h-4 w-4" /> Add managed creator
          </button>
        }
      />

      {auditQ.isError && <QueryErrorCard onRetry={() => auditQ.refetch()} />}
      {(auditQ.data?.length ?? 0) > 0 && (
        <div className="card-base border-[var(--warning)]/40 p-4 shadow-[var(--shadow-1)]">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warning)]"
              aria-hidden
            />
            <div className="min-w-0 text-sm">
              <p className="font-medium text-foreground">
                Identical copy across countries
              </p>
              <p className="caption mt-0.5">
                Same text on multiple sites reads as duplicate content to search
                engines — exactly what per-country copy exists to avoid. Each
                affected row is flagged in the list below; this is where the
                text itself is quoted.
              </p>
              <ul className="mt-2 space-y-1">
                {auditQ.data!.map((a, i) => (
                  <li key={i} className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">
                      @{a.handle}
                    </span>{" "}
                    — {a.field} identical on {a.sites.join(", ")}:{" "}
                    <span className="italic">&ldquo;{a.sample}…&rdquo;</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {rowsQ.isError ? (
        <QueryErrorCard onRetry={() => rowsQ.refetch()} />
      ) : people.length === 0 && !rowsQ.isLoading ? (
        <div className="card-base p-8 text-center shadow-[var(--shadow-1)]">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary-soft)]">
            <Star className="h-5 w-5 text-primary" aria-hidden />
          </div>
          <p className="text-sm font-medium text-foreground">
            No managed creators yet
          </p>
          <p className="caption mx-auto mt-1 max-w-sm">
            Add a creator you represent and they&rsquo;ll be listed on every
            country site with the copy you write for each market.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {people.map((p) => (
            <PersonCard
              key={p.handle}
              person={p}
              duplicateIdx={duplicateIdx}
              onEditFull={setEditing}
              onRemove={removeFromCountry}
              removingId={removing}
              togglePendingId={
                toggle.isPending ? (toggle.variables?.id ?? null) : null
              }
              onPublishToggle={(r) =>
                toggle.mutate({
                  id: r.id,
                  field: "is_visible",
                  value: !r.is_visible,
                })
              }
              onCopySaved={applyCopy}
              onRefresh={refresh}
            />
          ))}
        </div>
      )}

      {wizardOpen && (
        <ManagedWizard
          onClose={() => setWizardOpen(false)}
          onDone={() => {
            setWizardOpen(false);
            refresh();
          }}
        />
      )}
      {dialog}
      {editing && (
        <CreatorForm
          row={editing}
          isNew={false}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            refresh();
          }}
        />
      )}
    </main>
  );
}
