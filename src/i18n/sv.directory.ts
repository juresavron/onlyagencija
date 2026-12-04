import type { enDirectory } from "./en.directory";

// Swedish catalog — DIRECTORY area. Identical keys to en.directory (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// Machine-drafted, natural-tone Swedish; MUST be reviewed by a native speaker
// before launch (launch gate).
//
// {demonym} is the plural/definite adjective form ("svenska"), so it may sit
// only in plural slots ("{demonym} modeller") or after a definite determiner
// ("den {demonym} modellen") — never in an indefinite singular slot, which
// would need the uninflected "svensk". {city} interpolates unchanged, in the
// nominative; phrases that need a preposition use "i {city}" / "från {city}",
// which is case-safe for any Swedish place name.
export const svDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Inga profiler har publicerats ännu.",
  "dir.empty.launchBody": "Föreslå en profil eller rättelse.",
  "dir.creators.metaTitle": "OnlyFans {country} — Skaparprofiler | {site}",
  "dir.creators.metaDesc":
    "Hela katalogen hos {site}. Filtrera OnlyFans {country}-profiler efter namn, stad eller kategori och jämför tillgängliga prenumerationspriser.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Skaparprofiler",
  "dir.creators.lead": "{count} träffar i {site}-katalogen.",
  "dir.search.placeholder": "Sök på namn, användarnamn eller kategori…",
  "dir.search.label": "Sök efter modeller",
  "dir.search.clear": "Rensa sökningen",
  "dir.sort.label": "Sortera",
  "dir.sort.popular": "Rekommenderade",
  "dir.sort.new": "Nyaste",
  "dir.sort.priceAsc": "Pris: lägsta först",
  "dir.sort.priceDesc": "Pris: högsta först",
  "dir.sort.alpha": "Alfabetiskt",
  "dir.filter.city": "Stad",
  "dir.filter.category": "Kategori",
  "dir.filter.all": "Alla",
  "dir.filter.searchTerm": "”{q}”",
  "dir.filter.clearAll": "Rensa allt",
  "dir.results.one": "{count} träff",
  "dir.results.many": "{count} träffar",
  "dir.empty.title": "Inga träffar",
  "dir.empty.body":
    "Prova ett annat sökord, en annan stad eller kategori — eller rensa alla filter.",
  "dir.empty.reset": "Återställ filtren",
  "dir.backHome": "Tillbaka till startsidan",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Modeller efter stad | {site}",
  "dir.cities.metaDesc":
    "Sök efter profiler efter namn, kategori eller stad. Se tillgängliga beskrivningar, priser och länkar.",
  "dir.cities.h1": "Modeller efter stad",
  "dir.cities.lead": "Bläddra bland modeller efter ort.",
  "dir.cities.empty": "Inga profiler har publicerats ännu.",
  "dir.cities.profiles": "profiler",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profiler listade för {city} på {site}. Se tillgängliga beskrivningar, priser och länkar.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profiler listade för {city} på {site}. Se tillgängliga beskrivningar, priser och länkar. Kontrollera aktuella uppgifter på skaparens officiella sida.",
  "dir.city.sectionTitle": "Skaparprofiler",
  "dir.city.notFound": "Staden hittades inte",
  "dir.city.emptyTitle": "Inga profiler har publicerats ännu.",
  "dir.city.emptyBody":
    "Inga profiler har publicerats ännu. Föreslå en profil eller rättelse.",
  "dir.city.addProfile": "Lägg till din profil",
  "dir.city.allCities": "Se alla städer",
  "dir.city.meanwhileTitle": "Under tiden kan du upptäcka de här modellerna",
  "dir.city.allCreators": "Alla modeller",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Se tillgängliga beskrivningar, priser och länkar. {site}.",
  "dir.category.h1": "{category} — Skaparprofiler",
  "dir.category.lead": "{count} {category}-profiler i {site}-katalogen.",
  "dir.category.empty": "Inga profiler har publicerats ännu.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Se tillgängliga beskrivningar, priser och länkar. Kontrollera aktuella uppgifter på skaparens officiella sida.",
  "dir.free.h1": "Gratis — Skaparprofiler",
  "dir.free.lead":
    "{count} modeller med gratis provperiod eller gratis prenumeration.",
  "dir.free.empty": "Inga gratisprofiler är listade för tillfället.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Senaste tilläggen i katalogen | {site}",
  "dir.new.metaDesc":
    "Senaste tilläggen i katalogen — {site}. Se tillgängliga beskrivningar, priser och länkar.",
  "dir.new.h1": "Senaste tilläggen i katalogen",
  "dir.new.lead": "De senaste tillskotten i {site}-katalogen.",
  "dir.new.addedOn": "Tillagd {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: så väljer du de bästa profilerna | {site}",
  "dir.best.metaDesc":
    "Jämför priser, officiella länkar och urvalskriterier. Rekommendationerna innehåller även betalda placeringar.",
  "dir.best.h1": "OnlyFans {country}: så väljer du de bästa profilerna",
  "dir.best.lead": "Vårt urval av {count} profiler på {site}.",
  "dir.best.methodology":
    "Rekommendationerna kombinerar redaktionellt urval, betalda placeringar och offentlig profilstatistik.",
  "dir.best.criterion":
    "Rekommendationerna kombinerar redaktionellt urval, betalda placeringar och offentlig profilstatistik.",
  "dir.best.rank": "Plats {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profiler i {site}-katalogen.",

  // ----- Creator card -----
  "dir.card.trending": "Utvalt",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profillänk kontrollerad",
  "dir.card.viewProfile": "Visa profilen",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, abonnemangsinformation och länkar på {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, abonnemangsinformation och länkar på {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profilen hittades inte",
  "profile.loading": "Laddar…",
  "profile.breadcrumbAria": "Brödsmulor",
  "profile.free": "Gratis",
  "profile.perMonth": "/mån",
  "profile.cta": "Exklusivt innehåll",
  "profile.cta.free": "Exklusivt innehåll · Gratis",
  "profile.cta.withPrice": "Exklusivt innehåll · {price}",
  "profile.trialLabel": "Gratis provperiod",
  "profile.price.recordedNotice":
    "Angivet pris; bekräfta aktuellt pris och eventuella provvillkor på det officiella kontot.",
  "profile.fact.checkedOn": "Kontrollerat {date}.",
  "profile.fact.source": "Källa",
  "profile.subscriptionLabel": "Månadsprenumeration",
  "profile.stats.subscribers": "Prenumeranter",
  "profile.stats.likes": "Gillamarkeringar",
  "profile.stats.posts": "Inlägg",
  "profile.stats.media": "Media",
  "profile.stats.response": "Svarstid",
  "profile.stats.languages": "Språk",
  "profile.stats.activeSince": "Aktiv sedan",
  "profile.stats.undisclosed": "Ej angivet",
  "profile.linkSoon": "Länken kommer snart",
  "profile.external": "Öppnas på en extern plattform",
  "profile.share": "Dela",
  "profile.shareProfile": "Dela profilen",
  "profile.copied": "Kopierad",
  "profile.linkCopied": "Länken är kopierad",
  "profile.about": "Om modellen",
  "profile.bio.fallback":
    "{name}: profil, abonnemangsinformation och länkar på {site}.",
  "profile.bio.speaks": ", talar {languages}",
  "profile.report": "Anmäl profilen",
  "profile.report.subject": "Anmälan av profil: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Begär borttagning",
  "profile.removal.subject": "Begäran om borttagning av profil: {name}",
  "profile.removal.confirm":
    "Jag är personen som visas, eller dennes behöriga ombud.",
  "profile.removal.intro":
    "Bekräfta din identitet, så granskar och tar vi bort den här posten. Bekräftade begäranden hanteras inom 48 timmar.",
  "profile.removal.message":
    "Jag begär att den här profilen tas bort: {url}. Jag bekräftar att jag är personen som visas, eller dennes behöriga ombud.",
  "profile.similar.discover": "Upptäck",
  "profile.similar.moreFrom": "Fler från {city}",
  "profile.similar.popular": "Rekommenderade",
  "profile.similar.title": "Liknande modeller",
  "profile.similar.seeAll": "Se alla",
  "profile.verifiedPage": "Profillänk kontrollerad",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "sedan {year}",
  "profile.age": "{age} år",
} as const;
