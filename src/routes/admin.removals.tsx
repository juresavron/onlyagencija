import {
  RemovalWorkflowPanel,
  type RemovalWorkflow,
} from "@/components/admin/WorkflowPanels";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import {
  Inbox,
  UserX,
  Flag,
  CheckCircle2,
  Circle,
  Trash2,
  ExternalLink,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { useConfirm } from "@/hooks/useConfirm";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";

export const Route = createFileRoute("/admin/removals")({
  component: RemovalsPage,
});

type Removal = RemovalWorkflow & {
  id: string;
  site_id: string;
  name: string;
  email: string;
  profile_url: string;
  message: string;
  /** 'removal' = owner takedown; 'report' = wrong/infringing profile info. */
  kind: "removal" | "report";
  handled: boolean;
  created_at: string;
};

function RemovalsPage() {
  const qc = useQueryClient();
  const { isAdmin } = useAdminAuth();
  const { siteId, sites } = useSiteSwitcher();
  const { confirm, dialog: confirmDialog } = useConfirm();
  const [open, setOpen] = useState<Removal | null>(null);
  const [filter, setFilter] = useState("pending");

  const {
    data: list,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-removals", siteId ?? "all"],
    enabled: isAdmin,
    queryFn: async () => {
      let q = supabase
        .from("removal_requests")
        .select("*")
        .order("created_at", { ascending: false });
      if (siteId) q = q.eq("site_id", siteId);
      const { data, error } = await q;
      if (error) throw error;
      return data as Removal[];
    },
  });

  async function setHandled(r: Removal, handled: boolean) {
    if (handled) {
      setOpen(r);
      return;
    }
    const { error } = await supabase
      .from("removal_requests")
      .update({ handled })
      .eq("id", r.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    setOpen((o) => (o && o.id === r.id ? { ...o, handled } : o));
    qc.invalidateQueries({ queryKey: ["admin-removals"] });
    toast.success(handled ? "Marked as handled" : "Reopened");
  }
  async function remove(id: string) {
    const ok = await confirm({
      title: "Delete this removal request?",
      description: "This can't be undone.",
      confirmLabel: "Delete",
      destructive: true,
    });
    if (!ok) return;
    const { error } = await supabase
      .from("removal_requests")
      .delete()
      .eq("id", id);
    if (error) toast.error(error.message);
    else toast.success("Request deleted");
    qc.invalidateQueries({ queryKey: ["admin-removals"] });
    setOpen(null);
  }

  const visible = (list ?? []).filter(
    (r) => filter === "all" || (filter === "pending" ? !r.handled : r.handled),
  );
  const pending = (list ?? []).filter((r) => !r.handled).length;
  const showAllSites = !siteId;
  const siteName = (id: string) => sites.find((s) => s.id === id)?.name ?? id;
  const perSite = showAllSites
    ? [
        ...(list ?? []).reduce((m, r) => {
          m.set(r.site_id, (m.get(r.site_id) ?? 0) + 1);
          return m;
        }, new Map<string, number>()),
      ]
    : [];

  const fmtListDate = (iso: string) =>
    new Date(iso).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:py-8">
      <div className="space-y-3">
        <PageHeader
          title={
            <span className="inline-flex items-center gap-2">
              Removals &amp; reports
              {pending > 0 && (
                <span className="stat rounded-full bg-primary px-2 py-0.5 align-middle text-xs font-semibold text-primary-foreground">
                  {pending}
                </span>
              )}
            </span>
          }
          description={
            siteId
              ? `Profile takedown requests and reports for ${siteName(siteId)}.`
              : "Profile takedown requests and reports across all sites."
          }
        />
        {perSite.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {perSite.map(([sid, count]) => (
              <span
                key={sid}
                className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
              >
                {siteName(sid)}
                <span className="stat font-semibold text-foreground">
                  {count}
                </span>
              </span>
            ))}
          </div>
        )}
      </div>

      <select
        className="input w-auto"
        aria-label="Filter requests"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="pending">Pending</option>
        <option value="resolved">Resolved</option>
        <option value="all">All requests</option>
      </select>
      {isError ? (
        <QueryErrorCard onRetry={() => refetch()} />
      ) : isLoading ? (
        <div className="card-base overflow-hidden shadow-[var(--shadow-1)]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 border-b border-border/60 px-5 py-4 last:border-b-0"
            >
              <div className="shimmer h-2 w-2 shrink-0 rounded-full" />
              <div className="flex-1 space-y-1.5">
                <div className="shimmer h-3.5 w-40 rounded" />
                <div className="shimmer h-3 w-56 rounded" />
              </div>
              <div className="shimmer h-3 w-16 rounded" />
            </div>
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="card-base p-10 text-center shadow-[var(--shadow-1)] md:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)] text-primary">
            <Inbox className="h-6 w-6" />
          </div>
          <div className="h3 mt-4">No requests</div>
          <p className="caption mt-1">
            Takedown requests and profile reports submitted from profiles show
            up here.
          </p>
        </div>
      ) : (
        <div className="card-base overflow-hidden shadow-[var(--shadow-1)]">
          <div className="divide-y divide-border md:hidden">
            {visible.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setOpen(r)}
                className="block w-full space-y-2 p-4 text-left"
              >
                <span className="flex items-center justify-between gap-2">
                  <strong className="truncate">{r.name}</strong>
                  <span className="tag">
                    {r.handled ? "Resolved" : "Pending"}
                  </span>
                </span>
                <span className="block break-all text-sm">{r.profile_url}</span>
                <span className="caption block">
                  {r.kind} · {siteName(r.site_id)} · {fmtListDate(r.created_at)}
                </span>
              </button>
            ))}
          </div>
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-sm">
              <thead className="microlabel border-b border-border bg-muted/40 text-left">
                <tr>
                  <th className="w-8 px-4 py-3"></th>
                  <th className="px-4 py-3">Requester</th>
                  <th className="px-4 py-3">Profile</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {visible.map((r) => (
                  <tr
                    key={r.id}
                    onClick={() => setOpen(r)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.target !== e.currentTarget) return;
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setOpen(r);
                      }
                    }}
                    className={`cursor-pointer border-b border-border/60 transition-colors last:border-b-0 hover:bg-muted/30 ${!r.handled ? "border-l-2 border-l-primary" : ""}`}
                  >
                    <td className="px-4 py-3">
                      {r.handled ? (
                        <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
                      ) : (
                        <Circle className="h-4 w-4 text-primary" />
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <div
                        className={`flex items-center gap-1.5 text-foreground ${!r.handled ? "font-bold" : "font-medium"}`}
                      >
                        <span className="truncate">{r.name}</span>
                        <span
                          className={`tag shrink-0 ${r.kind === "report" ? "bg-[var(--warning-soft)] text-[var(--warning-foreground)]" : ""}`}
                        >
                          {r.kind === "report" ? "Report" : "Removal"}
                        </span>
                        {showAllSites && (
                          <span
                            title={siteName(r.site_id)}
                            className="tag shrink-0"
                          >
                            {r.site_id}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {r.email}
                      </div>
                    </td>
                    <td className="max-w-[22rem] px-4 py-3">
                      <div className="truncate text-xs text-muted-foreground">
                        {r.profile_url}
                      </div>
                    </td>
                    <td className="stat px-4 py-3 whitespace-nowrap text-xs text-muted-foreground">
                      {fmtListDate(r.created_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          remove(r.id);
                        }}
                        aria-label="Delete request"
                        className="inline-flex h-8 w-8 items-center justify-center rounded text-destructive transition-colors hover:bg-destructive/10 pointer-coarse:min-h-11 pointer-coarse:min-w-11"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {open && (
        <Dialog open onOpenChange={(o) => !o && setOpen(null)}>
          <DialogContent className="max-h-[90dvh] max-w-2xl gap-0 overflow-y-auto p-0">
            <DialogHeader className="border-b border-border bg-card px-6 py-4 pr-12 text-left">
              <DialogTitle className="h3 inline-flex items-center gap-2">
                {open.kind === "report" ? (
                  <>
                    <Flag className="h-4 w-4 text-primary" /> Profile report
                  </>
                ) : (
                  <>
                    <UserX className="h-4 w-4 text-primary" /> Removal request
                  </>
                )}
              </DialogTitle>
              <DialogDescription className="caption">
                From{" "}
                <span className="font-medium text-foreground">{open.name}</span>{" "}
                ·{" "}
                <a
                  href={`mailto:${open.email}`}
                  className="text-primary hover:underline"
                >
                  {open.email}
                </a>
              </DialogDescription>
              <div className="caption stat text-xs">
                {new Date(open.created_at).toLocaleString("en-GB")}
              </div>
            </DialogHeader>
            <div className="space-y-4 px-6 py-5 text-sm leading-relaxed text-foreground">
              <div>
                <div className="microlabel text-muted-foreground">Profile</div>
                <a
                  href={open.profile_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 break-all text-primary hover:underline"
                >
                  {open.profile_url}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </div>
              {open.message && (
                <div>
                  <div className="microlabel text-muted-foreground">
                    Message
                  </div>
                  <p className="mt-1 whitespace-pre-wrap">{open.message}</p>
                </div>
              )}
            </div>
            <RemovalWorkflowPanel
              key={open.id}
              request={open}
              onSaved={() => {
                qc.invalidateQueries({ queryKey: ["admin-removals"] });
                qc.invalidateQueries({ queryKey: ["admin-creators"] });
                setOpen(null);
              }}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-6 py-4">
              <button
                onClick={() => setHandled(open, !open.handled)}
                className="btn btn-ghost btn-sm"
              >
                {open.handled ? (
                  <>
                    <Circle className="h-3.5 w-3.5" /> Reopen
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" /> Review resolution
                  </>
                )}
              </button>
              <div className="flex gap-2">
                <a
                  href={`mailto:${open.email}?subject=Re: ${open.kind === "report" ? "profile report" : "profile removal"}`}
                  className="btn btn-primary btn-sm"
                >
                  Reply by email
                </a>
                <button
                  onClick={() => remove(open.id)}
                  className="btn btn-ghost btn-sm text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
      {confirmDialog}
    </main>
  );
}
