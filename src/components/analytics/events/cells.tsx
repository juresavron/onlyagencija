import { useCallback, type ReactNode } from "react";
import {
  Copy,
  Eye,
  FileText,
  Megaphone,
  MousePointerClick,
} from "lucide-react";
import { toast } from "sonner";
import {
  flagEmoji,
  cleanReferrer,
  sourceLabel,
  pageLabel,
} from "@/lib/analytics";
import type { FeedEvent } from "./types";

/* ---------------- Source pill ---------------- */

const SOURCE_TONE: Record<string, string> = {
  instagram:
    "bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 ring-fuchsia-500/20",
  tiktok: "bg-foreground/10 text-foreground ring-foreground/20",
  facebook: "bg-blue-500/10 text-blue-700 dark:text-blue-300 ring-blue-500/20",
  youtube: "bg-red-500/10 text-red-700 dark:text-red-300 ring-red-500/20",
  twitter: "bg-sky-500/10 text-sky-700 dark:text-sky-300 ring-sky-500/20",
  telegram: "bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 ring-cyan-500/20",
  snapchat:
    "bg-yellow-400/15 text-yellow-700 dark:text-yellow-300 ring-yellow-400/30",
  whatsapp:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/20",
  google:
    "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-emerald-500/20",
  bing: "bg-teal-500/10 text-teal-700 dark:text-teal-300 ring-teal-500/20",
  duckduckgo:
    "bg-orange-500/10 text-orange-700 dark:text-orange-300 ring-orange-500/20",
  ai: "bg-violet-500/10 text-violet-700 dark:text-violet-300 ring-violet-500/20",
  email:
    "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 ring-indigo-500/20",
  direct: "bg-muted text-muted-foreground ring-border",
  referral: "bg-muted text-foreground ring-border",
  preview:
    "bg-amber-500/10 text-amber-700 dark:text-amber-400 ring-amber-500/20",
};
export function SourcePill({
  source,
  title,
}: {
  source?: string | null;
  title?: string;
}) {
  const k = (source || "direct").toLowerCase();
  const tone = SOURCE_TONE[k] ?? "bg-muted text-foreground ring-border";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${tone}`}
      title={title}
    >
      {sourceLabel(k)}
    </span>
  );
}

/* ---------------- Cell helpers ---------------- */

export function buildSourceTitle(e: FeedEvent): string {
  const parts: string[] = [];
  if (e.referrer) parts.push(`ref: ${cleanReferrer(e.referrer)}`);
  if (e.utm_source) parts.push(`utm_source=${e.utm_source}`);
  if (e.utm_medium) parts.push(`utm_medium=${e.utm_medium}`);
  if (e.utm_campaign) parts.push(`utm_campaign=${e.utm_campaign}`);
  return parts.join(" · ");
}
const LINK_LABELS: Record<string, string> = {
  onlyfans: "OnlyFans",
  instagram: "Instagram",
  tiktok: "TikTok",
  telegram: "Telegram",
  share: "Share",
  report: "Report",
  removal: "Removal",
  profile: "Profile",
};
function actionText(e: FeedEvent): string {
  if (e.event_type === "view") return "—";
  if (!e.link_type) return "—";
  return (
    LINK_LABELS[e.link_type] ??
    e.link_type[0].toUpperCase() + e.link_type.slice(1)
  );
}

const ASSIST_LABELS: Record<string, string> = {
  activity_toast: "Promotional banner",
};

/** The banner records itself in `placement` when it is the control pressed. */
const TOAST_PLACEMENT = "activity_toast";

/**
 * The surface that produced this event, or null if none did.
 *
 * Reads BOTH fields, because the banner lands in a different one depending on
 * what the visitor did, and an operator scanning the feed does not care which:
 *
 *   placement — she pressed a control ON the banner (its OnlyFans button, or
 *               its card body). The banner is where the click happened.
 *   assist    — the banner sent her somewhere and the event happened THERE:
 *               the profile view, or a subscribe from the profile's own CTA.
 *
 * Folding them together is also what labels the rows already in the database:
 * every banner click ever recorded carries placement 'activity_toast', so they
 * start reading correctly with no backfill.
 */
function sentByLabel(e: {
  assist?: string | null;
  placement?: string | null;
}): string | null {
  if (e.assist) return ASSIST_LABELS[e.assist] ?? e.assist;
  if (e.placement === TOAST_PLACEMENT) return ASSIST_LABELS[TOAST_PLACEMENT];
  return null;
}
export function ActionCell({ e }: { e: FeedEvent }) {
  if (e.event_type === "page") {
    // A site landing (page_events): show WHICH page in human terms — the
    // stored path is the route pattern ("/city/$city"), so the coarse bucket
    // label reads better; the raw pattern stays available on hover.
    return (
      <span
        className="inline-flex items-center gap-1 text-muted-foreground"
        title={e.path ?? undefined}
      >
        <FileText className="h-3 w-3 opacity-70" />
        <span>{pageLabel(e.page_type ?? "other")}</span>
      </span>
    );
  }
  // The badge rides in the cell, not just in the details panel: "OnlyFans"
  // and "OnlyFans, from the banner" are different events commercially, and an
  // operator scanning the feed should not have to expand a row to tell them
  // apart. Views carry it too — a profile visit the banner produced is the
  // outcome it exists for, and it used to read as an anonymous "view".
  const sentBy = sentByLabel(e);
  const badge = sentBy && (
    <span
      title={`From: ${sentBy}`}
      className="inline-flex items-center gap-0.5 rounded bg-primary/10 px-1 py-px text-[10px] font-medium text-primary"
    >
      <Megaphone className="h-2.5 w-2.5" aria-hidden /> {sentBy}
    </span>
  );
  if (e.event_type === "view") {
    return (
      <span className="inline-flex items-center gap-1 text-muted-foreground">
        <Eye className="h-3 w-3 opacity-70" />
        <span>view</span>
        {badge}
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-foreground">
      <MousePointerClick className="h-3 w-3 opacity-80" />
      <span>{actionText(e)}</span>
      {badge}
    </span>
  );
}
export function countryText(e: FeedEvent): string {
  if (!e.country) return "—";
  const base = `${flagEmoji(e.country)} ${e.country}`;
  return e.city ? `${base} · ${e.city}` : base;
}

/* ---------------- Sectioned details panel ---------------- */

type DetailRow = [label: string, value: string | null | undefined];

function DetailSection({
  title,
  rows,
  action,
}: {
  title: string;
  rows: DetailRow[];
  action?: ReactNode;
}) {
  const filled = rows.filter(([, v]) => v && v.length > 0);
  if (filled.length === 0 && !action) return null;
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </span>
        {action}
      </div>
      {filled.length > 0 && (
        <dl className="grid grid-cols-1 gap-x-4 gap-y-0.5 sm:grid-cols-2">
          {filled.map(([k, v]) => (
            <div key={k} className="flex min-w-0 items-baseline gap-2">
              <dt className="shrink-0 text-[11px] text-muted-foreground">
                {k}
              </dt>
              <dd
                className="min-w-0 flex-1 truncate text-[11px] text-foreground"
                title={v ?? ""}
              >
                {v}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

export function DetailsPanel({
  e,
  onFocusVisitor,
}: {
  e: FeedEvent;
  onFocusVisitor?: (vid: string) => void;
}) {
  const onCopy = useCallback(() => {
    try {
      navigator.clipboard?.writeText(JSON.stringify(e, null, 2));
      toast.success("Details copied");
    } catch {
      toast.error("Copy failed");
    }
  }, [e]);

  const attribution: DetailRow[] = [
    ["Source (raw)", e.source ?? null],
    ["Referrer", e.referrer ? cleanReferrer(e.referrer) : null],
    ["UTM source", e.utm_source ?? null],
    ["UTM medium", e.utm_medium ?? null],
    ["UTM campaign", e.utm_campaign ?? null],
    ["UTM content", e.utm_content ?? null],
    ["UTM term", e.utm_term ?? null],
  ];
  const context: DetailRow[] = [
    ["Page", e.path ?? null],
    ["Landing", e.landing_path ?? null],
    ["Placement", e.placement ?? null],
    // What produced the event — the control pressed, or the surface that sent
    // her to it. Only the promotional banner does either today.
    ["From", sentByLabel(e)],
    ["Preview", e.is_preview ? "yes" : null],
  ];
  const ids: DetailRow[] = [
    ["Visitor", e.visitor_id ? `${e.visitor_id.slice(0, 8)}…` : null],
    ["Event ID", e.event_id ?? e.id],
    ["Time", e.created_at],
  ];

  const idAction = (
    <div className="flex items-center gap-1">
      {e.visitor_id && onFocusVisitor && (
        <button
          type="button"
          onClick={() => onFocusVisitor(e.visitor_id!)}
          className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-foreground hover:bg-muted"
        >
          Filter
        </button>
      )}
      <button
        type="button"
        onClick={onCopy}
        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-0.5 text-[10px] font-medium text-foreground hover:bg-muted"
      >
        <Copy className="h-3 w-3" /> JSON
      </button>
    </div>
  );

  return (
    <div className="space-y-3 rounded-md bg-muted/40 p-3">
      <DetailSection title="Attribution" rows={attribution} />
      <DetailSection title="Context" rows={context} />
      <DetailSection title="Identifiers" rows={ids} action={idAction} />
    </div>
  );
}
