import {
  ChevronDown,
  Eye,
  FileText,
  Filter,
  MousePointerClick,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { SegmentedToggle } from "../primitives";
import type { FeedEvent } from "./types";

/* ---------------- Filter taxonomy (single source of truth) ---------------- */

export const EVENT_FILTER_KEYS = ["view", "click", "page"] as const;
export type EventFilter = (typeof EVENT_FILTER_KEYS)[number];

export const SOURCE_FILTER_KEYS = [
  "social",
  "search",
  "ai",
  "email",
  "direct",
  "referral",
  "other",
] as const;
export type SourceFilter = (typeof SOURCE_FILTER_KEYS)[number];

export const LINK_FILTER_KEYS = [
  "onlyfans",
  "instagram",
  "tiktok",
  "telegram",
  "share",
  "report",
  "removal",
  // Internal navigation to a profile — only the live-activity banner reports
  // it. Its absence here did not just hide a chip: the filter drops any row
  // whose link_type is not in the selected set, so picking ANY link type made
  // every banner→profile click vanish from the feed with no way to ask for it.
  "profile",
] as const;
export type LinkFilter = (typeof LINK_FILTER_KEYS)[number];

export const EVENT_FILTERS = [
  { k: "view", l: "Views", icon: Eye },
  { k: "click", l: "Clicks", icon: MousePointerClick },
  // Page visits (page_events) — only merged into the GLOBAL feed, so the
  // toggle is hidden on the creator detail feed (see TipToggle showPage).
  { k: "page", l: "Pages", icon: FileText },
] as const;

export const SOURCE_GROUPS: Record<
  SourceFilter,
  { label: string; sources: string[] }
> = {
  social: {
    label: "Social",
    sources: [
      "instagram",
      "tiktok",
      "facebook",
      "youtube",
      "twitter",
      "telegram",
      "snapchat",
      "whatsapp",
      "linkedin",
      "pinterest",
      "reddit",
    ],
  },
  search: {
    label: "Search engines",
    sources: [
      "google",
      "bing",
      "duckduckgo",
      "yandex",
      "ecosia",
      "kagi",
      "brave",
      "startpage",
      "qwant",
    ],
  },
  ai: { label: "AI assistant", sources: ["ai"] },
  email: { label: "Email", sources: ["email"] },
  direct: { label: "Direct", sources: ["direct"] },
  referral: { label: "Other sites", sources: ["referral"] },
  other: { label: "Other", sources: ["other", "preview", "internal"] },
};

export const LINK_FILTERS = [
  { k: "onlyfans", l: "OnlyFans" },
  { k: "instagram", l: "Instagram" },
  { k: "tiktok", l: "TikTok" },
  { k: "telegram", l: "Telegram" },
  { k: "profile", l: "Profile opens" },
  { k: "share", l: "Share" },
  { k: "report", l: "Report" },
  { k: "removal", l: "Removal" },
] as const;

function srcKey(ev: FeedEvent): string {
  return (ev.source || "direct").toLowerCase();
}
export function matchSource(ev: FeedEvent, k: SourceFilter): boolean {
  const key = srcKey(ev);
  if (k === "other") {
    // Catch-all: preview/internal, plus anything not claimed by another group.
    if (key === "preview" || key === "internal") return true;
    return !SOURCE_FILTER_KEYS.some(
      (g) => g !== "other" && SOURCE_GROUPS[g].sources.includes(key),
    );
  }
  return SOURCE_GROUPS[k].sources.includes(key);
}

/* ---------------- Multi-select popover ---------------- */

export function MultiFilterPopover<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: ReadonlyArray<{ k: T; l: string }>;
  value: T[];
  onChange: (next: T[]) => void;
}) {
  const active = value.length;
  const set = new Set(value);
  function toggle(k: T) {
    const next = new Set(set);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onChange(Array.from(next));
  }
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`chip chip-sm h-8 gap-1.5 ${active > 0 ? "chip-active" : ""}`}
        >
          <Filter className="h-3 w-3" />
          {label}
          {active > 0 && (
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-foreground/20 px-1 text-[10px] font-semibold tabular-nums">
              {active}
            </span>
          )}
          <ChevronDown className="h-3 w-3 opacity-60" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56 p-2">
        <ul className="max-h-64 space-y-0.5 overflow-y-auto">
          {options.map((opt) => {
            const checked = set.has(opt.k);
            return (
              <li key={opt.k}>
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={checked}
                  onClick={() => toggle(opt.k)}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-muted"
                >
                  <span
                    className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border ${
                      checked
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background"
                    }`}
                  >
                    {checked && (
                      <svg
                        viewBox="0 0 12 12"
                        className="h-2.5 w-2.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M2 6.5 4.5 9 10 3" />
                      </svg>
                    )}
                  </span>
                  <span className="flex-1 truncate text-foreground">
                    {opt.l}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {active > 0 && (
          <div className="mt-1.5 flex items-center justify-between border-t border-border pt-1.5">
            <span className="text-[10px] text-muted-foreground">
              {active} selected
            </span>
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] font-medium text-muted-foreground hover:text-foreground"
            >
              Clear
            </button>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

/* ---------------- Tip toggle (inline) ---------------- */

export function TipToggle({
  value,
  onChange,
  showPage = false,
}: {
  value: EventFilter[];
  onChange: (next: EventFilter[]) => void;
  /** Offer the "Pages" toggle — only where page visits are actually in the
   *  feed (global dashboard); the creator detail feed has none to filter. */
  showPage?: boolean;
}) {
  const set = new Set(value);
  function toggle(k: EventFilter) {
    const next = new Set(set);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onChange(Array.from(next));
  }
  const filters = EVENT_FILTERS.filter((f) => f.k !== "page" || showPage);
  return (
    <SegmentedToggle
      items={filters.map((f) => ({ k: f.k, l: f.l, icon: f.icon }))}
      isActive={(k) => set.has(k)}
      onToggle={toggle}
      ariaLabel="Event types"
      hideLabelsOnMobile
    />
  );
}
