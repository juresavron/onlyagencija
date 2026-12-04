import {
  MessageWorkflowPanel,
  type MessageWorkflow,
} from "@/components/admin/WorkflowPanels";
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Inbox, Mail, MailOpen, Trash2 } from "lucide-react";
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

export const Route = createFileRoute("/admin/messages")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } => ({
    filter: typeof s.filter === "string" ? s.filter : undefined,
  }),
  component: MessagesPage,
});

type Msg = MessageWorkflow & {
  id: string;
  site_id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  messenger: string;
  read: boolean;
  created_at: string;
};

function MessagesPage() {
  const qc = useQueryClient();
  const { isAdmin } = useAdminAuth();
  const { siteId, sites } = useSiteSwitcher();
  const { confirm, dialog: confirmDialog } = useConfirm();
  const [open, setOpen] = useState<Msg | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(Route.useSearch().filter ?? "active");
  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [siteId, query, filter]);

  const {
    data: result,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["admin-messages", siteId ?? "all", filter, query, page],
    enabled: isAdmin,
    queryFn: async () => {
      let q = supabase
        .from("contact_messages")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .order("id")
        .range(page * 25, page * 25 + 24);
      if (siteId) q = q.eq("site_id", siteId);
      if (filter === "unread") q = q.eq("read", false);
      else if (filter === "submissions") q = q.eq("kind", "submission");
      else if (filter === "archived") q = q.eq("workflow_status", "archived");
      else if (filter === "due")
        q = q
          .lte("follow_up_at", new Date().toISOString())
          .neq("workflow_status", "archived");
      else if (filter !== "all") q = q.neq("workflow_status", "archived");
      const needle = query
        .trim()
        .replace(/[^\p{L}\p{N}@ ._-]/gu, "")
        .slice(0, 100);
      if (needle)
        q = q.or(
          `name.ilike.%${needle}%,email.ilike.%${needle}%,subject.ilike.%${needle}%,message.ilike.%${needle}%`,
        );
      const { data, error, count } = await q;
      if (error) throw error;
      return { rows: data as Msg[], count: count ?? 0 };
    },
  });

  async function toggleRead(m: Msg) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ read: !m.read })
      .eq("id", m.id);
    if (error) {
      toast.error(error.message);
      return;
    }
    setOpen((o) => (o && o.id === m.id ? { ...o, read: !m.read } : o));
    qc.invalidateQueries({ queryKey: ["admin-messages"] });
    qc.invalidateQueries({ queryKey: ["admin-messages-unread"] });
    qc.invalidateQueries({ queryKey: ["admin-overview"] });
  }
  async function remove(id: string) {
    const ok = await confirm({
      title: "Delete this message?",
      description: "This can't be undone.",
      confirmLabel: "Delete",
      destructive: true,
    });
    if (!ok) return;
    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);
    if (error) toast.error(error.message);
    else toast.success("Message deleted");
    qc.invalidateQueries({ queryKey: ["admin-messages"] });
    qc.invalidateQueries({ queryKey: ["admin-messages-unread"] });
    qc.invalidateQueries({ queryKey: ["admin-overview"] });
    setOpen(null);
  }
  function openMsg(m: Msg) {
    setOpen(m);
  }

  const visible = result?.rows ?? [];
  const unreadQ = useQuery({
    queryKey: ["admin-messages-unread", siteId],
    queryFn: async () => {
      let q = supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .eq("read", false)
        .neq("workflow_status", "archived");
      if (siteId) q = q.eq("site_id", siteId);
      const { count, error } = await q;
      if (error) throw error;
      return count ?? 0;
    },
  });
  const unread = unreadQ.data ?? 0;
  const showAllSites = !siteId;
  const siteName = (id: string) => sites.find((s) => s.id === id)?.name ?? id;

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
              Messages
              {unread > 0 && (
                <span className="stat rounded-full bg-primary px-2 py-0.5 align-middle text-xs font-semibold text-primary-foreground">
                  {unread}
                </span>
              )}
            </span>
          }
          description={
            siteId
              ? `Contact messages for ${siteName(siteId)}.`
              : "Contact messages across all sites."
          }
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          className="input sm:max-w-sm"
          type="search"
          aria-label="Search messages"
          placeholder="Search name, email or message"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="input w-auto"
          aria-label="Filter messages"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {["active", "unread", "submissions", "due", "archived", "all"].map(
            (f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ),
          )}
        </select>
      </div>
      <div className="flex items-center justify-between gap-3 text-sm">
        <span>
          {result?.count ?? 0} matching messages · page {page + 1}
        </span>
        <div className="flex gap-2">
          <button
            className="btn btn-secondary btn-sm"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <button
            className="btn btn-secondary btn-sm"
            disabled={(page + 1) * 25 >= (result?.count ?? 0)}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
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
          <div className="h3 mt-4">No messages</div>
          <p className="caption mt-1">
            New contact messages will show up here.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile card list */}
          <div className="space-y-2.5 md:hidden">
            {visible.map((m) => (
              <div
                key={m.id}
                onClick={() => openMsg(m)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.target !== e.currentTarget) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openMsg(m);
                  }
                }}
                className={`card-base card-hover flex cursor-pointer items-start gap-3 p-3 shadow-[var(--shadow-1)] ${!m.read ? "border-l-2 border-l-primary" : ""}`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${m.read ? "bg-transparent" : "bg-primary"}`}
                  aria-label={m.read ? undefined : "Unread"}
                />
                <div className="min-w-0 flex-1">
                  <div
                    className={`flex items-center gap-1.5 text-sm text-foreground ${!m.read ? "font-bold" : "font-medium"}`}
                  >
                    <span className="truncate">{m.name}</span>
                    {showAllSites && (
                      <span
                        title={siteName(m.site_id)}
                        className="tag shrink-0"
                      >
                        {m.site_id}
                      </span>
                    )}
                  </div>
                  <div
                    className={`truncate text-sm text-foreground ${!m.read ? "font-semibold" : ""}`}
                  >
                    {m.subject || "(no subject)"}
                  </div>
                  <div className="caption stat mt-0.5 text-[11px]">
                    {fmtListDate(m.created_at)}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    remove(m.id);
                  }}
                  aria-label="Delete message"
                  className="-my-1 -mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive/10"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>

          {/* Desktop table */}
          <div className="card-base hidden overflow-hidden shadow-[var(--shadow-1)] md:block">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="microlabel border-b border-border bg-muted/40 text-left">
                  <tr>
                    <th className="w-8 px-4 py-3"></th>
                    <th className="px-4 py-3">Sender</th>
                    <th className="px-4 py-3">Subject</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((m) => (
                    <tr
                      key={m.id}
                      onClick={() => openMsg(m)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.target !== e.currentTarget) return;
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openMsg(m);
                        }
                      }}
                      className={`cursor-pointer border-b border-border/60 transition-colors last:border-b-0 hover:bg-muted/30 ${!m.read ? "border-l-2 border-l-primary" : ""}`}
                    >
                      <td className="px-4 py-3">
                        {m.read ? (
                          <MailOpen className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <Mail className="h-4 w-4 text-primary" />
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div
                          className={`flex items-center gap-1.5 text-foreground ${!m.read ? "font-bold" : "font-medium"}`}
                        >
                          <span className="truncate">{m.name}</span>
                          {showAllSites && (
                            <span
                              title={siteName(m.site_id)}
                              className="tag shrink-0"
                            >
                              {m.site_id}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {m.email}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div
                          className={`truncate text-foreground ${!m.read ? "font-semibold" : ""}`}
                        >
                          {m.subject || "(no subject)"}
                        </div>
                        <div className="truncate text-xs text-muted-foreground">
                          {m.message.slice(0, 80)}
                        </div>
                      </td>
                      <td className="stat px-4 py-3 whitespace-nowrap text-xs text-muted-foreground">
                        {fmtListDate(m.created_at)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            remove(m.id);
                          }}
                          aria-label="Delete message"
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
        </>
      )}

      {open && (
        <Dialog open onOpenChange={(o) => !o && setOpen(null)}>
          <DialogContent className="max-h-[90dvh] max-w-2xl gap-0 overflow-y-auto p-0">
            <DialogHeader className="border-b border-border bg-card px-6 py-4 pr-12 text-left">
              <DialogTitle className="h3">
                {open.subject || "(no subject)"}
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
              {/* Labelled, and on its own line. Unlabelled after the e-mail it
                  read as one more handle beside the Instagram/TikTok ones a
                  profile submission lists in its body, so a submission that DID
                  carry a messenger looked like one that had never been asked
                  for it. Only rows predating the field are empty — every public
                  form requires one now — so it stays conditional rather than
                  printing a label with nothing after it. */}
              {open.messenger && (
                <div className="caption">
                  WhatsApp / Telegram:{" "}
                  <span className="font-medium text-foreground">
                    {open.messenger}
                  </span>
                </div>
              )}
              <div className="caption stat text-xs">
                {new Date(open.created_at).toLocaleString("en-GB")}
              </div>
            </DialogHeader>
            <div className="max-h-[50vh] overflow-y-auto whitespace-pre-wrap px-6 py-5 text-sm leading-relaxed text-foreground">
              {open.message}
            </div>
            <MessageWorkflowPanel
              key={open.id}
              message={open}
              onSaved={() => {
                qc.invalidateQueries({ queryKey: ["admin-messages"] });
                qc.invalidateQueries({ queryKey: ["admin-messages-unread"] });
                qc.invalidateQueries({ queryKey: ["admin-overview"] });
                setOpen(null);
              }}
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-6 py-4">
              <button
                onClick={() => toggleRead(open)}
                className="btn btn-ghost btn-sm"
              >
                {open.read ? (
                  <>
                    <Mail className="h-3.5 w-3.5" /> Mark unread
                  </>
                ) : (
                  <>
                    <MailOpen className="h-3.5 w-3.5" /> Mark as read
                  </>
                )}
              </button>
              <div className="flex gap-2">
                <a
                  href={`mailto:${open.email}?subject=Re: ${encodeURIComponent(open.subject || "your message")}`}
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
