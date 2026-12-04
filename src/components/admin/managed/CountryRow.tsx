import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowDown,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { humanizePgError, type CreatorRow } from "@/lib/admin/creators";
import {
  COPY_FIELDS,
  COPY_HELP,
  COPY_LABELS,
  COPY_NOUN,
  SNIPPET_LIMIT,
  copyChanged,
  copySources,
  filledFields,
  type CopyField,
  type CopyRow,
} from "@/lib/admin/managed-copy";
import { TENANTS } from "@/tenants";

const pick = (r: CreatorRow): CopyRow => ({
  description: r.description ?? "",
  bio: r.bio ?? "",
  bio_long: r.bio_long ?? "",
});

const ROWS: Record<CopyField, number> = {
  description: 3,
  bio: 2,
  bio_long: 4,
};

const PLACEHOLDER: Record<CopyField, string> = {
  description: "One or two sentences, written for this country.",
  bio: "The sentence you want to see under the blue link on Google.",
  bio_long: "A paragraph that says something the card description does not.",
};

/**
 * One country listing, editable where it is read.
 *
 * The per-country copy is the only thing about a managed creator that genuinely
 * varies by market, and it was the single hardest thing to change: the row's
 * Edit button opened the full four-tab creator form, where the description sits
 * on the SEO tab behind roughly forty fields that are identical on all
 * twenty-five rows. Writing a network's worth of copy meant twenty-five modals.
 *
 * So the copy is edited in the row, and the full form stays one click away for
 * the rare edit that touches something else. Four things follow from that:
 *
 *  - the collapsed row has to say what state the copy is IN, not just preview
 *    the description — which of the three fields exist, and whether any of them
 *    is a duplicate of a sibling country's;
 *  - saving must not disturb the rest of the page, so it writes the row and
 *    tells the parent, rather than triggering a refetch that would collapse the
 *    editor the operator is still working in;
 *  - the duplicate flag belongs here rather than only in the banner at the top,
 *    because this is the row that has to change;
 *  - and the primary button has to carry you to the NEXT country, because the
 *    job is never one row — it is a roster.
 */
