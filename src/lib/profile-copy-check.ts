/** Flag explicit language-code lists that disagree with structured profile facts. */
export function profileCopyConflicts(
  copy: string,
  languages: readonly string[],
): string[] {
  const known = new Set([
    "EN",
    "DE",
    "ES",
    "IT",
    "FR",
    "HR",
    "SR",
    "BS",
    "EL",
    "PL",
    "NL",
    "CS",
    "DA",
    "FI",
    "PT",
    "NB",
    "SV",
  ]);
  const lists = copy.match(/\b[A-Z]{2}(?:\s*[,/·|]\s*[A-Z]{2})+\b/g) ?? [];
  const mentioned = new Set(
    lists
      .flatMap((list) => list.split(/\s*[,/·|]\s*/))
      .filter((code) => known.has(code)),
  );
  const selected = new Set(languages.map((code) => code.toUpperCase()));
  return [...mentioned].filter((code) => !selected.has(code));
}
