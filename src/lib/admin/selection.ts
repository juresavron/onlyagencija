/**
 * Multi-row selection for admin lists.
 *
 * The creators list is 461 rows across 25 sites and every state change on it —
 * hide, trending, verified, delete — was one row at a time behind a dropdown
 * menu. Curating "trending" (135 of 461 rows carry it) that way is a click, a
 * menu, a menu item and a round trip, repeated. The arithmetic lives here so
 * the parts that are easy to get wrong — what a mixed selection does, and what
 * happens to a selection when the list underneath it changes — are decided once
 * and tested.
 */

/** Add or remove one id. Returns a new set; never mutates. */
export function toggleId(
  selection: ReadonlySet<string>,
  id: string,
): Set<string> {
  const next = new Set(selection);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

/**
 * Shift-click: add every id between two rows, in the order currently displayed.
 *
 * Range is taken from the RENDERED order rather than the underlying array, so
 * shift-clicking down a list sorted by views selects what the operator can see
 * between their two clicks — which is the only thing the gesture can mean.
 * Anchors in either order, and an anchor no longer on screen (the list was
 * re-sorted or re-filtered between clicks) degrades to selecting just the row
 * that was clicked rather than selecting some arbitrary span.
 */
export function selectRange(
  selection: ReadonlySet<string>,
  orderedIds: readonly string[],
  anchorId: string,
  targetId: string,
): Set<string> {
  const a = orderedIds.indexOf(anchorId);
  const b = orderedIds.indexOf(targetId);
  const next = new Set(selection);
  if (a === -1 || b === -1) {
    if (b !== -1) next.add(targetId);
    return next;
  }
  for (let i = Math.min(a, b); i <= Math.max(a, b); i++)
    next.add(orderedIds[i]);
  return next;
}

/**
 * Drop selected ids that are no longer in the list.
 *
 * A selection outlives the rows it was made against: change the filter, run a
 * search, refetch after someone else's edit, and the ids stay. Acting on that
 * stale set means acting on rows the operator cannot see — for "Delete" that is
 * the difference between removing four profiles and removing nine.
 */
export function pruneSelection(
  selection: ReadonlySet<string>,
  visibleIds: readonly string[],
): Set<string> {
  const visible = new Set(visibleIds);
  const next = new Set<string>();
  for (const id of selection) if (visible.has(id)) next.add(id);
  return next;
}

/**
 * What value a bulk toggle should write.
 *
 * Turning a mixed selection OFF would be a silent no-op for the rows that were
 * already off and a surprise for the ones the operator could see were on, so
 * mixed always resolves to ON: the action means "make these all trending", and
 * only an already-uniform selection can mean "stop".
 */
export function bulkTarget<T>(
  rows: readonly T[],
  isSet: (row: T) => boolean,
): boolean {
  if (rows.length === 0) return true;
  return !rows.every(isSet);
}

/** How many of the selected rows the action will actually change. */
export function affectedCount<T>(
  rows: readonly T[],
  isSet: (row: T) => boolean,
  target: boolean,
): number {
  return rows.filter((r) => isSet(r) !== target).length;
}

export type HeaderCheckboxState = "none" | "some" | "all";

/** Tri-state for the select-all box: unchecked, indeterminate, checked. */
export function headerState(
  selection: ReadonlySet<string>,
  visibleIds: readonly string[],
): HeaderCheckboxState {
  if (visibleIds.length === 0) return "none";
  let hits = 0;
  for (const id of visibleIds) if (selection.has(id)) hits++;
  if (hits === 0) return "none";
  return hits === visibleIds.length ? "all" : "some";
}

/**
 * Select-all toggle over the CURRENTLY VISIBLE rows.
 *
 * Partial counts as "not all", so the box fills the gap rather than clearing —
 * an operator who has picked four rows and reaches for select-all wants the
 * rest, not to start over. Rows outside the filter are left alone in both
 * directions: the box says "all", the list is what it is all of.
 */
export function toggleAll(
  selection: ReadonlySet<string>,
  visibleIds: readonly string[],
): Set<string> {
  const next = new Set(selection);
  if (headerState(selection, visibleIds) === "all") {
    for (const id of visibleIds) next.delete(id);
  } else {
    for (const id of visibleIds) next.add(id);
  }
  return next;
}
