import type { enDirectory } from "./en.directory";

// Polish catalog for the DIRECTORY area — identical keys to en.directory.ts
// (enforced by the Record type below). Machine-drafted, natural-tone Polish in
// the informal second person; MUST be reviewed by a native speaker before
// launch (launch gate). Tenant-injected {country} (nominative, "Polska")
// appears ONLY in the frozen apposition "OnlyFans {country}". {demonym} is a
// preposed feminine plural adjective (e.g. "polskie") used before "modelki"
// ONLY in nominative/accusative plural slots — never sentence-initial, never in
// a genitive/locative slot needing another form. City names interpolate in
// nominative, so phrases use the case-safe "z miasta {city}" construct where a
// preposition is needed. In the singular per-creator slots (card alt, profile
// meta) the demonym cannot agree with a singular noun, so it is dropped there,
// exactly as the Italian and Croatian reference catalogs do.
//
// NUMBERS: Polish has a PAUCAL form for counts ending in 2–4 ("2 wyniki",
// "22 lata") that a binary one/many split cannot express, and the catalog
// cannot pluralize at runtime. The results counter and both age slots
// therefore keep the number OUT of a counted-noun phrase and use a label
// construction instead ("Liczba wyników: {count}", "wiek: {age}"), where the
// noun is fixed by the label rather than by the number and so reads correctly
// for every value. The remaining {count} slots (dir.creators.lead,
// dir.category.lead, dir.free.lead, dir.best.lead, dir.updatedLine,
// dir.city.metaDesc) still front a genitive-plural counted noun and are exact
// only for counts of 5+; move them to the same label shape when revised.
export const plDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Nie opublikowano jeszcze profili.",
  "dir.empty.launchBody": "Zaproponuj profil lub poprawkę.",
  "dir.creators.metaTitle": "OnlyFans {country} — Profile twórczyń | {site}",
  "dir.creators.metaDesc":
    "Pełny katalog {site}: filtruj profile OnlyFans {country} według imienia, miasta lub kategorii i porównuj dostępne ceny subskrypcji.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Profile twórczyń",
  "dir.creators.lead": "{count} wyników w katalogu {site}.",
  "dir.search.placeholder": "Szukaj po imieniu, nicku lub kategorii…",
  "dir.search.label": "Szukaj modelek",
  "dir.search.clear": "Wyczyść wyszukiwanie",
  "dir.sort.label": "Sortuj",
  "dir.sort.popular": "Polecane",
  "dir.sort.new": "Najnowsze",
  "dir.sort.priceAsc": "Cena: od najniższej",
  "dir.sort.priceDesc": "Cena: od najwyższej",
  "dir.sort.alpha": "Alfabetycznie",
  "dir.filter.city": "Miasto",
  "dir.filter.category": "Kategoria",
  "dir.filter.all": "Wszystkie",
  "dir.filter.searchTerm": "„{q}”",
  "dir.filter.clearAll": "Wyczyść wszystko",
  "dir.results.one": "Liczba wyników: {count}",
  "dir.results.many": "Liczba wyników: {count}",
  "dir.empty.title": "Brak wyników",
  "dir.empty.body":
    "Spróbuj innego hasła, miasta lub kategorii — albo wyczyść wszystkie filtry.",
  "dir.empty.reset": "Wyczyść filtry",
  "dir.backHome": "Powrót na stronę główną",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Modelki według miast | {site}",
  "dir.cities.metaDesc":
    "Szukaj profili według imienia, kategorii lub miasta. Przeglądaj dostępne opisy, ceny i linki.",
  "dir.cities.h1": "Modelki według miast",
  "dir.cities.lead": "Przeglądaj modelki według lokalizacji.",
  "dir.cities.empty": "Nie opublikowano jeszcze profili.",
  "dir.cities.profiles": "profili",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profili dla miasta {city} w {site}. Przeglądaj dostępne opisy, ceny i linki.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profili dla miasta {city} w {site}. Przeglądaj dostępne opisy, ceny i linki. Sprawdź aktualne informacje na oficjalnej stronie twórczyni.",
  "dir.city.sectionTitle": "Profile twórczyń",
  "dir.city.notFound": "Nie znaleziono miasta",
  "dir.city.emptyTitle": "Nie opublikowano jeszcze profili.",
  "dir.city.emptyBody":
    "Nie opublikowano jeszcze profili. Zaproponuj profil lub poprawkę.",
  "dir.city.addProfile": "Dodaj swój profil",
  "dir.city.allCities": "Zobacz wszystkie miasta",
  "dir.city.meanwhileTitle": "W międzyczasie odkryj te modelki",
  "dir.city.allCreators": "Wszystkie modelki",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Przeglądaj dostępne opisy, ceny i linki. {site}.",
  "dir.category.h1": "{category} — Profile twórczyń",
  "dir.category.lead":
    "{count} profili w kategorii {category} w katalogu {site}.",
  "dir.category.empty": "Nie opublikowano jeszcze profili.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Za darmo | {site}",
  "dir.free.metaDesc":
    "Za darmo — Przeglądaj dostępne opisy, ceny i linki. Sprawdź aktualne informacje na oficjalnej stronie twórczyni.",
  "dir.free.h1": "Za darmo — Profile twórczyń",
  "dir.free.lead":
    "{count} modelek z darmowym okresem próbnym lub bezpłatną subskrypcją.",
  "dir.free.empty": "Obecnie nie ma opublikowanych darmowych profili.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Najnowsze wpisy w katalogu | {site}",
  "dir.new.metaDesc":
    "Najnowsze wpisy w katalogu — {site}. Przeglądaj dostępne opisy, ceny i linki.",
  "dir.new.h1": "Najnowsze wpisy w katalogu",
  "dir.new.lead": "Najnowsze profile w katalogu {site}.",
  "dir.new.addedOn": "Dodano {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: jak wybrać najlepsze profile | {site}",
  "dir.best.metaDesc":
    "Porównaj ceny, oficjalne linki i kryteria wyboru profili. Rekomendacje obejmują również promowane pozycje.",
  "dir.best.h1": "OnlyFans {country}: jak wybrać najlepsze profile",
  "dir.best.lead": "Nasz wybór {count} profili w {site}.",
  "dir.best.methodology":
    "Rekomendacje łączą wybór redakcji, płatne pozycje i publiczne statystyki profili.",
  "dir.best.criterion":
    "Rekomendacje łączą wybór redakcji, płatne pozycje i publiczne statystyki profili.",
  "dir.best.rank": "Miejsce {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profili w katalogu {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Wyróżnione",
  "dir.card.free": "Za darmo",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Link do profilu sprawdzony",
  "dir.card.viewProfile": "Zobacz profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, informacje o subskrypcji i linki w {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, informacje o subskrypcji i linki w {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Nie znaleziono profilu",
  "profile.loading": "Ładowanie…",
  "profile.breadcrumbAria": "Ścieżka nawigacji",
  "profile.free": "Za darmo",
  "profile.perMonth": "/mies.",
  "profile.cta": "Ekskluzywne treści",
  "profile.cta.free": "Ekskluzywne treści · Za darmo",
  "profile.cta.withPrice": "Ekskluzywne treści · {price}",
  "profile.trialLabel": "Darmowy okres próbny",
  "profile.price.recordedNotice":
    "Podana cena; potwierdź aktualną cenę i warunki okresu próbnego na oficjalnym koncie.",
  "profile.fact.checkedOn": "Sprawdzono {date}.",
  "profile.fact.source": "Źródło",
  "profile.subscriptionLabel": "Subskrypcja miesięczna",
  "profile.stats.subscribers": "Subskrybenci",
  "profile.stats.likes": "Polubienia",
  "profile.stats.posts": "Posty",
  "profile.stats.media": "Media",
  "profile.stats.response": "Odpowiedź",
  "profile.stats.languages": "Języki",
  "profile.stats.activeSince": "Aktywna od",
  "profile.stats.undisclosed": "Nie podano",
  "profile.linkSoon": "Link dostępny wkrótce",
  "profile.external": "Otwiera się na zewnętrznej platformie",
  "profile.share": "Udostępnij",
  "profile.shareProfile": "Udostępnij profil",
  "profile.copied": "Skopiowano",
  "profile.linkCopied": "Link skopiowany",
  "profile.about": "O modelce",
  "profile.bio.fallback":
    "{name}: profil, informacje o subskrypcji i linki w {site}.",
  "profile.bio.speaks": ", mówi {languages}",
  "profile.report": "Zgłoś profil",
  "profile.report.subject": "Zgłoszenie profilu: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Poproś o usunięcie",
  "profile.removal.subject": "Prośba o usunięcie profilu: {name}",
  "profile.removal.confirm":
    "Jestem osobą przedstawioną na profilu lub jej upoważnioną przedstawicielką.",
  "profile.removal.intro":
    "Potwierdź swoją tożsamość, a sprawdzimy i usuniemy ten profil. Zweryfikowane prośby realizujemy w ciągu 48 godzin.",
  "profile.removal.message":
    "Proszę o usunięcie tego profilu: {url}. Potwierdzam, że jestem osobą przedstawioną na profilu lub jej upoważnioną przedstawicielką.",
  "profile.similar.discover": "Odkryj",
  "profile.similar.moreFrom": "Więcej z miasta {city}",
  "profile.similar.popular": "Polecane",
  "profile.similar.title": "Podobne modelki",
  "profile.similar.seeAll": "Zobacz wszystkie",
  "profile.verifiedPage": "Link do profilu sprawdzony",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "od {year}",
  "profile.age": "wiek: {age}",
};
