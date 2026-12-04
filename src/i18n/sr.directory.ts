import type { enDirectory } from "./en.directory";

// Serbian (Latin) translations for the DIRECTORY area — identical keys to
// en.directory (enforced by the Record type below). Machine-drafted; MUST be
// reviewed by a native speaker before launch (launch gate). Country flavor is
// tenant-injected: {country} arrives in NOMINATIVE and may appear ONLY in the
// frozen apposition "OnlyFans {country}"; {demonym} is a preposed feminine
// plural adjective ("{demonym} kreatorke"), usable only in nom./acc. fem. pl.
// slots or the form-identical gen. sg. fem. ("{demonym} scene"), and never
// sentence-initial. {city} is a nominative display name, so strings use the
// "iz grada {city}" pattern to avoid declining the placeholder.
export const srDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Još nema objavljenih profila.",
  "dir.empty.launchBody": "Predloži profil ili ispravku.",
  "dir.creators.metaTitle": "OnlyFans {country} — Profili kreatorki | {site}",
  "dir.creators.metaDesc":
    "Pregledaj ceo imenik {site}. Filtriraj OnlyFans {country} profile po imenu, gradu ili kategoriji i uporedi dostupne cene pretplate.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Profili kreatorki",
  "dir.creators.lead": "{count} rezultata u imeniku {site}.",
  "dir.search.placeholder": "Pretraži po imenu, handle-u ili kategoriji…",
  "dir.search.label": "Pretraga kreatorki",
  "dir.search.clear": "Obriši pretragu",
  "dir.sort.label": "Sortiraj",
  "dir.sort.popular": "Preporučeno",
  "dir.sort.new": "Najnovije",
  "dir.sort.priceAsc": "Cena: prvo najniža",
  "dir.sort.priceDesc": "Cena: prvo najviša",
  "dir.sort.alpha": "Po abecedi",
  "dir.filter.city": "Grad",
  "dir.filter.category": "Kategorija",
  "dir.filter.all": "Sve",
  "dir.filter.searchTerm": "„{q}”",
  "dir.filter.clearAll": "Obriši sve",
  "dir.results.one": "{count} rezultat",
  "dir.results.many": "{count} rezultata",
  "dir.empty.title": "Nema rezultata",
  "dir.empty.body":
    "Probaj drugi pojam, grad ili kategoriju — ili obriši sve filtere.",
  "dir.empty.reset": "Resetuj filtere",
  "dir.backHome": "Nazad na početnu",

  // ----- Cities index -----
  "dir.cities.metaTitle":
    "OnlyFans {country} — Kreatorke po gradovima | {site}",
  "dir.cities.metaDesc":
    "Pretraži profile po imenu, kategoriji ili gradu. Pregledaj dostupne opise, cene i linkove.",
  "dir.cities.h1": "Kreatorke po gradovima",
  "dir.cities.lead": "Pretraži kreatorke po lokaciji.",
  "dir.cities.empty": "Još nema objavljenih profila.",
  "dir.cities.profiles": "profila",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profila navedenih za {city} u imeniku {site}. Pregledaj dostupne opise, cene i linkove.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profila navedenih za {city} u imeniku {site}. Pregledaj dostupne opise, cene i linkove. Aktuelne podatke proveri na zvaničnoj stranici kreatorke.",
  "dir.city.sectionTitle": "Profili kreatorki",
  "dir.city.notFound": "Grad nije pronađen",
  "dir.city.emptyTitle": "Još nema objavljenih profila.",
  "dir.city.emptyBody":
    "Još nema objavljenih profila. Predloži profil ili ispravku.",
  "dir.city.addProfile": "Dodaj svoj profil",
  "dir.city.allCities": "Pogledaj sve gradove",
  "dir.city.meanwhileTitle": "U međuvremenu, otkrij ove kreatorke",
  "dir.city.allCreators": "Sve kreatorke",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Pregledaj dostupne opise, cene i linkove. {site}.",
  "dir.category.h1": "{category} — Profili kreatorki",
  "dir.category.lead":
    "{count} profila u kategoriji {category} u imeniku {site}.",
  "dir.category.empty": "Još nema objavljenih profila.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Besplatno | {site}",
  "dir.free.metaDesc":
    "Besplatno — Pregledaj dostupne opise, cene i linkove. Aktuelne podatke proveri na zvaničnoj stranici kreatorke.",
  "dir.free.h1": "Besplatno — Profili kreatorki",
  "dir.free.lead":
    "{count} kreatorki sa besplatnom probom ili besplatnom pretplatom.",
  "dir.free.empty": "Trenutno nema navedenih besplatnih profila.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle": "OnlyFans {country} — Najnoviji dodaci imeniku | {site}",
  "dir.new.metaDesc":
    "Najnoviji dodaci imeniku — {site}. Pregledaj dostupne opise, cene i linkove.",
  "dir.new.h1": "Najnoviji dodaci imeniku",
  "dir.new.lead": "Najnoviji profili u imeniku {site}.",
  "dir.new.addedOn": "Dodato {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: kako izabrati najbolje profile | {site}",
  "dir.best.metaDesc":
    "Uporedi cene, zvanične linkove i kriterijume za izbor profila. Preporuke uključuju i promovisane pozicije.",
  "dir.best.h1": "OnlyFans {country}: kako izabrati najbolje profile",
  "dir.best.lead": "Naš izbor {count} profila na {site}.",
  "dir.best.methodology":
    "Preporuke kombinuju urednički izbor, plaćene pozicije i javne statistike profila.",
  "dir.best.criterion":
    "Preporuke kombinuju urednički izbor, plaćene pozicije i javne statistike profila.",
  "dir.best.rank": "Mesto {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profila u imeniku {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Izdvojeno",
  "dir.card.free": "Besplatno",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Link profila proveren",
  "dir.card.viewProfile": "Pogledaj profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, podaci o pretplati i linkovi u imeniku {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, podaci o pretplati i linkovi u imeniku {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profil nije pronađen",
  "profile.loading": "Učitavanje…",
  "profile.breadcrumbAria": "Navigaciona putanja",
  "profile.free": "Besplatno",
  "profile.perMonth": "/mes.",
  "profile.cta": "Ekskluzivni sadržaj",
  "profile.cta.free": "Ekskluzivni sadržaj · Besplatno",
  "profile.cta.withPrice": "Ekskluzivni sadržaj · {price}",
  "profile.trialLabel": "Besplatan probni period",
  "profile.price.recordedNotice":
    "Navedena cena; aktuelnu cenu i uslove probnog perioda proveri na zvaničnom profilu.",
  "profile.fact.checkedOn": "Provereno {date}.",
  "profile.fact.source": "Izvor",
  "profile.subscriptionLabel": "Mesečna pretplata",
  "profile.stats.subscribers": "Pretplatnici",
  "profile.stats.likes": "Lajkovi",
  "profile.stats.posts": "Objave",
  "profile.stats.media": "Mediji",
  "profile.stats.response": "Odgovor",
  "profile.stats.languages": "Jezici",
  "profile.stats.activeSince": "Aktivna od",
  "profile.stats.undisclosed": "Nije objavljeno",
  "profile.linkSoon": "Link uskoro dostupan",
  "profile.external": "Otvara se na spoljnoj platformi",
  "profile.share": "Podeli",
  "profile.shareProfile": "Podeli profil",
  "profile.copied": "Kopirano",
  "profile.linkCopied": "Link kopiran",
  "profile.about": "O kreatorki",
  "profile.bio.fallback":
    "{name}: profil, podaci o pretplati i linkovi u imeniku {site}.",
  "profile.bio.speaks": ", govori {languages}",
  "profile.report": "Prijavi profil",
  "profile.report.subject": "Prijava profila: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Zatraži uklanjanje",
  "profile.removal.subject": "Zahtev za uklanjanje profila: {name}",
  "profile.removal.confirm":
    "Ja sam osoba prikazana na profilu ili njena ovlašćena predstavnica.",
  "profile.removal.intro":
    "Potvrdi svoj identitet pa ćemo pregledati i ukloniti ovaj profil. Potvrđene zahteve rešavamo u roku od 48 sati.",
  "profile.removal.message":
    "Tražim uklanjanje ovog profila: {url}. Potvrđujem da sam osoba prikazana na profilu ili njena ovlašćena predstavnica.",
  "profile.similar.discover": "Otkrij",
  "profile.similar.moreFrom": "Još iz grada {city}",
  "profile.similar.popular": "Preporučeno",
  "profile.similar.title": "Slične kreatorke",
  "profile.similar.seeAll": "Pogledaj sve",
  "profile.verifiedPage": "Link profila proveren",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "od {year}.",
  "profile.age": "{age} god.",
};
