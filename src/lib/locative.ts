// Tenant-safe city display names for prose ("from {city}", "creators in
// {city}").
//
// Some languages decline city names inside such phrases (Slavic genitive /
// locative forms), and this module is the future home for those per-language
// declension tables. Greek reads fine with plain nominative city names for
// now, so the gr tenant intentionally returns the name unchanged — nothing
// may feed Greek cities through a declension table expecting another
// language's grammar.
import type { SiteConfig } from "@/tenants";
import type { Locale } from "@/i18n";

/**
 * Per-LANGUAGE declined city forms, keyed by nominative name. Deliberately
 * empty today: populate a language's table only when a tenant using that
 * language launches and its copy needs declined forms.
 */
const CITY_PROSE_FORMS: Record<string, Record<string, string>> = {};

/** An undisclosed location is unknown; never imply nationwide residence. */
const UNDISCLOSED_LOCATION: Record<Locale, string> = {
  en: "Location not disclosed",
  hr: "Lokacija nije navedena",
  bs: "Lokacija nije navedena",
  sr: "Lokacija nije navedena",
  el: "Η τοποθεσία δεν έχει δηλωθεί",
  it: "Località non indicata",
  de: "Ort nicht angegeben",
  es: "Ubicación no indicada",
  "es-MX": "Ubicación no indicada",
  fr: "Lieu non renseigné",
  pl: "Lokalizacja niepodana",
  nl: "Locatie niet vermeld",
  cs: "Lokalita neuvedena",
  da: "Lokation ikke oplyst",
  fi: "Sijaintia ei ilmoitettu",
  pt: "Localização não indicada",
  nb: "Sted ikke oppgitt",
  sv: "Plats ej angiven",
};

/** True when a stored city value means "not disclosed" (empty or a dash). */
export function isUndisclosedCity(name: string | null | undefined): boolean {
  const v = (name ?? "").trim();
  return v === "" || /^[-–—]+$/.test(v);
}

/**
 * The city name as it should appear inside prose for a tenant. Undisclosed
 * locations become the localized unknown-location label; otherwise returns the
 * declined form when the tenant's language defines one, else the nominative
 * name as-is (correct for Greek today). Surrounding whitespace is trimmed so
 * stray data like "Split " never renders (or slugs) differently from "Split".
 */
export function cityDisplay(tenant: SiteConfig, name: string): string {
  if (isUndisclosedCity(name)) {
    return (
      UNDISCLOSED_LOCATION[tenant.locale.lang as Locale] ??
      UNDISCLOSED_LOCATION.en
    );
  }
  const trimmed = name.trim();
  return CITY_PROSE_FORMS[tenant.locale.lang]?.[trimmed] ?? trimmed;
}
