// Cloudflare's ICU data can format bs-BA month names as "M10" even when
// Node renders them correctly. Keep Bosnian dates deterministic on both.
const BOSNIAN_MONTHS = [
  "januar",
  "februar",
  "mart",
  "april",
  "maj",
  "juni",
  "juli",
  "august",
  "septembar",
  "oktobar",
  "novembar",
  "decembar",
];

export function formatLocalizedMonth(
  date: Date,
  locale: string,
  timeZone: string,
): string {
  if (/^bs(?:-|$)/i.test(locale)) {
    const parts = new Intl.DateTimeFormat("en-GB", {
      month: "numeric",
      year: "numeric",
      timeZone,
    }).formatToParts(date);
    const month = Number(parts.find((p) => p.type === "month")?.value);
    const year = parts.find((p) => p.type === "year")?.value;
    return `${BOSNIAN_MONTHS[month - 1]} ${year}`;
  }
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone,
  }).format(date);
}
