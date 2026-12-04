import type { enDirectory } from "./en.directory";

// Croatian catalog for the DIRECTORY area — identical keys to en.directory.ts
// (enforced by the Record type below). Machine-drafted, natural-tone Croatian;
// MUST be reviewed by a native speaker before launch (launch gate). City names
// interpolate in nominative, so phrases use the case-safe "iz grada {city}"
// construct where a preposition is needed. Tenant-injected {country}
// (nominative) appears ONLY in the frozen apposition "OnlyFans {country}";
// {demonym} is a preposed feminine plural adjective used before "kreatorice"
// in nominative/accusative slots (or the identical gen. sg. fem. form).
export const hrDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Još nema objavljenih profila.",
  "dir.empty.launchBody": "Predloži profil ili ispravak.",
  "dir.creators.metaTitle": "OnlyFans {country} — Profili kreatorica | {site}",
  "dir.creators.metaDesc":
    "Pregledaj cijeli imenik {site}. Filtriraj OnlyFans {country} profile po imenu, gradu ili kategoriji i usporedi dostupne cijene pretplate.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Profili kreatorica",
  "dir.creators.lead": "{count} rezultata u imeniku {site}.",
  "dir.search.placeholder": "Pretraži po imenu, handleu ili kategoriji…",
  "dir.search.label": "Pretraži kreatorice",
  "dir.search.clear": "Očisti pretragu",
  "dir.sort.label": "Sortiraj",
  "dir.sort.popular": "Preporučeno",
  "dir.sort.new": "Najnovije",
  "dir.sort.priceAsc": "Cijena: od najniže",
  "dir.sort.priceDesc": "Cijena: od najviše",
  "dir.sort.alpha": "Abecedno",
  "dir.filter.city": "Grad",
  "dir.filter.category": "Kategorija",
  "dir.filter.all": "Sve",
  "dir.filter.searchTerm": "„{q}”",
  "dir.filter.clearAll": "Očisti sve",
  "dir.results.one": "{count} rezultat",
  "dir.results.many": "{count} rezultata",
  "dir.empty.title": "Nema rezultata",
  "dir.empty.body":
    "Pokušaj s drugim pojmom, gradom ili kategorijom — ili poništi sve filtre.",
  "dir.empty.reset": "Poništi filtre",
  "dir.backHome": "Natrag na početnu",

  // ----- Cities index -----
  "dir.cities.metaTitle":
    "OnlyFans {country} — Kreatorice po gradovima | {site}",
  "dir.cities.metaDesc":
    "Pretraži profile po imenu, kategoriji ili gradu. Pregledaj dostupne opise, cijene i poveznice.",
  "dir.cities.h1": "Kreatorice po gradovima",
  "dir.cities.lead": "Pregledaj kreatorice po lokaciji.",
  "dir.cities.empty": "Još nema objavljenih profila.",
  "dir.cities.profiles": "profila",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profila navedenih za {city} u imeniku {site}. Pregledaj dostupne opise, cijene i poveznice.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profila navedenih za {city} u imeniku {site}. Pregledaj dostupne opise, cijene i poveznice. Aktualne podatke provjeri na službenoj stranici kreatorice.",
  "dir.city.sectionTitle": "Profili kreatorica",
  "dir.city.notFound": "Grad nije pronađen",
  "dir.city.emptyTitle": "Još nema objavljenih profila.",
  "dir.city.emptyBody":
    "Još nema objavljenih profila. Predloži profil ili ispravak.",
  "dir.city.addProfile": "Dodaj svoj profil",
  "dir.city.allCities": "Prikaži sve gradove",
  "dir.city.meanwhileTitle": "U međuvremenu, otkrij ove kreatorice",
  "dir.city.allCreators": "Sve kreatorice",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Pregledaj dostupne opise, cijene i poveznice. {site}.",
  "dir.category.h1": "{category} — Profili kreatorica",
  "dir.category.lead":
    "{count} profila u kategoriji {category} u imeniku {site}.",
  "dir.category.empty": "Još nema objavljenih profila.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Besplatno | {site}",
  "dir.free.metaDesc":
    "Besplatno — Pregledaj dostupne opise, cijene i poveznice. Aktualne podatke provjeri na službenoj stranici kreatorice.",
  "dir.free.h1": "Besplatno — Profili kreatorica",
  "dir.free.lead":
    "{count} kreatorica s besplatnom probom ili besplatnom pretplatom.",
  "dir.free.empty": "Trenutačno nema navedenih besplatnih profila.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle": "OnlyFans {country} — Najnoviji dodaci imeniku | {site}",
  "dir.new.metaDesc":
    "Najnoviji dodaci imeniku — {site}. Pregledaj dostupne opise, cijene i poveznice.",
  "dir.new.h1": "Najnoviji dodaci imeniku",
  "dir.new.lead": "Najnoviji profili u imeniku {site}.",
  "dir.new.addedOn": "Dodano {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: kako odabrati najbolje profile | {site}",
  "dir.best.metaDesc":
    "Usporedi cijene, službene poveznice i kriterije za odabir profila. Preporuke uključuju i promovirane pozicije.",
  "dir.best.h1": "OnlyFans {country}: kako odabrati najbolje profile",
  "dir.best.lead": "Naš izbor {count} profila na {site}.",
  "dir.best.methodology":
    "Preporuke kombiniraju urednički izbor, plaćene pozicije i javne statistike profila.",
  "dir.best.criterion":
    "Preporuke kombiniraju urednički izbor, plaćene pozicije i javne statistike profila.",
  "dir.best.rank": "Mjesto {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profila u imeniku {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Izdvojeno",
  "dir.card.free": "Besplatno",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Poveznica profila provjerena",
  "dir.card.viewProfile": "Pogledaj profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, podaci o pretplati i poveznice u imeniku {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, podaci o pretplati i poveznice u imeniku {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profil nije pronađen",
  "profile.loading": "Učitavanje…",
  "profile.breadcrumbAria": "Navigacijska putanja",
  "profile.free": "Besplatno",
  "profile.perMonth": "/mj.",
  "profile.cta": "Ekskluzivni sadržaj",
  "profile.cta.free": "Ekskluzivni sadržaj · Besplatno",
  "profile.cta.withPrice": "Ekskluzivni sadržaj · {price}",
  "profile.trialLabel": "Besplatno probno razdoblje",
  "profile.price.recordedNotice":
    "Navedena cijena; aktualnu cijenu i uvjete probnog razdoblja provjeri na službenom profilu.",
  "profile.fact.checkedOn": "Provjereno {date}.",
  "profile.fact.source": "Izvor",
  "profile.subscriptionLabel": "Mjesečna pretplata",
  "profile.stats.subscribers": "Pretplatnici",
  "profile.stats.likes": "Lajkovi",
  "profile.stats.posts": "Objave",
  "profile.stats.media": "Mediji",
  "profile.stats.response": "Odgovor",
  "profile.stats.languages": "Jezici",
  "profile.stats.activeSince": "Aktivna od",
  "profile.stats.undisclosed": "Nije objavljeno",
  "profile.linkSoon": "Poveznica uskoro dostupna",
  "profile.external": "Otvara se na vanjskoj platformi",
  "profile.share": "Podijeli",
  "profile.shareProfile": "Podijeli profil",
  "profile.copied": "Kopirano",
  "profile.linkCopied": "Poveznica kopirana",
  "profile.about": "O kreatorici",
  "profile.bio.fallback":
    "{name}: profil, podaci o pretplati i poveznice u imeniku {site}.",
  "profile.bio.speaks": ", govori {languages}",
  "profile.report": "Prijavi profil",
  "profile.report.subject": "Prijava profila: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Zatraži uklanjanje",
  "profile.removal.subject": "Zahtjev za uklanjanje profila: {name}",
  "profile.removal.confirm":
    "Ja sam osoba prikazana na profilu ili njezina ovlaštena predstavnica.",
  "profile.removal.intro":
    "Potvrdi svoj identitet pa ćemo pregledati i ukloniti ovaj profil. Potvrđene zahtjeve rješavamo u roku od 48 sati.",
  "profile.removal.message":
    "Tražim uklanjanje ovog profila: {url}. Potvrđujem da sam osoba prikazana na profilu ili njezina ovlaštena predstavnica.",
  "profile.similar.discover": "Otkrij",
  "profile.similar.moreFrom": "Još iz grada {city}",
  "profile.similar.popular": "Preporučeno",
  "profile.similar.title": "Slične kreatorice",
  "profile.similar.seeAll": "Prikaži sve",
  "profile.verifiedPage": "Poveznica profila provjerena",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "od {year}",
  "profile.age": "{age} god.",
};
