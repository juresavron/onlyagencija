import { PromotionFulfilment } from "@/components/admin/WorkflowPanels";
import { workflowRpc } from "@/lib/admin/workflows";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowRight,
  Banknote,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Inbox,
  Mail,
  Megaphone,
  Search,
  UserRound,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { StatCard } from "@/components/admin/StatCard";
import { copyLink } from "@/lib/clipboard";
import { formatPrice } from "@/lib/format";
import {
  ORDER_STATUSES,
  flagOrders,
  formatEur,
  handleUrl,
  hasIntake,
  invoiceMailto,
  matchesQuery,
  nextStatus,
  orderRef,
  orderTotals,
  packageLabel,
  profileSummary,
  relativeTime,
  splitHandles,
} from "@/lib/admin/orders";

export const Route = createFileRoute("/admin/orders")({
  validateSearch: (s: Record<string, unknown>): { filter?: string } => ({
    filter: typeof s.filter === "string" ? s.filter : undefined,
  }),
  component: OrdersPage,
});

type Order = {
  id: string;
  site_id: string;
  buyer_type: string;
  package: string;
  price_eur: number;
  name: string;
  email: string;
  messenger: string;
  handle: string;
  message: string;
  status: string;
  created_at: string;
  // Profile intake — collected by the funnel's profile step so the creator
  // can be built the day payment lands. Empty on agency and legacy orders.
  profile_name: string;
  age: number | null;
  placement_url?: string | null;
  starts_at?: string | null;
  ends_at?: string | null;
  fulfilment_notes?: string;
  city: string;
  bio: string;
  photo_url: string;
  cover_url: string;
  instagram: string;
  tiktok: string;
  telegram: string;
  twitter: string;
  languages: string[];
  categories: string[];
  price_usd: number | null;
  free_trial: boolean;
  subscribers: string;
  likes: string;
  posts: string;
  media_count: string;
  joined: string;
};

/**
 * Promotion orders from the /advertise funnel. v1 is invoice-based, so this
 * list IS the payment workflow: new → you email payment instructions →
 * invoiced → money arrives → paid → you flip the placement switches
 * (managed/featured, subscriber card, copy) → live. The status dropdown is
 * the whole state machine on purpose — no automation to fight while the
 * volume is single-digit.
 *
 * Because it is the workflow and not a report, the row has to carry every
 * fact needed to act on it without opening anything else: the quotable order
 * reference, which site and package was bought at what price, the buyer and
 * their profiles as real links, and a duplicate warning when the same person
 * pushed the funnel through twice — two identical rows invoiced twice is a
 * chargeback, and the funnel has no client-side guard against a double submit.
 */
const STATUS_TONE: Record<string, string> = {
  new: "bg-[var(--warning)]/10 text-[var(--warning)] ring-[var(--warning)]/30",
  invoiced: "bg-sky-500/10 text-sky-700 dark:text-sky-300 ring-sky-500/30",
  paid: "bg-primary/10 text-primary ring-primary/30",
  live: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/30",
  cancelled: "bg-muted text-muted-foreground ring-border",
};

type Filter = "all" | "expired" | (typeof ORDER_STATUSES)[number];
const FILTERS: readonly Filter[] = ["all", ...ORDER_STATUSES, "expired"];