export function CountryRow({
  row,
  siblings,
  duplicates,
  open,
  onOpenChange,
  nextLabel,
  onNext,
  isPublishing,
  onPublishToggle,
  onEditFull,
  onRemove,
  removing,
  onSaved,
}: {
  row: CreatorRow;
  /** The person's other country rows, for "start from". */
  siblings: CreatorRow[];
  duplicates: CopyField[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** The country below this one in the list as filtered, if there is one. */
  nextLabel: string | null;
  onNext: () => void;
  isPublishing: boolean;
  onPublishToggle: () => void;
  onEditFull: () => void;
  onRemove: () => void;
  removing: boolean;
  onSaved: (patch: CopyRow) => void;
}) {
  const [draft, setDraft] = useState<CopyRow>(() => pick(row));
  const [saving, setSaving] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const firstFieldRef = useRef<HTMLTextAreaElement>(null);
  const hostRef = useRef<HTMLLIElement>(null);

  const site = TENANTS[row.site_id]?.name ?? row.site_id.toUpperCase();
  const dirty = copyChanged(pick(row), draft);
  const sources = copySources(siblings, row.site_id);

  /**
   * The header summarises what is STORED; the editor below shows what is being
   * written. Deriving the summary from the draft instead would make the row
   * claim a description it has not saved — and, worse, satisfy the publish gate
   * with text that only exists in a textarea, putting a genuinely blank card on
   * a live country site. `dirty` is what reports the difference.
   */
  const stored = filledFields(pick(row));
  const missing = COPY_FIELDS.filter((f) => !stored.includes(f));
  const filled = filledFields(draft);

  // Re-seed when the row changes underneath (a save elsewhere, a refetch), but
  // never while the operator has unsaved words in the box.
  useEffect(() => {
    if (!dirty) setDraft(pick(row));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [row.description, row.bio, row.bio_long]);

  // Opened by "Save & next" the row can easily be below the fold, so the editor
  // would receive focus somewhere off screen. Nearest, so a row already in view
  // does not jump.
  useEffect(() => {
    if (!open) return;
    hostRef.current?.scrollIntoView({ block: "nearest" });
    firstFieldRef.current?.focus();
  }, [open]);

  async function save(): Promise<boolean> {
    if (saving) return false;
    const patch: CopyRow = {
      description: draft.description.trim(),
      bio: draft.bio.trim(),
      bio_long: draft.bio_long.trim(),
    };
    setSaving(true);
    const { error } = await supabase
      .from("creators")
      .update(patch)
      .eq("id", row.id);
    setSaving(false);
    if (error) {
      toast.error(humanizePgError(error).message);
      return false;
    }
    onSaved(patch);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 1800);
    return true;
  }

  /**
   * The one button that always does the next useful thing: save if there is
   * something to save, then move on if there is somewhere to move on to. A
   * separate "next" control would be dead for the row you are actually editing
   * and a separate "save" would be dead once you had.
   */
  async function commit() {
    if (dirty && !(await save())) return;
    if (nextLabel) onNext();
    else onOpenChange(false);
  }

  const commitLabel = dirty
    ? nextLabel
      ? "Save & next"
      : "Save"
    : nextLabel
      ? "Next"
      : "Done";

  return (
    <li
      ref={hostRef}
      className={open ? "bg-[var(--primary-soft)]/40" : undefined}
    >
      <div
        className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-3 py-2 sm:px-4 ${
          row.is_visible ? "" : "bg-muted/30"
        }`}
      >
        {/* The whole left side is the disclosure control. A 2.75rem country
            code was the only click target for a row whose actual subject is
            the sentence next to it. */}
        <button
          type="button"
          onClick={() => onOpenChange(!open)}
          aria-expanded={open}
          className="flex min-w-0 items-center gap-2.5 text-left"
        >
          <ChevronDown
            className={`h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform ${
              open ? "rotate-180" : ""
            }`}
            aria-hidden
          />
          <span className="w-7 shrink-0 text-xs font-semibold uppercase tracking-wider text-foreground">
            {row.site_id}
          </span>
          <span
            className={`min-w-0 flex-1 truncate text-sm ${
              row.description
                ? "text-muted-foreground"
                : "font-medium text-[var(--warning-foreground)]"
            }`}
            title={row.description || undefined}
          >
            {row.description ||
              `No description — ${open ? "write one below" : "click to write one"}`}
          </span>
          {/* What is MISSING, not what exists.
              The row previewed the description alone, so a listing with a
              description and no search snippet looked finished — but marking
              all three fields present or absent was worse: a complete roster
              is the normal state, so twenty-five rows each carried three pills
              that always said the same thing. A row should only speak when it
              wants something. */}
          {missing.length > 0 && (
            <span className="hidden shrink-0 items-center gap-1 md:flex">
              {missing.map((f) => (
                <span
                  key={f}
                  title={`${COPY_LABELS[f]} is empty — ${COPY_HELP[f]}`}
                  className="rounded bg-[var(--warning-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--warning-foreground)]"
                >
                  no {COPY_NOUN[f]}
                </span>
              ))}
            </span>
          )}
          {duplicates.length > 0 && (
            <span
              title={`Identical to another country: ${duplicates
                .map((f) => COPY_LABELS[f])
                .join(", ")}`}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[var(--warning-soft)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--warning-foreground)]"
            >
              <AlertTriangle className="h-3 w-3" aria-hidden />
              {duplicates.length}
            </span>
          )}
          {!row.is_visible && (
            <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
              hidden
            </span>
          )}
        </button>

        <div className="flex shrink-0 items-center justify-end gap-1">
          <button
            type="button"
            className={`btn btn-sm sm:min-w-[6.5rem] ${
              row.is_visible ? "btn-ghost" : "btn-primary"
            }`}
            disabled={isPublishing || (!row.is_visible && !row.description)}
            title={
              !row.is_visible && !row.description
                ? "Write a description before publishing — a blank card is the one thing per-country copy exists to avoid."
                : row.is_visible
                  ? `Hide ${row.name} on ${site}`
                  : `Publish ${row.name} on ${site}`
            }
            aria-label={`${row.is_visible ? "Hide" : "Publish"} ${row.name} on ${site}`}
            onClick={onPublishToggle}
          >
            {isPublishing ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
            ) : row.is_visible ? (
              <EyeOff className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Eye className="h-3.5 w-3.5 shrink-0" />
            )}
            <span className="sr-only sm:not-sr-only">
              {row.is_visible ? "Hide" : "Publish"}
            </span>
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-label={`Open the full form for ${row.name} on ${site}`}
            onClick={onEditFull}
            title="Everything else — images, price, links, city, taxonomy"
          >
            <Pencil className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm text-destructive"
            aria-label={`Remove ${row.name} from ${site}`}
            title={`Remove ${row.name} from ${site}`}
            disabled={removing}
            onClick={onRemove}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border/60 px-3 py-3 sm:px-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="caption">
              Written for <span className="text-foreground">{site}</span> only —
              every country gets its own words.
            </p>
            {sources.length > 0 && (
              <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Copy className="h-3 w-3" aria-hidden />
                Start from
                <select
                  className="select h-8 min-h-0 w-auto py-0 pl-2 pr-7 text-xs"
                  value=""
                  aria-label={`Copy another country's text into ${site} as a starting point`}
                  onChange={(e) => {
                    const src = sources.find(
                      (s) => s.site_id === e.target.value,
                    );
                    if (src) setDraft(pick(src));
                  }}
                >
                  <option value="">choose…</option>
                  {sources.map((s) => (
                    <option key={s.site_id} value={s.site_id}>
                      {TENANTS[s.site_id]?.name ?? s.site_id}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          {sources.length > 0 && (
            /* Seeding is the fast path to twenty-five descriptions AND the fast
               path to publishing twenty-five identical ones, which is the exact
               thing managed_copy_audit exists to catch. Say so where the choice
               is made, not only in the banner it eventually trips. */
            <p className="caption mb-3 text-[11px]">
              Copied text has to be rewritten — the same words on two countries
              is the duplicate content this per-country copy exists to avoid.
            </p>
          )}

          <div className="space-y-3">
            {COPY_FIELDS.map((f, i) => (
              <Field
                key={f}
                field={f}
                value={draft[f]}
                duplicate={duplicates.includes(f)}
                inputRef={i === 0 ? firstFieldRef : undefined}
                onChange={(v) => setDraft({ ...draft, [f]: v })}
                onCommit={commit}
                onDismiss={() => onOpenChange(false)}
              />
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="caption text-[11px]">
              {filled.length}/3 written
              {dirty ? (
                <span className="ml-2 text-[var(--warning-foreground)]">
                  unsaved
                </span>
              ) : justSaved ? (
                <span className="ml-2 inline-flex items-center gap-1 text-[var(--success)]">
                  <Check className="h-3 w-3" aria-hidden /> saved
                </span>
              ) : null}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDraft(pick(row))}
                disabled={!dirty || saving}
                className="btn btn-ghost btn-sm disabled:opacity-40"
              >
                Revert
              </button>
              <button
                type="button"
                onClick={commit}
                disabled={saving}
                title={
                  nextLabel
                    ? `${dirty ? "Save and open" : "Open"} ${nextLabel} · ⌘↵`
                    : dirty
                      ? "Save · ⌘↵"
                      : "Close · ⌘↵"
                }
                className="btn btn-primary btn-sm disabled:opacity-60"
              >
                {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                {commitLabel}
                {nextLabel && !saving && (
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </li>
  );
}

/**
 * One copy field, with the thing about it the operator cannot see anywhere
 * else: where the text ends up.
 *
 * The snippet field carries a live budget because the profile route feeds it
 * through `truncateAtWord(bio, 155)` — the overflow is silently dropped into a
 * search result nobody previews before it is indexed.
 */
function Field({
  field,
  value,
  duplicate,
  inputRef,
  onChange,
  onCommit,
  onDismiss,
}: {
  field: CopyField;
  value: string;
  duplicate: boolean;
  inputRef?: React.Ref<HTMLTextAreaElement>;
  onChange: (v: string) => void;
  onCommit: () => void;
  onDismiss: () => void;
}) {
  const over = field === "bio" && value.trim().length > SNIPPET_LIMIT;
  return (
    <label className="block">
      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-sm font-medium text-foreground">
          {COPY_LABELS[field]}
        </span>
        <span className="text-xs text-muted-foreground">
          {COPY_HELP[field]}
        </span>
        {duplicate && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--warning-foreground)]">
            <AlertTriangle className="h-3 w-3" aria-hidden />
            same as another country
          </span>
        )}
      </span>
      <textarea
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          // Save without reaching for the mouse — the whole point is getting
          // through twenty-five of these.
          if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
            e.preventDefault();
            onCommit();
          }
          // Escape shuts the editor without saving. The draft survives in
          // component state, so reopening the row does not lose the words —
          // and the header above went on showing the STORED description
          // throughout, so nothing ever claimed the edit had landed.
          if (e.key === "Escape") {
            e.preventDefault();
            onDismiss();
          }
        }}
        rows={ROWS[field]}
        className={`textarea mt-1.5 text-sm ${
          duplicate || over ? "border-[var(--warning)]" : ""
        }`}
        placeholder={PLACEHOLDER[field]}
      />
      {field === "bio" && value.trim().length > 0 && (
        <span
          className={`mt-1 block text-[11px] tabular-nums ${
            over ? "text-[var(--warning-foreground)]" : "text-muted-foreground"
          }`}
        >
          {value.trim().length}/{SNIPPET_LIMIT}
          {over && " — Google will cut it off here"}
        </span>
      )}
    </label>
  );
}
