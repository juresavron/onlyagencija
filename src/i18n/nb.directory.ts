import type { enDirectory } from "./en.directory";

// Norwegian Bokmål catalog — DIRECTORY area. Identical keys to en.directory
// (enforced by the Record type below). Country-neutral: country/city flavor
// lives in the tenant content pack, not here.
//
// Machine-drafted, natural-tone Bokmål; MUST be reviewed by a native speaker
// before launch (launch gate).
//
// {demonym} is the -e (definite/plural) adjective form ("norske"), so it may
// occupy only slots that require that form: any plural ("{demonym} modeller")
// or a singular after a definite determiner ("den {demonym} modellen"). It must
// NEVER stand in an INDEFINITE singular slot — "en {demonym} modell" would need
// the uninflected "norsk", which this single shared token cannot supply.
// {city} interpolates unchanged, in the nominative.
export const nbDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Ingen profiler er publisert ennå.",
  "dir.empty.launchBody": "Foreslå en profil eller rettelse.",
  "dir.creators.metaTitle": "OnlyFans {country} — Skaperprofiler | {site}",
  "dir.creators.metaDesc":
    "Hele katalogen hos {site}. Filtrer OnlyFans {country}-profiler etter navn, by eller kategori, og sammenlign tilgjengelige abonnementspriser.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Skaperprofiler",
  "dir.creators.lead": "{count} treff i {site}-katalogen.",
  "dir.search.placeholder": "Søk etter navn, brukernavn eller kategori…",
  "dir.search.label": "Søk etter modeller",
  "dir.search.clear": "Tøm søket",
  "dir.sort.label": "Sorter",
  "dir.sort.popular": "Anbefalte",
  "dir.sort.new": "Nyeste",
  "dir.sort.priceAsc": "Pris: laveste først",
  "dir.sort.priceDesc": "Pris: høyeste først",
  "dir.sort.alpha": "Alfabetisk",
  "dir.filter.city": "By",
  "dir.filter.category": "Kategori",
  "dir.filter.all": "Alle",
  "dir.filter.searchTerm": "«{q}»",
  "dir.filter.clearAll": "Tøm alt",
  "dir.results.one": "{count} treff",
  "dir.results.many": "{count} treff",
  "dir.empty.title": "Ingen treff",
  "dir.empty.body":
    "Prøv et annet søkeord, en annen by eller kategori — eller tøm alle filtre.",
  "dir.empty.reset": "Nullstill filtrene",
  "dir.backHome": "Tilbake til forsiden",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Modeller etter by | {site}",
  "dir.cities.metaDesc":
    "Søk etter profiler etter navn, kategori eller by. Se tilgjengelige beskrivelser, priser og lenker.",
  "dir.cities.h1": "Modeller etter by",
  "dir.cities.lead": "Bla gjennom modeller etter sted.",
  "dir.cities.empty": "Ingen profiler er publisert ennå.",
  "dir.cities.profiles": "profiler",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profiler oppført for {city} på {site}. Se tilgjengelige beskrivelser, priser og lenker.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profiler oppført for {city} på {site}. Se tilgjengelige beskrivelser, priser og lenker. Kontroller aktuelle opplysninger på skaperens offisielle side.",
  "dir.city.sectionTitle": "Skaperprofiler",
  "dir.city.notFound": "Fant ikke byen",
  "dir.city.emptyTitle": "Ingen profiler er publisert ennå.",
  "dir.city.emptyBody":
    "Ingen profiler er publisert ennå. Foreslå en profil eller rettelse.",
  "dir.city.addProfile": "Legg til profilen din",
  "dir.city.allCities": "Se alle byer",
  "dir.city.meanwhileTitle": "I mellomtiden kan du oppdage disse modellene",
  "dir.city.allCreators": "Alle modeller",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Se tilgjengelige beskrivelser, priser og lenker. {site}.",
  "dir.category.h1": "{category} — Skaperprofiler",
  "dir.category.lead": "{count} {category}-profiler i {site}-katalogen.",
  "dir.category.empty": "Ingen profiler er publisert ennå.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Se tilgjengelige beskrivelser, priser og lenker. Kontroller aktuelle opplysninger på skaperens offisielle side.",
  "dir.free.h1": "Gratis — Skaperprofiler",
  "dir.free.lead":
    "{count} modeller med gratis prøveperiode eller gratis abonnement.",
  "dir.free.empty": "Ingen gratisprofiler er oppført for øyeblikket.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Nyeste tillegg i katalogen | {site}",
  "dir.new.metaDesc":
    "Nyeste tillegg i katalogen — {site}. Se tilgjengelige beskrivelser, priser og lenker.",
  "dir.new.h1": "Nyeste tillegg i katalogen",
  "dir.new.lead": "De siste tilskuddene til {site}-katalogen.",
  "dir.new.addedOn": "Lagt til {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: slik velger du de beste profilene | {site}",
  "dir.best.metaDesc":
    "Sammenlign priser, offisielle lenker og utvalgskriterier. Anbefalingene inkluderer også promoterte plasseringer.",
  "dir.best.h1": "OnlyFans {country}: slik velger du de beste profilene",
  "dir.best.lead": "Vårt utvalg av {count} profiler på {site}.",
  "dir.best.methodology":
    "Anbefalingene kombinerer redaksjonelt utvalg, betalte plasseringer og offentlig profilstatistikk.",
  "dir.best.criterion":
    "Anbefalingene kombinerer redaksjonelt utvalg, betalte plasseringer og offentlig profilstatistikk.",
  "dir.best.rank": "Plass {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profiler i {site}-katalogen.",

  // ----- Creator card -----
  "dir.card.trending": "Fremhevet",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profillenke kontrollert",
  "dir.card.viewProfile": "Se profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, abonnementsinformasjon og lenker på {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, abonnementsinformasjon og lenker på {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Fant ikke profilen",
  "profile.loading": "Laster…",
  "profile.breadcrumbAria": "Brødsmuler",
  "profile.free": "Gratis",
  "profile.perMonth": "/mnd.",
  "profile.cta": "Eksklusivt innhold",
  "profile.cta.free": "Eksklusivt innhold · Gratis",
  "profile.cta.withPrice": "Eksklusivt innhold · {price}",
  "profile.trialLabel": "Gratis prøveperiode",
  "profile.price.recordedNotice":
    "Oppgitt pris; bekreft gjeldende pris og eventuelle prøvevilkår på den offisielle kontoen.",
  "profile.fact.checkedOn": "Kontrollert {date}.",
  "profile.fact.source": "Kilde",
  "profile.subscriptionLabel": "Månedlig abonnement",
  "profile.stats.subscribers": "Abonnenter",
  "profile.stats.likes": "Likerklikk",
  "profile.stats.posts": "Innlegg",
  "profile.stats.media": "Medier",
  "profile.stats.response": "Svartid",
  "profile.stats.languages": "Språk",
  "profile.stats.activeSince": "Aktiv siden",
  "profile.stats.undisclosed": "Ikke oppgitt",
  "profile.linkSoon": "Lenke tilgjengelig snart",
  "profile.external": "Åpnes på en ekstern plattform",
  "profile.share": "Del",
  "profile.shareProfile": "Del profilen",
  "profile.copied": "Kopiert",
  "profile.linkCopied": "Lenken er kopiert",
  "profile.about": "Om modellen",
  "profile.bio.fallback":
    "{name}: profil, abonnementsinformasjon og lenker på {site}.",
  "profile.bio.speaks": ", snakker {languages}",
  "profile.report": "Rapporter profilen",
  "profile.report.subject": "Rapportering av profil: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Be om fjerning",
  "profile.removal.subject": "Forespørsel om fjerning av profil: {name}",
  "profile.removal.confirm":
    "Jeg er personen som vises, eller vedkommendes fullmektig.",
  "profile.removal.intro":
    "Bekreft identiteten din, så gjennomgår og fjerner vi denne oppføringen. Bekreftede forespørsler behandles innen 48 timer.",
  "profile.removal.message":
    "Jeg ber om at denne profilen fjernes: {url}. Jeg bekrefter at jeg er personen som vises, eller vedkommendes fullmektig.",
  "profile.similar.discover": "Oppdag",
  "profile.similar.moreFrom": "Flere fra {city}",
  "profile.similar.popular": "Anbefalte",
  "profile.similar.title": "Lignende modeller",
  "profile.similar.seeAll": "Se alle",
  "profile.verifiedPage": "Profillenke kontrollert",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "siden {year}",
  "profile.age": "{age} år",
} as const;
