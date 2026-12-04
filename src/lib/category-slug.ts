// Category label → URL slug, shared by the sitemap, the /category/$cat route
// and every category link so the three can never disagree. Labels are
// per-site admin data ("Estilo de vida", "Pár"), so slugs fold diacritics and
// collapse non-alphanumerics: "Estilo de vida" -> "estilo-de-vida",
// "Pár" -> "par".
//
// Non-Latin scripts are transliterated FIRST. Without that step every Greek
// label folded to "" and greecefans.com had no category tier at all — twenty
// labels, zero reachable URLs, while the same labels rendered as filter chips
// on every card. Callers still guard against an empty slug, because a script
// with no mapping here (Cyrillic, CJK) will still yield one.
const GREEK_TO_LATIN: Record<string, string> = {
  α: "a",
  β: "v",
  γ: "g",
  δ: "d",
  ε: "e",
  ζ: "z",
  η: "i",
  θ: "th",
  ι: "i",
  κ: "k",
  λ: "l",
  μ: "m",
  ν: "n",
  ξ: "x",
  ο: "o",
  π: "p",
  ρ: "r",
  σ: "s",
  ς: "s",
  τ: "t",
  υ: "y",
  φ: "f",
  χ: "ch",
  ψ: "ps",
  ω: "o",
};

/**
 * Transliterate after diacritics are stripped, so ά/έ/ή/ί/ό/ύ/ώ have already
 * decomposed to their base letters and only 24 mappings are needed rather than
 * one per accented form.
 */
function transliterate(s: string): string {
  let out = "";
  for (const ch of s) out += GREEK_TO_LATIN[ch] ?? ch;
  return out;
}

export function categorySlug(label: string): string {
  return transliterate(
    label
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase(),
  )
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Resolve a slug back to the matching label from a tenant's category set. */
export function categoryLabelFromSlug(
  slug: string,
  labels: string[],
): string | null {
  for (const label of labels) {
    if (categorySlug(label) === slug) return label;
  }
  return null;
}
