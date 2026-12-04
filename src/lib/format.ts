// Lightweight, SSR-safe formatters (no Intl locales required).

// Month names in the "of {month} {year}" date form, per catalog language.
// en is the source-language fallback; add a row when a new locale launches.
const MONTHS: Record<string, string[]> = {
  en: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  // Genitive: Czech dates read "14. února 2024", never "únor".
  cs: [
    "ledna",
    "února",
    "března",
    "dubna",
    "května",
    "června",
    "července",
    "srpna",
    "září",
    "října",
    "listopadu",
    "prosince",
  ],
  // Genitive, as Polish dates require.
  pl: [
    "stycznia",
    "lutego",
    "marca",
    "kwietnia",
    "maja",
    "czerwca",
    "lipca",
    "sierpnia",
    "września",
    "października",
    "listopada",
    "grudnia",
  ],
  // Genitive.
  hr: [
    "siječnja",
    "veljače",
    "ožujka",
    "travnja",
    "svibnja",
    "lipnja",
    "srpnja",
    "kolovoza",
    "rujna",
    "listopada",
    "studenoga",
    "prosinca",
  ],
  sr: [
    "januara",
    "februara",
    "marta",
    "aprila",
    "maja",
    "juna",
    "jula",
    "avgusta",
    "septembra",
    "oktobra",
    "novembra",
    "decembra",
  ],
  bs: [
    "januara",
    "februara",
    "marta",
    "aprila",
    "maja",
    "juna",
    "jula",
    "augusta",
    "septembra",
    "oktobra",
    "novembra",
    "decembra",
  ],
  // Capitalised - German nouns are, and these render inside a sentence.
  de: [
    "Januar",
    "Februar",
    "März",
    "April",
    "Mai",
    "Juni",
    "Juli",
    "August",
    "September",
    "Oktober",
    "November",
    "Dezember",
  ],
  da: [
    "januar",
    "februar",
    "marts",
    "april",
    "maj",
    "juni",
    "juli",
    "august",
    "september",
    "oktober",
    "november",
    "december",
  ],
  nb: [
    "januar",
    "februar",
    "mars",
    "april",
    "mai",
    "juni",
    "juli",
    "august",
    "september",
    "oktober",
    "november",
    "desember",
  ],
  sv: [
    "januari",
    "februari",
    "mars",
    "april",
    "maj",
    "juni",
    "juli",
    "augusti",
    "september",
    "oktober",
    "november",
    "december",
  ],
  // Partitive, which is the form Finnish dates take.
  fi: [
    "tammikuuta",
    "helmikuuta",
    "maaliskuuta",
    "huhtikuuta",
    "toukokuuta",
    "kesäkuuta",
    "heinäkuuta",
    "elokuuta",
    "syyskuuta",
    "lokakuuta",
    "marraskuuta",
    "joulukuuta",
  ],
  nl: [
    "januari",
    "februari",
    "maart",
    "april",
    "mei",
    "juni",
    "juli",
    "augustus",
    "september",
    "oktober",
    "november",
    "december",
  ],
  fr: [
    "janvier",
    "février",
    "mars",
    "avril",
    "mai",
    "juin",
    "juillet",
    "août",
    "septembre",
    "octobre",
    "novembre",
    "décembre",
  ],
  es: [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ],
  it: [
    "gennaio",
    "febbraio",
    "marzo",
    "aprile",
    "maggio",
    "giugno",
    "luglio",
    "agosto",
    "settembre",
    "ottobre",
    "novembre",
    "dicembre",
  ],
  pt: [
    "janeiro",
    "fevereiro",
    "março",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
  ],
  el: [
    "Ιανουαρίου",
    "Φεβρουαρίου",
    "Μαρτίου",
    "Απριλίου",
    "Μαΐου",
    "Ιουνίου",
    "Ιουλίου",
    "Αυγούστου",
    "Σεπτεμβρίου",
    "Οκτωβρίου",
    "Νοεμβρίου",
    "Δεκεμβρίου",
  ],
};

/** "2024-02" -> "Φεβρουαρίου 2024" (el). Returns the input unchanged if it doesn't match. */
export function formatJoined(value: string, lang = "en"): string {
  const m = /^(\d{4})-(\d{1,2})$/.exec(value.trim());
  if (!m) return value;
  const year = Number(m[1]);
  const monthIdx = Number(m[2]) - 1;
  if (monthIdx < 0 || monthIdx > 11) return value;
  const months = MONTHS[lang] ?? MONTHS.en;
  return `${months[monthIdx]} ${year}`;
}

const LANG_FLAGS: Record<string, string> = {
  EL: "🇬🇷",
  EN: "🇬🇧",
  DE: "🇩🇪",
  IT: "🇮🇹",
  FR: "🇫🇷",
  ES: "🇪🇸",
  HR: "🇭🇷",
  SI: "🇸🇮",
  SR: "🇷🇸",
  BA: "🇧🇦",
};

export function languageFlag(code: string): string {
  return LANG_FLAGS[code.toUpperCase()] ?? "";
}

/**
 * Display a subscription price. OnlyFans denominates every subscription in USD
 * and bills subscribers in USD (converting at the card's rate at checkout), so
 * the directory shows the real USD figure on every tenant regardless of the
 * site's country — the stored `price` is the raw USD amount entered from
 * OnlyFans. Rendered "$9.99" via en-US; the bare fallback only fires if Intl
 * rejects the input.
 */
export function formatPrice(amount: number): string {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `$${amount.toFixed(2)}`;
  }
}

/** Approx daily cost from a monthly price, in USD. */
export function pricePerDay(monthly: number): string {
  return formatPrice(monthly / 30);
}

/**
 * Truncate to at most `max` characters without splitting a word: cut at the
 * last space before the limit and append an ellipsis. Used for meta
 * descriptions built from free-text bios.
 */
export function truncateAtWord(text: string, max = 155): string {
  const s = text.trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > max * 0.5 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

/**
 * Parse a human subscriber count like "12.4k" into a number for sorting.
 * "12.4k" -> 12400, "1.2M" -> 1200000, "482" -> 482. Empty string means
 * "not disclosed" and sorts below any disclosed count.
 */
export function parseSubscribers(s: string): number {
  if (!s) return 0;
  const n = parseFloat(s);
  if (Number.isNaN(n)) return 0;
  const suffix = s.trim().slice(-1).toLowerCase();
  return n * (suffix === "m" ? 1_000_000 : suffix === "k" ? 1000 : 1);
}

/** "2024-02" -> "2024"; falls back to the humanized join date if no year prefix. */
export function joinedYear(value: string): string {
  return (value || "").slice(0, 4) || formatJoined(value);
}

/** Crude "fast responder" check from human strings like "< 1h", "< 30min", "< 24h". */
export function isFastResponder(responseTime: string): boolean {
  const s = responseTime.toLowerCase();
  if (s.includes("min")) return true;
  const h = /<\s*(\d+)\s*h/.exec(s);
  if (h && Number(h[1]) <= 2) return true;
  return false;
}
