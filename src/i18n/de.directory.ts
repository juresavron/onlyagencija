import type { enDirectory } from "./en.directory";

// German catalog for the DIRECTORY area — identical keys to en.directory.ts
// (enforced by the Record type below). Machine-drafted, natural-tone German
// in the informal "du" used across the site; MUST be reviewed by a native
// speaker before launch. Serves the DE/AT/CH tenants; country flavor comes
// from the tenant-injected {country} ("Deutschland"/"Österreich"/"Schweiz")
// and {demonym} ("deutsche"/"österreichische"/"Schweizer") placeholders.
// {country} ONLY in the frozen apposition "OnlyFans {country}" (never after
// a preposition); {demonym} only in slots where all three values decline
// correctly, never sentence-initial. Concretely: the token is a BARE adjective
// whose ending is already fixed (-e / indeclinable "Schweizer"), so it may sit
// ONLY in slots that require the -e ending — determiner-less plural
// nominative/accusative ("{demonym} Models"), or a feminine/neuter singular
// nominative, with or without a definite article ("das {demonym} Verzeichnis",
// "{demonym} Creatorin"). It must NEVER land in a dative/genitive slot or in a
// weak plural after a definite article ("die neuesten {demonym} Models") —
// both of those need -en, which one shared de/at/ch token cannot supply.
// {city} interpolates unchanged.
export const deDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Noch keine Profile veröffentlicht.",
  "dir.empty.launchBody": "Schlage ein Profil oder eine Korrektur vor.",
  "dir.creators.metaTitle": "OnlyFans {country} — Creator-Profile | {site}",
  "dir.creators.metaDesc":
    "Das gesamte Verzeichnis von {site}: OnlyFans {country} nach Name, Stadt oder Kategorie filtern und verfügbare Abopreise vergleichen.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Creator-Profile",
  "dir.creators.lead": "{count} Ergebnisse im {site}-Verzeichnis.",
  "dir.search.placeholder": "Suche nach Name, Handle oder Kategorie…",
  "dir.search.label": "Models suchen",
  "dir.search.clear": "Suche löschen",
  "dir.sort.label": "Sortieren",
  "dir.sort.popular": "Empfohlen",
  "dir.sort.new": "Neueste",
  "dir.sort.priceAsc": "Preis: aufsteigend",
  "dir.sort.priceDesc": "Preis: absteigend",
  "dir.sort.alpha": "Alphabetisch",
  "dir.filter.city": "Stadt",
  "dir.filter.category": "Kategorie",
  "dir.filter.all": "Alle",
  "dir.filter.searchTerm": "„{q}“",
  "dir.filter.clearAll": "Alle zurücksetzen",
  "dir.results.one": "{count} Ergebnis",
  "dir.results.many": "{count} Ergebnisse",
  "dir.empty.title": "Keine Ergebnisse",
  "dir.empty.body":
    "Versuch es mit einem anderen Begriff, einer anderen Stadt oder Kategorie — oder setz alle Filter zurück.",
  "dir.empty.reset": "Filter zurücksetzen",
  "dir.backHome": "Zurück zur Startseite",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Models nach Stadt | {site}",
  "dir.cities.metaDesc":
    "Suche Profile nach Name, Kategorie oder Stadt. Entdecke verfügbare Beschreibungen, Preise und Links.",
  "dir.cities.h1": "Models nach Stadt",
  "dir.cities.lead": "Entdecke Models nach Standort.",
  "dir.cities.empty": "Noch keine Profile veröffentlicht.",
  "dir.cities.profiles": "Profile",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} Profile für {city} auf {site}. Entdecke verfügbare Beschreibungen, Preise und Links.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} Profile für {city} auf {site}. Entdecke verfügbare Beschreibungen, Preise und Links. Prüfe aktuelle Angaben auf der offiziellen Seite des Creators.",
  "dir.city.sectionTitle": "Creator-Profile",
  "dir.city.notFound": "Stadt nicht gefunden",
  "dir.city.emptyTitle": "Noch keine Profile veröffentlicht.",
  "dir.city.emptyBody":
    "Noch keine Profile veröffentlicht. Schlage ein Profil oder eine Korrektur vor.",
  "dir.city.addProfile": "Trag dein Profil ein",
  "dir.city.allCities": "Alle Städte ansehen",
  "dir.city.meanwhileTitle": "Entdecke inzwischen diese Models",
  "dir.city.allCreators": "Alle Models",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Entdecke verfügbare Beschreibungen, Preise und Links. {site}.",
  "dir.category.h1": "{category} — Creator-Profile",
  "dir.category.lead": "{count} {category}-Profile im {site}-Verzeichnis.",
  "dir.category.empty": "Noch keine Profile veröffentlicht.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Entdecke verfügbare Beschreibungen, Preise und Links. Prüfe aktuelle Angaben auf der offiziellen Seite des Creators.",
  "dir.free.h1": "Gratis — Creator-Profile",
  "dir.free.lead": "{count} Models mit Gratis-Testphase oder kostenlosem Abo.",
  "dir.free.empty": "Derzeit sind keine kostenlosen Profile gelistet.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Neueste Einträge im Verzeichnis | {site}",
  "dir.new.metaDesc":
    "Neueste Einträge im Verzeichnis — {site}. Entdecke verfügbare Beschreibungen, Preise und Links.",
  "dir.new.h1": "Neueste Einträge im Verzeichnis",
  "dir.new.lead": "Die neuesten Zugänge im {site}-Verzeichnis.",
  "dir.new.addedOn": "Hinzugefügt am {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: die besten Profile auswählen | {site}",
  "dir.best.metaDesc":
    "Vergleiche Preise, offizielle Links und Auswahlkriterien. Die Empfehlungen enthalten auch bezahlte Platzierungen.",
  "dir.best.h1": "OnlyFans {country}: die besten Profile auswählen",
  "dir.best.lead": "Unsere Auswahl von {count} Profilen auf {site}.",
  "dir.best.methodology":
    "Die Empfehlungen kombinieren redaktionelle Auswahl, bezahlte Platzierungen und öffentliche Profilstatistiken.",
  "dir.best.criterion":
    "Die Empfehlungen kombinieren redaktionelle Auswahl, bezahlte Platzierungen und öffentliche Profilstatistiken.",
  "dir.best.rank": "Platz {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} Profile im Verzeichnis {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Empfohlen",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profillink geprüft",
  "dir.card.viewProfile": "Profil ansehen",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: Profil, Abo-Informationen und Links auf {site}.",
  "profile.metaDesc.noCity":
    "{name}: Profil, Abo-Informationen und Links auf {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profil nicht gefunden",
  "profile.loading": "Wird geladen…",
  "profile.breadcrumbAria": "Brotkrümelnavigation",
  "profile.free": "Gratis",
  "profile.perMonth": "/Monat",
  "profile.cta": "Exklusive Inhalte",
  "profile.cta.free": "Exklusive Inhalte · Gratis",
  "profile.cta.withPrice": "Exklusive Inhalte · {price}",
  "profile.trialLabel": "Kostenlose Testphase",
  "profile.price.recordedNotice":
    "Angegebener Preis; bestätige den aktuellen Preis und etwaige Testbedingungen auf dem offiziellen Konto.",
  "profile.fact.checkedOn": "Geprüft am {date}.",
  "profile.fact.source": "Quelle",
  "profile.subscriptionLabel": "Monatsabo",
  "profile.stats.subscribers": "Abonnenten",
  "profile.stats.likes": "Likes",
  "profile.stats.posts": "Beiträge",
  "profile.stats.media": "Medien",
  "profile.stats.response": "Antwortzeit",
  "profile.stats.languages": "Sprachen",
  "profile.stats.activeSince": "Aktiv seit",
  "profile.stats.undisclosed": "Keine Angabe",
  "profile.linkSoon": "Link bald verfügbar",
  "profile.external": "Öffnet auf einer externen Plattform",
  "profile.share": "Teilen",
  "profile.shareProfile": "Profil teilen",
  "profile.copied": "Kopiert",
  "profile.linkCopied": "Link kopiert",
  "profile.about": "Über das Model",
  "profile.bio.fallback":
    "{name}: Profil, Abo-Informationen und Links auf {site}.",
  "profile.bio.speaks": ", spricht {languages}",
  "profile.report": "Profil melden",
  "profile.report.subject": "Profil melden: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Entfernung anfragen",
  "profile.removal.subject": "Antrag auf Profilentfernung: {name}",
  "profile.removal.confirm":
    "Ich bin die abgebildete Person oder deren bevollmächtigte Vertretung.",
  "profile.removal.intro":
    "Bestätige deine Identität, dann prüfen wir den Eintrag und entfernen ihn. Bestätigte Anfragen bearbeiten wir innerhalb von 48 Stunden.",
  "profile.removal.message":
    "Ich beantrage die Entfernung dieses Profils: {url}. Ich bestätige, dass ich die abgebildete Person oder deren bevollmächtigte Vertretung bin.",
  "profile.similar.discover": "Entdecken",
  "profile.similar.moreFrom": "Mehr aus {city}",
  "profile.similar.popular": "Empfohlen",
  "profile.similar.title": "Ähnliche Models",
  "profile.similar.seeAll": "Alle ansehen",
  "profile.verifiedPage": "Profillink geprüft",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "seit {year}",
  "profile.age": "{age} Jahre",
};
