import {
  ROSTER_STATES,
  rosterCounts,
  rosterMeter,
  type RosterState,
  type RosterStatus,
} from "@/lib/admin/managed";

/**
 * The colour each roster state wears, in one place so the bar and the chips
 * below it can never disagree about which segment is which.
 *
 * These are the design system's own status tokens rather than a chart palette:
 * green is live, the brand accent is "waiting on you", amber is unfinished work
 * and grey is absence. Checked with the palette validator in both themes —
 * adjacent-pair CVD separation is ΔE 15.9 (light) / 17.6 (dark) against a floor
 * of 8, and normal-vision separation 17.7 / 24.2. Contrast against the card
 * surface is under 3:1 for the accent, the amber and the grey, which is only
 * allowed because the counts are ALSO written out as labelled chips directly
 * beneath — the bar is never the sole carrier of the number.
 */
const TONE: Record<RosterState, string> = {
  published: "var(--success)",
  ready: "var(--primary)",
  needsCopy: "var(--warning)",
  notAdded: "color-mix(in oklab, var(--muted-foreground) 28%, transparent)",
};

/**
 * One roster as a single stacked bar — how far this creator has got across the
 * whole network, readable without counting rows.
 *
 * Deliberately measured against every live market rather than the rows that
 * exist, so a person on three countries reads as barely started even when all
 * three are live. That is the fact the list was worst at showing: twenty-two
 * green rows and three missing countries looked, at a glance, exactly like a
 * finished roster.
 */
export function RosterMeter({
  status,
  label,
}: {
  status: RosterStatus;
  /** Whose roster this is, for the accessible description. */
  label: string;
}) {
  const segments = rosterMeter(status);
  if (segments.length === 0) return null;

  const spoken = segments
    .map(
      (s) =>
        `${s.count} ${ROSTER_STATES.find((r) => r.key === s.key)!.label.toLowerCase()}`,
    )
    .join(", ");

  return (
    <div
      className="mt-2 flex h-1.5 gap-0.5 overflow-hidden rounded-full"
      role="img"
      aria-label={`${label}: ${spoken}`}
    >
      {segments.map((s) => (
        <div
          key={s.key}
          className="min-w-[3px] rounded-full"
          style={{ flex: `0 1 ${s.pct}%`, background: TONE[s.key] }}
        />
      ))}
    </div>
  );
}

/**
 * The states with rows in them, as filters over the country list.
 *
 * Doubles as the meter's legend — same colours, with the number spelled out —
 * which is what lets the bar above stay a thin unlabelled strip. Rendered only
 * when there is more than one state to choose between; see `rosterFilters`.
 */
export function RosterFilterChips({
  status,
  available,
  value,
  onChange,
}: {
  status: RosterStatus;
  available: readonly RosterState[];
  /** null = show every country. */
  value: RosterState | null;
  onChange: (next: RosterState | null) => void;
}) {
  const counts = rosterCounts(status);
  const total =
    status.published.length +
    status.readyToPublish.length +
    status.needsCopy.length;

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        aria-pressed={value === null}
        onClick={() => onChange(null)}
        className={`chip chip-sm ${value === null ? "chip-active" : ""}`}
      >
        All {total}
      </button>
      {ROSTER_STATES.filter((s) => available.includes(s.key)).map((s) => (
        <button
          key={s.key}
          type="button"
          aria-pressed={value === s.key}
          onClick={() => onChange(value === s.key ? null : s.key)}
          className={`chip chip-sm gap-1.5 ${value === s.key ? "chip-active" : ""}`}
        >
          <span
            aria-hidden
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ background: TONE[s.key] }}
          />
          {s.label} {counts[s.key]}
        </button>
      ))}
    </div>
  );
}
