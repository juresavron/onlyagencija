/**
 * Parse a number the way the operator actually typed it.
 *
 * This admin runs nineteen mostly-European countries, so "9,99" and "1.234,56"
 * are as ordinary as "9.99" — and the previous parser handed all of them to
 * `Number()`, got NaN, and silently substituted 0. On the price field that is a
 * real price replaced by free, published to every site with no signal.
 *
 * Disambiguation: when both separators appear the LAST one is the decimal, so
 * "1.234,56" and "1,234.56" both mean 1234.56. With only one separator, three
 * trailing digits mean grouping ("1,200" and "1.200" are both 1200) and one or
 * two mean a decimal ("9,99" is 9.99). Prices here run to two places, so that
 * split is safe; it only misreads a deliberate three-place decimal, which this
 * admin has no field for.
 *
 * The non-breaking spaces are escapes rather than literals: they are the
 * space-as-thousands-separator several of these countries use, and a raw U+00A0
 * in source is invisible to review — eslint flags it for exactly that reason.
 *
 * Returns null for anything with no digits in it, so callers can distinguish
 * "empty" from "zero" instead of collapsing both to 0.
 */
export function parseLoose(raw: string): number | null {
  const s = raw.replace(/[\s\u00a0\u202f'`]/g, "").replace(/[^0-9.,-]/g, "");
  if (!/\d/.test(s)) return null;

  const lastDot = s.lastIndexOf(".");
  const lastComma = s.lastIndexOf(",");
  let normalized: string;

  if (lastDot >= 0 && lastComma >= 0) {
    const dec = Math.max(lastDot, lastComma);
    normalized = `${s.slice(0, dec).replace(/[.,]/g, "")}.${s.slice(dec + 1)}`;
  } else {
    const sep = lastDot >= 0 ? "." : lastComma >= 0 ? "," : null;
    if (sep === null) {
      normalized = s;
    } else {
      const parts = s.split(sep);
      const tail = parts[parts.length - 1];
      // Repeated separators, or exactly three trailing digits, are grouping.
      normalized =
        parts.length > 2 || tail.length === 3
          ? parts.join("")
          : `${parts.slice(0, -1).join("")}.${tail}`;
    }
  }

  const n = Number(normalized);
  return Number.isFinite(n) ? n : null;
}
