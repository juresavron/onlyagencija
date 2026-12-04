import type { enDirectory } from "./en.directory";

// Danish catalog — DIRECTORY area. Identical keys to en.directory (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// {demonym} is the -e (definite/plural) adjective form ("danske"), so it may
// occupy only slots that require that form: any plural ("{demonym} modeller")
// or a singular after a definite determiner ("den {demonym} model"). It must
// NEVER stand in an INDEFINITE singular slot — "en {demonym} model" would need
// the uninflected "dansk", which this single shared token cannot supply.
// {city} interpolates unchanged.
export const daDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Der er endnu ingen offentliggjorte profiler.",
  "dir.empty.launchBody": "Foreslå en profil eller rettelse.",
  "dir.creators.metaTitle": "OnlyFans {country} — Creatorprofiler | {site}",
  "dir.creators.metaDesc":
    "Se hele kataloget på {site}. Filtrér OnlyFans {country}-profiler efter navn, by eller kategori, og sammenlign tilgængelige abonnementspriser.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Creatorprofiler",
  "dir.creators.lead": "{count} resultater i {site}-kataloget.",
  "dir.search.placeholder": "Søg efter navn, brugernavn eller kategori…",
  "dir.search.label": "Søg efter modeller",
  "dir.search.clear": "Ryd søgning",
  "dir.sort.label": "Sortér",
  "dir.sort.popular": "Anbefalede",
  "dir.sort.new": "Nyeste",
  "dir.sort.priceAsc": "Pris: laveste først",
  "dir.sort.priceDesc": "Pris: højeste først",
  "dir.sort.alpha": "Alfabetisk",
  "dir.filter.city": "By",
  "dir.filter.category": "Kategori",
  "dir.filter.all": "Alle",
  "dir.filter.searchTerm": "»{q}«",
  "dir.filter.clearAll": "Ryd alt",
  "dir.results.one": "{count} resultat",
  "dir.results.many": "{count} resultater",
  "dir.empty.title": "Ingen resultater",
  "dir.empty.body":
    "Prøv et andet søgeord, en anden by eller kategori — eller ryd alle filtre.",
  "dir.empty.reset": "Nulstil filtre",
  "dir.backHome": "Tilbage til forsiden",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Modeller efter by | {site}",
  "dir.cities.metaDesc":
    "Søg efter profiler efter navn, kategori eller by. Se tilgængelige beskrivelser, priser og links.",
  "dir.cities.h1": "Modeller efter by",
  "dir.cities.lead": "Gennemse modeller efter placering.",
  "dir.cities.empty": "Der er endnu ingen offentliggjorte profiler.",
  "dir.cities.profiles": "profiler",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profiler angivet for {city} på {site}. Se tilgængelige beskrivelser, priser og links.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profiler angivet for {city} på {site}. Se tilgængelige beskrivelser, priser og links. Kontrollér aktuelle oplysninger på creatorens officielle side.",
  "dir.city.sectionTitle": "Creatorprofiler",
  "dir.city.notFound": "By ikke fundet",
  "dir.city.emptyTitle": "Der er endnu ingen offentliggjorte profiler.",
  "dir.city.emptyBody":
    "Der er endnu ingen offentliggjorte profiler. Foreslå en profil eller rettelse.",
  "dir.city.addProfile": "Tilføj din profil",
  "dir.city.allCities": "Se alle byer",
  "dir.city.meanwhileTitle": "Imens kan du opdage disse modeller",
  "dir.city.allCreators": "Alle modeller",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Se tilgængelige beskrivelser, priser og links. {site}.",
  "dir.category.h1": "{category} — Creatorprofiler",
  "dir.category.lead": "{count} {category}-profiler i {site}-kataloget.",
  "dir.category.empty": "Der er endnu ingen offentliggjorte profiler.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Se tilgængelige beskrivelser, priser og links. Kontrollér aktuelle oplysninger på creatorens officielle side.",
  "dir.free.h1": "Gratis — Creatorprofiler",
  "dir.free.lead":
    "{count} modeller med gratis prøveperiode eller gratis abonnement.",
  "dir.free.empty": "Der er i øjeblikket ingen gratis profiler på listen.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Seneste tilføjelser til kataloget | {site}",
  "dir.new.metaDesc":
    "Seneste tilføjelser til kataloget — {site}. Se tilgængelige beskrivelser, priser og links.",
  "dir.new.h1": "Seneste tilføjelser til kataloget",
  "dir.new.lead": "De seneste tilføjelser til {site}-kataloget.",
  "dir.new.addedOn": "Tilføjet {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: sådan vælger du de bedste profiler | {site}",
  "dir.best.metaDesc":
    "Sammenlign priser, officielle links og udvælgelseskriterier. Anbefalingerne omfatter også promoverede placeringer.",
  "dir.best.h1": "OnlyFans {country}: sådan vælger du de bedste profiler",
  "dir.best.lead": "Vores udvalg af {count} profiler på {site}.",
  "dir.best.methodology":
    "Anbefalinger kombinerer redaktionelt udvalg, betalte placeringer og offentlige profilstatistikker.",
  "dir.best.criterion":
    "Anbefalinger kombinerer redaktionelt udvalg, betalte placeringer og offentlige profilstatistikker.",
  "dir.best.rank": "Placering {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profiler i {site}-kataloget.",

  // ----- Creator card -----
  "dir.card.trending": "Fremhævet",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profillink kontrolleret",
  "dir.card.viewProfile": "Se profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, abonnementsoplysninger og links på {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, abonnementsoplysninger og links på {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profil ikke fundet",
  "profile.loading": "Indlæser…",
  "profile.breadcrumbAria": "Brødkrumme",
  "profile.free": "Gratis",
  "profile.perMonth": "/md.",
  "profile.cta": "Eksklusivt indhold",
  "profile.cta.free": "Eksklusivt indhold · Gratis",
  "profile.cta.withPrice": "Eksklusivt indhold · {price}",
  "profile.trialLabel": "Gratis prøveperiode",
  "profile.price.recordedNotice":
    "Angivet pris; bekræft den aktuelle pris og eventuelle prøvevilkår på den officielle konto.",
  "profile.fact.checkedOn": "Kontrolleret {date}.",
  "profile.fact.source": "Kilde",
  "profile.subscriptionLabel": "Månedligt abonnement",
  "profile.stats.subscribers": "Abonnenter",
  "profile.stats.likes": "Synes godt om",
  "profile.stats.posts": "Opslag",
  "profile.stats.media": "Medier",
  "profile.stats.response": "Svartid",
  "profile.stats.languages": "Sprog",
  "profile.stats.activeSince": "Aktiv siden",
  "profile.stats.undisclosed": "Ikke oplyst",
  "profile.linkSoon": "Link tilgængeligt snart",
  "profile.external": "Åbner på en ekstern platform",
  "profile.share": "Del",
  "profile.shareProfile": "Del profil",
  "profile.copied": "Kopieret",
  "profile.linkCopied": "Link kopieret",
  "profile.about": "Om modellen",
  "profile.bio.fallback":
    "{name}: profil, abonnementsoplysninger og links på {site}.",
  "profile.bio.speaks": ", taler {languages}",
  "profile.report": "Anmeld profil",
  "profile.report.subject": "Anmeldelse af profil: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Anmod om fjernelse",
  "profile.removal.subject": "Anmodning om fjernelse af profil: {name}",
  "profile.removal.confirm":
    "Jeg er den viste person eller dennes bemyndigede repræsentant.",
  "profile.removal.intro":
    "Bekræft din identitet, så gennemgår og fjerner vi denne opførelse. Verificerede anmodninger behandles inden for 48 timer.",
  "profile.removal.message":
    "Jeg anmoder om fjernelse af denne profil: {url}. Jeg bekræfter, at jeg er den viste person eller dennes bemyndigede repræsentant.",
  "profile.similar.discover": "Opdag",
  "profile.similar.moreFrom": "Flere fra {city}",
  "profile.similar.popular": "Anbefalede",
  "profile.similar.title": "Lignende modeller",
  "profile.similar.seeAll": "Se alle",
  "profile.verifiedPage": "Profillink kontrolleret",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "siden {year}",
  "profile.age": "{age} år",
} as const;
