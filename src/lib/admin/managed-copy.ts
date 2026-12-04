/**
 * Per-country copy state for a managed creator.
 *
 * The three text fields — description, bio, bio_long — are the only things that
 * genuinely differ per country. Identity, images, price and links are one fact
 * about one woman and are edited once from the person header. So the copy is
 * what the list should let you work on, and it is exactly what the list made
 * hardest: the only route to a description was the full four-tab creator form,
 * where it sits on the SEO tab behind about forty other fields.
 */

export type CopyField = "description" | "bio" | "bio_long";

export const COPY_FIELDS: readonly CopyField[] = [
  "description",
  "bio",
  "bio_long",
];

/**
 * Labels name where the text APPEARS, not what the column is called.
 *
 * The column names are a trap here, and `bio` is the whole reason this exists:
 * nothing on the public site renders it. Its only consumer is
 * `<meta name="description">` on the profile, truncated at 155 characters — it
 * is the Google result snippet and nothing else. Calling it "Short bio" invited
 * exactly the wrong text and made the one field with a hard length budget look
 * like the optional one.
 */
export const COPY_LABELS: Record<CopyField, string> = {
  description: "Card description",
  bio: "Search snippet",
  bio_long: "Profile paragraph",
};

/**
 * The noun for each field, for the collapsed row's "no …" pills.
 *
 * Reads after the word "no", which rules out the obvious abbreviations of the
 * labels above: "no card" sounds like the listing has no card at all, and "no
 * profile" like she has no profile. What is missing is a piece of text, so the
 * pill names the piece of text.
 */
export const COPY_NOUN: Record<CopyField, string> = {
  description: "description",
  bio: "snippet",
  bio_long: "paragraph",
};

/** Where each field actually shows up, in the operator's terms. */
export const COPY_HELP: Record<CopyField, string> = {
  description:
    "On the country's creator grid, and as the opening line of her profile.",
  bio: "Google's result text for this profile. Never shown on the page itself.",
  bio_long:
    "A second paragraph under the card description. Skipped if it only repeats it.",
};

/**
 * What the profile route feeds to `<meta name="description">`:
 * `truncateAtWord(bio, 155)`. Past this the tail is dropped, so the operator
 * should see the budget while writing rather than discover it in Search Console.
 */
export const SNIPPET_LIMIT = 155;

export type CopyRow = Record<CopyField, string>;

/** Which of the three fields actually carry text. */
export function filledFields(row: CopyRow): CopyField[] {
  return COPY_FIELDS.filter((f) => (row[f] ?? "").trim().length > 0);
}

/**
 * One row of managed_copy_audit(): a field whose exact text appears on more
 * than one of this person's country sites.
 */
export type AuditRow = { handle: string; field: string; sites: string[] };

/**
 * Index the audit by (handle, site) so a row can ask "is MY copy duplicated?".
 *
 * The audit is reported globally — "@lena, bio, identical on at, ch, de" — and
 * was rendered as a banner above the list. Acting on it meant reading a handle,
 * a field and a list of country codes, then finding those rows yourself and
 * remembering which field to look at. The information was present and the work
 * of applying it was left entirely to the operator; this puts the flag on the
 * row that has to change.
 */
export function duplicateIndex(audit: readonly AuditRow[]) {
  const m = new Map<string, Set<CopyField>>();
  for (const a of audit) {
    if (!COPY_FIELDS.includes(a.field as CopyField)) continue;
    for (const site of a.sites) {
      const k = key(a.handle, site);
      const set = m.get(k) ?? new Set<CopyField>();
      set.add(a.field as CopyField);
      m.set(k, set);
    }
  }
  return m;
}

/** Handles are matched case-insensitively, as they are everywhere else here. */
export function key(handle: string, siteId: string): string {
  return `${handle.toLowerCase().trim()}|${siteId}`;
}

/** The duplicated fields on one row; empty when it is clean. */
export function duplicatesFor(
  index: Map<string, Set<CopyField>>,
  handle: string,
  siteId: string,
): CopyField[] {
  const set = index.get(key(handle, siteId));
  return set ? COPY_FIELDS.filter((f) => set.has(f)) : [];
}

/**
 * Whether an edit is worth sending.
 *
 * Compared trimmed, because the only difference between "  " and "" to every
 * consumer — the publish gate, the data gate, the audit — is nothing, and a
 * save that rewrites whitespace still bumps updated_at and invalidates caches
 * for no reason.
 */
export function copyChanged(before: CopyRow, after: CopyRow): boolean {
  return COPY_FIELDS.some(
    (f) => (before[f] ?? "").trim() !== (after[f] ?? "").trim(),
  );
}

/**
 * Countries worth offering as a starting point, best first.
 *
 * Seeding from a sibling is the fastest way to write twenty-five descriptions
 * and the fastest way to publish twenty-five identical ones, which is the exact
 * thing managed_copy_audit exists to catch. So candidates are ranked by how
 * much copy they have (a fuller row is a better draft) and the UI is expected
 * to say plainly that the text must then be changed.
 */
export function copySources<T extends CopyRow & { site_id: string }>(
  rows: readonly T[],
  exclude: string,
): T[] {
  return rows
    .filter((r) => r.site_id !== exclude && filledFields(r).length > 0)
    .sort((a, b) => filledFields(b).length - filledFields(a).length);
}