function OrdersPage() {
  const { isAdmin } = useAdminAuth();
  const { siteId, sites } = useSiteSwitcher();
  const qc = useQueryClient();
  const [filter, setFilter] = useState<Filter>(
    Route.useSearch().filter === "expired" ? "expired" : "all",
  );
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  useEffect(() => setPage(0), [siteId, filter, query]);
  // Ids mid-update, so a slow round trip cannot be double-submitted.
  const [saving, setSaving] = useState<Set<string>>(new Set());

  const ordersQ = useQuery({
    queryKey: ["admin-orders", siteId ?? "all", filter, query, page],
    enabled: isAdmin,
    queryFn: async () => {
      let q = supabase
        .from("promo_orders")
        .select("*", { count: "exact" })
        .order("created_at", { ascending: false })
        .order("id")
        .range(page * 25, page * 25 + 24);
      if (siteId) q = q.eq("site_id", siteId);
      if (filter === "expired")
        q = q.eq("status", "live").lte("ends_at", new Date().toISOString());
      else if (filter !== "all") q = q.eq("status", filter);
      const needle = query
        .trim()
        .replace(/[^\p{L}\p{N}@ ._-]/gu, "")
        .slice(0, 100);
      const ref = query.trim().replace(/^#/, "");
      if (/^[a-f0-9]{8}$/i.test(ref))
        q = q
          .gte("id", `${ref}-0000-0000-0000-000000000000`)
          .lte("id", `${ref}-ffff-ffff-ffff-ffffffffffff`);
      else if (needle)
        q = q.or(
          `name.ilike.%${needle}%,email.ilike.%${needle}%,handle.ilike.%${needle}%,message.ilike.%${needle}%`,
        );
      const { data, error, count } = await q;
      if (error) throw error;
      return { rows: (data ?? []) as Order[], count: count ?? 0 };
    },
  });

  const totalsQ = useQuery({
    queryKey: ["admin-order-totals", siteId],
    enabled: isAdmin,
    queryFn: () =>
      workflowRpc<Array<{ status: string; orders: number; amount: number }>>(
        "admin_order_totals",
        { _site_id: siteId },
      ),
  });
  const totals = useMemo(() => {
    const totals = orderTotals([]);
    for (const row of totalsQ.data ?? []) {
      if (!(row.status in totals.counts)) continue;
      const key = row.status as keyof typeof totals.counts;
      totals.counts[key] = Number(row.orders);
      totals.eur[key] = Number(row.amount);
      totals.total += Number(row.orders);
    }
    totals.collectedEur = totals.eur.paid + totals.eur.live;
    totals.liveEur = totals.eur.live;
    totals.pipelineEur = totals.eur.new + totals.eur.invoiced;
    return totals;
  }, [totalsQ.data]);
  const visible = ordersQ.data?.rows ?? [];
  const flagsQ = useQuery({
    queryKey: ["admin-order-flags", visible.map((o) => o.id).join(",")],
    enabled: visible.length > 0,
    queryFn: () =>
      workflowRpc<
        Array<{
          id: string;
          sequence: number;
          email_orders: number;
          duplicates: number;
        }>
      >("admin_order_flags", { _ids: visible.map((o) => o.id) }),
  });
  const flags = new Map(
    (flagsQ.data ?? []).map((row) => [
      row.id,
      {
        sequence: Number(row.sequence),
        emailOrders: Number(row.email_orders),
        duplicates: Number(row.duplicates),
        duplicate: Number(row.duplicates) > 1,
      },
    ]),
  );
  const reload = () => {
    qc.invalidateQueries({ queryKey: ["admin-orders"] });
    qc.invalidateQueries({ queryKey: ["admin-order-totals"] });
  };

  const site = (id: string) => sites.find((s) => s.id === id);
  const siteName = (id: string) => site(id)?.name ?? id.toUpperCase();
  const open = totals.counts.new + totals.counts.invoiced;

  async function setStatus(o: Order, status: string) {
    if (status === "live") {
      toast.info(
        "Use Record live placement below to confirm delivery and dates.",
      );
      return;
    }
    if (saving.has(o.id)) return;
    setSaving((s) => new Set(s).add(o.id));
    const { error } = await supabase
      .from("promo_orders")
      .update({ status })
      .eq("id", o.id);
    setSaving((s) => {
      const next = new Set(s);
      next.delete(o.id);
      return next;
    });
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success(`#${orderRef(o.id)} · ${o.name} → ${status}`);
    reload();
  }

  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:py-8">
      <PageHeader
        title={
          <span className="inline-flex items-center gap-2">
            Promotion orders
            {open > 0 && (
              <span className="stat rounded-full bg-primary px-2 py-0.5 align-middle text-xs font-semibold text-primary-foreground">
                {open}
              </span>
            )}
          </span>
        }
        description={
          siteId
            ? `Orders from the /advertise funnel on ${siteName(siteId)}. new → invoiced → paid → live; cancelled ends the line.`
            : "Orders from the /advertise funnel, all sites. new → invoiced → paid → live; cancelled ends the line."
        }
      />

      {ordersQ.isError || totalsQ.isError ? (
        <QueryErrorCard
          label="Could not load orders"
          onRetry={() => {
            ordersQ.refetch();
            totalsQ.refetch();
          }}
        />
      ) : ordersQ.isLoading || totalsQ.isLoading ? (
        <ul className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <li key={i} className="card-base space-y-3 p-4">
              <div className="shimmer h-4 w-56 rounded" />
              <div className="shimmer h-3 w-72 rounded" />
              <div className="shimmer h-3 w-40 rounded" />
            </li>
          ))}
        </ul>
      ) : totals.total === 0 ? (
        <div className="card-base p-10 text-center shadow-[var(--shadow-1)] md:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)] text-primary">
            <Inbox className="h-6 w-6" />
          </div>
          <div className="h3 mt-4">No orders yet</div>
          <p className="caption mt-1">
            They'll appear the moment someone completes the funnel.
          </p>
        </div>
      ) : (
        <>
          {/* Where the money actually is. Pipeline is what still needs an
              invoice or a payment chase; collected is what landed. */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              icon={FileText}
              label="To invoice"
              value={totals.counts.new}
              hint={formatEur(totals.eur.new)}
              tone="warning"
            />
            <StatCard
              icon={Banknote}
              label="Awaiting payment"
              value={totals.counts.invoiced}
              hint={formatEur(totals.eur.invoiced)}
              tone="primary"
            />
            <StatCard
              icon={Check}
              label="Collected"
              value={formatEur(totals.collectedEur)}
              hint={`${totals.counts.paid + totals.counts.live} orders`}
              tone="success"
            />
            <StatCard
              icon={Megaphone}
              label="Live placements"
              value={totals.counts.live}
              hint={formatEur(totals.liveEur)}
              tone="success"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-1.5">
              {FILTERS.map((f) => {
                const count =
                  f === "all"
                    ? totals.total
                    : f === "expired"
                      ? Number(
                          totalsQ.data?.find((r) => r.status === "expired")
                            ?.orders ?? 0,
                        )
                      : totals.counts[f];
                const active = filter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={active}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/70"
                    }`}
                  >
                    {f === "all"
                      ? "All"
                      : f === "live"
                        ? "Delivered"
                        : f === "expired"
                          ? "Period ended"
                          : f}
                    <span
                      className={`stat font-semibold ${active ? "" : "text-foreground"}`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="relative sm:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Name, email, profile or #ref…"
                aria-label="Search orders"
                className="input h-9 w-full pl-9"
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <span>
              {ordersQ.data?.count ?? 0} matching orders · page {page + 1}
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
                disabled={(page + 1) * 25 >= (ordersQ.data?.count ?? 0)}
                onClick={() => setPage((p) => p + 1)}
              >
                Next
              </button>
            </div>
          </div>
          {flagsQ.isError && (
            <p role="alert" className="caption">
              Duplicate check unavailable.{" "}
              <button className="underline" onClick={() => flagsQ.refetch()}>
                Retry before invoicing
              </button>
            </p>
          )}
          {visible.length === 0 ? (
            <div className="card-base p-10 text-center text-muted-foreground">
              No orders match this filter.
            </div>
          ) : (
            <ul className="space-y-3">
              {visible.map((o) => {
                const f = flags.get(o.id);
                const ref = orderRef(o.id);
                const next = nextStatus(o.status);
                const s = site(o.site_id);
                const price = formatEur(Number(o.price_eur));
                const handles = splitHandles(o.handle);
                const busy = saving.has(o.id);
                return (
                  <li
                    key={o.id}
                    className="card-base overflow-hidden shadow-[var(--shadow-1)]"
                  >
                    <div className="flex flex-wrap items-start gap-x-4 gap-y-3 p-4">
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${STATUS_TONE[o.status] ?? STATUS_TONE.cancelled}`}
                          >
                            {o.status === "live" &&
                            o.ends_at &&
                            +new Date(o.ends_at) < Date.now()
                              ? "Period ended"
                              : o.status}
                          </span>
                          <span className="font-semibold">{o.name}</span>
                          <span className="tag shrink-0">
                            {o.buyer_type === "agency" ? "Agency" : "Solo"}
                          </span>
                          {/* Which site was sold is only news when the
                              switcher is showing more than one. */}
                          {!siteId && (
                            <span
                              className="tag shrink-0"
                              title={s?.domain ?? o.site_id}
                            >
                              {siteName(o.site_id)}
                            </span>
                          )}
                          {f && f.emailOrders > 1 && !f.duplicate && (
                            <span
                              className="tag shrink-0"
                              title={`${f.emailOrders} orders from ${o.email}`}
                            >
                              Repeat {f.sequence}/{f.emailOrders}
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">
                            {packageLabel(o.package)}
                          </span>
                          <span aria-hidden>·</span>
                          <span className="stat font-semibold text-foreground">
                            {/* Agency scope is custom — the funnel quoted a
                                starting price, so the row must not read as a
                                fixed total. */}
                            {o.buyer_type === "agency"
                              ? `from ${price}`
                              : price}
                          </span>
                          <span aria-hidden>·</span>
                          <button
                            type="button"
                            onClick={() =>
                              copyLink(ref, `Order reference #${ref} copied`)
                            }
                            title="Copy order reference"
                            className="stat inline-flex items-center gap-1 rounded px-1 py-0.5 font-medium transition-colors hover:bg-muted hover:text-foreground"
                          >
                            #{ref}
                            <Copy className="h-3 w-3" aria-hidden />
                          </button>
                          <span aria-hidden>·</span>
                          <time
                            dateTime={o.created_at}
                            title={new Date(o.created_at).toLocaleString(
                              "en-GB",
                            )}
                            className="stat"
                          >
                            {relativeTime(o.created_at)}
                          </time>
                          <span className="stat text-xs text-muted-foreground/70">
                            {new Date(o.created_at).toLocaleDateString(
                              "en-GB",
                              {
                                day: "numeric",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {next && next !== "live" && (
                          <button
                            type="button"
                            onClick={() => setStatus(o, next)}
                            disabled={busy}
                            className="btn btn-primary btn-sm"
                          >
                            Mark {next}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <select
                          value={
                            o.status === "live" &&
                            o.ends_at &&
                            +new Date(o.ends_at) < Date.now()
                              ? "Period ended"
                              : o.status
                          }
                          onChange={(e) => setStatus(o, e.target.value)}
                          disabled={busy}
                          aria-label={`Status for order #${ref} from ${o.name}`}
                          className="input h-8 w-auto px-2 py-1 text-sm"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              disabled={st === "live" && o.status !== "live"}
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {f?.duplicate && (
                      <p className="flex items-start gap-2 border-t border-[var(--warning)]/30 bg-[var(--warning-soft)] px-4 py-2 text-xs text-[var(--warning-foreground)]">
                        <AlertTriangle
                          className="mt-px h-3.5 w-3.5 shrink-0"
                          aria-hidden
                        />
                        <span>
                          Possible duplicate — {o.email} placed {f.duplicates}{" "}
                          {packageLabel(o.package)} orders within the hour.
                          Review the orders before invoicing or cancelling.
                        </span>
                      </p>
                    )}

                    <dl className="grid gap-x-6 gap-y-2 border-t border-border/60 bg-muted/20 px-4 py-3 text-sm sm:grid-cols-2">
                      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                        <dt className="text-muted-foreground">Email</dt>
                        <dd className="flex min-w-0 items-center gap-1.5">
                          <a
                            href={`mailto:${o.email}`}
                            className="truncate text-primary hover:underline"
                          >
                            {o.email}
                          </a>
                          <button
                            type="button"
                            onClick={() =>
                              copyLink(o.email, "Email address copied")
                            }
                            aria-label={`Copy ${o.email}`}
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                        </dd>
                      </div>

                      {/* The buyer's own contact channel, not the profile's
                          Telegram social below — this is who to chase about an
                          invoice. Empty only on orders placed before the field
                          existed; the funnel rejects an unreachable value, so a
                          new order can never land here blank. Copyable for the
                          same reason the email is: the next step is pasting it
                          into WhatsApp or Telegram. */}
                      {o.messenger && (
                        <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                          <dt className="shrink-0 text-muted-foreground">
                            WhatsApp/Telegram
                          </dt>
                          <dd className="flex min-w-0 items-center gap-1.5">
                            <span className="truncate">{o.messenger}</span>
                            <button
                              type="button"
                              onClick={() =>
                                copyLink(
                                  o.messenger,
                                  "Messenger contact copied",
                                )
                              }
                              aria-label={`Copy ${o.messenger}`}
                              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                          </dd>
                        </div>
                      )}

                      <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                        <dt className="shrink-0 text-muted-foreground">
                          Profile(s)
                        </dt>
                        <dd className="flex min-w-0 flex-wrap items-center gap-1.5">
                          {handles.length === 0 ? (
                            <span className="text-muted-foreground">—</span>
                          ) : (
                            handles.map((h) => {
                              const url = handleUrl(h);
                              return url ? (
                                <a
                                  key={h}
                                  href={url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex max-w-full items-center gap-1 rounded bg-muted px-1.5 py-0.5 text-xs text-primary transition-colors hover:bg-muted/70"
                                >
                                  <span className="truncate">{h}</span>
                                  <ExternalLink
                                    className="h-3 w-3 shrink-0"
                                    aria-hidden
                                  />
                                </a>
                              ) : (
                                <span
                                  key={h}
                                  className="rounded bg-muted px-1.5 py-0.5 text-xs"
                                >
                                  {h}
                                </span>
                              );
                            })
                          )}
                        </dd>
                      </div>

                      {o.message && (
                        <div className="flex gap-2 sm:col-span-2">
                          <dt className="shrink-0 text-muted-foreground">
                            Notes
                          </dt>
                          <dd className="whitespace-pre-wrap">{o.message}</dd>
                        </div>
                      )}

                      <div className="sm:col-span-2">
                        <a
                          href={invoiceMailto(o, {
                            name: s?.name,
                            domain: s?.domain,
                          })}
                          className="btn btn-secondary btn-sm"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          {o.status === "new"
                            ? "Email payment details"
                            : "Email buyer"}
                        </a>
                      </div>
                    </dl>

                    {hasIntake(o) && <IntakePanel o={o} />}
                    {o.status === "paid" && (
                      <PromotionFulfilment orderId={o.id} onSaved={reload} />
                    )}
                    {o.placement_url && (
                      <div className="border-t border-border p-4 text-sm">
                        <a
                          href={o.placement_url}
                          target="_blank"
                          rel="noreferrer"
                          className="underline"
                        >
                          View placement
                        </a>
                        <p>
                          {o.starts_at &&
                            new Date(o.starts_at).toLocaleDateString()}{" "}
                          –{" "}
                          {o.ends_at &&
                            new Date(o.ends_at).toLocaleDateString()}
                          {o.ends_at && +new Date(o.ends_at) < Date.now()
                            ? " · Period ended — review renewal or removal"
                            : ""}
                        </p>
                        <p className="caption">{o.fulfilment_notes}</p>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </main>
  );
}

/** One labelled fact, dropped entirely when there is nothing to show. */
function Fact({ label, value }: { label: string; value: ReactNode }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div className="min-w-0">
      <dt className="microlabel">{label}</dt>
      <dd className="truncate text-sm text-foreground">{value}</dd>
    </div>
  );
}

/**
 * The profile the buyer filled in at order time — photos already cropped to
 * the creator aspect and encoded as webp, plus every field public.creators
 * asks for. The whole point is that the day payment lands, building the
 * creator is transcription and not a conversation, so the panel shows the
 * facts AND hands over one pasteable block of them.
 */
function IntakePanel({ o }: { o: Order }) {
  const socials = (
    [
      ["Instagram", o.instagram, (h: string) => `https://instagram.com/${h}`],
      ["TikTok", o.tiktok, (h: string) => `https://tiktok.com/@${h}`],
      ["Telegram", o.telegram, (h: string) => `https://t.me/${h}`],
      ["X", o.twitter, (h: string) => `https://x.com/${h}`],
    ] as const
  ).filter(([, handle]) => handle);

  return (
    <section className="border-t border-border/60 px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="microlabel flex items-center gap-1.5">
          <UserRound className="h-3.5 w-3.5" aria-hidden /> Profile intake
        </h3>
        <button
          type="button"
          onClick={() => copyLink(profileSummary(o), "Profile details copied")}
          className="btn btn-ghost btn-sm"
        >
          <Copy className="h-3.5 w-3.5" /> Copy all fields
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-start gap-4">
        {/* Thumbnails link out at full size — the operator checks the crop
            before it becomes the profile. */}
        {o.photo_url && (
          <a
            href={o.photo_url}
            target="_blank"
            rel="noreferrer"
            title="Profile photo"
            className="img-frame block h-28 w-[5.6rem] shrink-0 overflow-hidden rounded-lg border border-border bg-muted"
          >
            <img
              src={o.photo_url}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </a>
        )}
        {o.cover_url && (
          <a
            href={o.cover_url}
            target="_blank"
            rel="noreferrer"
            title="Cover photo"
            className="img-frame block h-28 w-[7.5rem] shrink-0 overflow-hidden rounded-lg border border-border bg-muted sm:w-56"
          >
            <img
              src={o.cover_url}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </a>
        )}

        <dl className="grid min-w-0 flex-1 grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-3 lg:grid-cols-4">
          <Fact label="Profile name" value={o.profile_name} />
          <Fact label="Age" value={o.age ?? ""} />
          <Fact label="City" value={o.city} />
          <Fact
            label="Price"
            value={
              o.price_usd == null
                ? ""
                : `${formatPrice(Number(o.price_usd))}${o.free_trial ? " · free trial" : ""}`
            }
          />
          <Fact label="Subscribers" value={o.subscribers} />
          <Fact label="Likes" value={o.likes} />
          <Fact label="Posts" value={o.posts} />
          <Fact label="Media" value={o.media_count} />
          <Fact label="On OF since" value={o.joined} />
          <Fact label="Languages" value={o.languages.join(", ")} />
          <Fact label="Categories" value={o.categories.join(", ")} />
        </dl>
      </div>

      {socials.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {socials.map(([label, handle, href]) => (
            <a
              key={label}
              href={href(handle)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 text-xs text-primary transition-colors hover:bg-muted/70"
            >
              {label} @{handle}
              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden />
            </a>
          ))}
        </div>
      )}

      {o.bio && (
        <p className="mt-3 whitespace-pre-wrap text-sm text-foreground">
          {o.bio}
        </p>
      )}
    </section>
  );
}
