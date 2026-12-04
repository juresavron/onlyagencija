/**
 * Shared rules for the "Other" row and the collapse toggle on the analytics
 * bar cards.
 *
 * Both Traffic sources and Countries render a ranked list with a rolled-up
 * remainder underneath, and both got their own copy of the arithmetic. The
 * subtle half is WHEN the remainder may be shown, which is easy to get wrong in
 * a way that produces a plausible, wrong number rather than a visible bug.
 */

/** Rows shown before "Show all" on a collapsible card. */
export const COLLAPSED_ROWS = 10;

/**
 * Whether the "Other" row may be rendered.
 *
 * `restCount` means one specific thing: views beyond the FETCH limit, rolled up
 * server-side by the RPC. It does NOT mean "everything not currently on
 * screen". So while a card is collapsed and hiding rows it actually has, an
 * "Other" row sitting under them invites reading the two as the same quantity —
 * and the collapsed rows would then be counted twice by anyone adding up the
 * card.
 *
 * It is therefore shown only when nothing is being hidden by the toggle: either
 * the list is expanded, or it was short enough that no toggle exists.
 */
export function showRestRow(args: {
  restCount: number;
  totalRows: number;
  showAll: boolean;
  collapsedRows?: number;
}): boolean {
  const collapsed = args.collapsedRows ?? COLLAPSED_ROWS;
  if (args.restCount <= 0) return false;
  const hiddenByToggle = args.totalRows - collapsed;
  return args.showAll || hiddenByToggle <= 0;
}

/** How many rows the toggle is currently hiding; 0 when there is no toggle. */
export function hiddenRowCount(
  totalRows: number,
  collapsedRows = COLLAPSED_ROWS,
) {
  return Math.max(0, totalRows - collapsedRows);
}

/**
 * Share of the whole that a slice represents, as a whole percent.
 *
 * `total` must already include the rolled-up remainder, or every row overstates
 * itself — a card whose visible rows sum to 100% while an "Other" row sits
 * beneath them is the specific wrongness this exists to avoid. Returns null
 * when there is no total to divide by, so callers render nothing rather than
 * "NaN%" or a confident "0%".
 */
export function shareOfTotal(count: number, total: number): number | null {
  if (!Number.isFinite(total) || total <= 0) return null;
  return Math.round((count / total) * 100);
}
