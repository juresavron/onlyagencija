// Pure formatting/validation for generated creator copy.
//
// Split out of generate-creator-copy so it can be unit-tested from vitest
// (src/lib/admin/copy-format.test.ts imports this file directly). Everything
// here must stay dependency-free and runtime-agnostic - it runs in Deno in
// production and in Node under test.
//
// These are the functions where a quiet regex bug ends up on a public page:
// a stripper that eats a real word, a cap that returns an empty string, a
// category filter that lets an invented label through into a filter chip
// pointing at an empty page.

/** House-style bounds, measured from the live rosters rather than invented. */
export const MAX_DESCRIPTION = 400;
export const MAX_BIO = 200;
export const MAX_BIO_LONG = 1200;
export const MAX_CATEGORIES = 5;

/**
 * Off-site links, @handles and contact details are stripped from generated
 * copy. The profile already links out through its own fields; a URL that
 * arrives inside the description is an unreviewed outbound link on a public
 * page, and a hallucinated @handle is an identity claim about a real person.
 *
 * Line structure is preserved - single newlines separate the short lines a
 * description is built from, blank lines separate bio_long's paragraphs - so
 * only horizontal whitespace is collapsed.
 */
export function scrub(s: string): string {
  return (
    s
      .replace(/https?:\/\/\S+/gi, " ")
      .replace(/\b[\w.+-]+@[\w-]+\.[a-z]{2,}\b/gi, " ")
      // Only an @ that starts a token, so "e-mail@" style fragments and prose
      // containing an @ mid-word are left alone.
      .replace(/(^|\s)@[\w.]{2,}/g, "$1")
      // NOT `\b\+?...`: there is no word boundary between a space and a "+", so a
      // leading `\b` makes the match start at the first digit and strands the
      // "+" in the output ("nebo +." instead of "nebo.").
      .replace(/(?<![\w+])\+?\d[\d\s().-]{7,}\d(?!\w)/g, " ")
      .replace(/[ \t]+/g, " ")
      .replace(/[ \t]*\n[ \t]*/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/ +([,.!?;:])/g, "$1")
      .trim()
  );
}

/**
 * Hard length cap that ends on a sentence rather than mid-word. A description
 * is the card text and the meta description; a truncated final word reads as
 * broken, an early full stop just reads as short.
 */
export function capAtSentence(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const stop = Math.max(
    cut.lastIndexOf("."),
    cut.lastIndexOf("!"),
    cut.lastIndexOf("?"),
    cut.lastIndexOf("\n"),
  );
  // Only honour a sentence break in the last 40% - an earlier one would throw
  // away most of what was generated.
  if (stop > max * 0.6) return cut.slice(0, stop + 1).trim();
  const space = cut.lastIndexOf(" ");
  return (space > 0 ? cut.slice(0, space) : cut).trim();
}

/**
 * Categories are a closed set per site (`categories` table - 12 labels on most
 * tenants, 20 on GR). A label the model invented would render as a filter chip
 * pointing at an empty category page, so unknown labels are dropped rather
 * than trusted. Matching folds case and accents ("glamur" -> "Glamur"), then
 * maps back to the site's exact spelling so the value joins the existing rows
 * instead of forking a near-duplicate.
 */
export function constrainCategories(raw: unknown, allowed: string[]): string[] {
  const fold = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  const byFolded = new Map(allowed.map((l) => [fold(l), l]));
  const out: string[] = [];
  for (const v of Array.isArray(raw) ? raw : []) {
    if (typeof v !== "string") continue;
    const hit = byFolded.get(fold(v));
    if (hit && !out.includes(hit)) out.push(hit);
    if (out.length >= MAX_CATEGORIES) break;
  }
  return out;
}

/**
 * Providers sometimes wrap JSON in a ```json fence or prepend a sentence,
 * despite being asked for a bare object and (on Gemini) being given a response
 * schema. Falling back to the outermost braces costs nothing and turns an
 * otherwise-good generation into a usable one.
 */
export function parseJsonLoose(raw: string): Record<string, unknown> | null {
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/```\s*$/, "");
  try {
    return JSON.parse(cleaned) as Record<string, unknown>;
  } catch {
    const a = cleaned.indexOf("{");
    const b = cleaned.lastIndexOf("}");
    if (a < 0 || b <= a) return null;
    try {
      return JSON.parse(cleaned.slice(a, b + 1)) as Record<string, unknown>;
    } catch {
      return null;
    }
  }
}
