import { Eye, EyeOff, Flame, Loader2, Trash2, X } from "lucide-react";
import { affectedCount, bulkTarget } from "@/lib/admin/selection";
import type { BulkField } from "@/lib/admin/creators";
import type { CreatorRow } from "@/lib/admin/creators";

type Action = {
  field: BulkField;
  label: string;
  isSet: (c: CreatorRow) => boolean;
  Icon: typeof Flame;
  /** Icon shown when the action would turn the field OFF. */
  OffIcon?: typeof Flame;
};

/**
 * Only the two fields that are genuinely curated in groups.
 *
 * `trending` leads: 135 of 461 rows carry it, and it is the one flag whose
 * whole meaning is comparative — "these are this week's" — so it is always
 * decided about a set rather than about one creator.
 *
 * `verified` is deliberately absent even though the bulk mutation supports it.
 * It records that someone checked a creator's link resolves, which is a fact
 * about one row that somebody has to actually check; there is no honest way to
 * assert it for nine rows at once. And because 461 of 461 rows already carry
 * it, a toggle here would offer "Verified off" every single time the bar
 * appeared — putting the one action nobody ever wants in the most prominent
 * place on the screen. It stays in the row menu, one creator at a time.
 */
const ACTIONS: Action[] = [
  {
    field: "trending",
    label: "Trending",
    isSet: (c) => c.trending,
    Icon: Flame,
  },
  {
    field: "is_visible",
    label: "Visible",
    isSet: (c) => c.is_visible,
    Icon: Eye,
    OffIcon: EyeOff,
  },
];

/**
 * The bar that appears once rows are selected.
 *
 * Each button states the direction it will go and how many rows it will
 * actually change, because a mixed selection is the normal case and "Trending"
 * alone does not say whether it is about to switch eight rows on or six off.
 * The count is `affectedCount`, not the selection size — rows already in the
 * target state are not changes, and claiming them would make the confirmation
 * for Delete the only honest number on the bar.
 *
 * Sticky to the bottom rather than replacing the filter row: the selection is
 * made against the list, so the list must stay where it was, still filtered,
 * still scrolled to the same place.
 */
export function BulkActionBar({
  selected,
  onClear,
  onField,
  onDelete,
  busy,
}: {
  selected: CreatorRow[];
  onClear: () => void;
  onField: (field: BulkField, value: boolean) => void;
  onDelete: () => void;
  busy: boolean;
}) {
  if (selected.length === 0) return null;
  const n = selected.length;

  return (
    <div
      role="region"
      aria-label={`${n} selected`}
      className="sticky bottom-3 z-30 mx-auto w-fit max-w-full"
    >
      <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-border bg-card/95 px-2 py-1.5 shadow-[var(--shadow-2)] backdrop-blur sm:gap-2 sm:px-3">
        <span className="pl-1 pr-1 text-sm font-semibold tabular-nums text-foreground">
          {n} selected
        </span>
        <span aria-hidden className="h-5 w-px bg-border" />

        {ACTIONS.map(({ field, label, isSet, Icon, OffIcon }) => {
          const target = bulkTarget(selected, isSet);
          const changes = affectedCount(selected, isSet, target);
          const ShownIcon = target ? Icon : (OffIcon ?? Icon);
          return (
            <button
              key={field}
              type="button"
              disabled={busy || changes === 0}
              onClick={() => onField(field, target)}
              title={
                changes === 0
                  ? `All ${n} already have ${label.toLowerCase()} ${target ? "off" : "on"}`
                  : `${target ? "Turn on" : "Turn off"} ${label.toLowerCase()} for ${changes} of ${n}`
              }
              className="btn btn-ghost btn-sm disabled:opacity-40"
            >
              <ShownIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {/* One text node, not three. The button's own flex gap sits
                  between children, so "Trending", "on" and "(3)" rendered as
                  siblings read as three floating words rather than a phrase.
                  Direction is in the label because a mixed selection makes
                  "Trending" alone ambiguous. */}
              <span>
                {label} {target ? "on" : "off"}
                {changes > 0 && changes !== n ? ` · ${changes}` : ""}
              </span>
            </button>
          );
        })}

        <span aria-hidden className="h-5 w-px bg-border" />
        <button
          type="button"
          onClick={onDelete}
          disabled={busy}
          className="btn btn-ghost btn-sm text-destructive disabled:opacity-40"
          title={`Delete ${n} ${n === 1 ? "creator" : "creators"}`}
        >
          {busy ? (
            <Loader2
              className="h-3.5 w-3.5 shrink-0 animate-spin"
              aria-hidden
            />
          ) : (
            <Trash2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
          )}
          Delete
        </button>
        <button
          type="button"
          onClick={onClear}
          className="btn btn-ghost btn-icon"
          aria-label="Clear selection"
          title="Clear selection (Esc)"
        >
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
