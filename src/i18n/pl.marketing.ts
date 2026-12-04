import type { enMarketing } from "./en.marketing";

// Polish catalog for the MARKETING area — identical keys to en.marketing.ts
// (enforced by the Record type below). Machine-drafted, natural-tone Polish in
// the informal second person (direct-address pronouns capitalised per Polish
// convention); MUST be reviewed by a native speaker before launch (launch
// gate). Tenant-injected {country} (nominative, "Polska") appears ONLY in the
// frozen apposition "OnlyFans {country}"; {demonym} is a preposed feminine
// plural adjective (e.g. "polskie") used before "modelki" ONLY in
// nominative/accusative plural slots — never sentence-initial and never in a
// genitive/locative slot.
export const plMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title": "OnlyFans {country} — {demonym} modelki | {site}",
  "home.meta.description":
    "OnlyFans {country} — Przeglądaj dostępne opisy, ceny i linki. Szukaj profili według imienia, kategorii lub miasta.",
  "home.meta.collectionName": "OnlyFans {country} — Katalog profili",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Katalog",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Szukaj profili według imienia, kategorii lub miasta. Przeglądaj dostępne opisy, ceny i linki.",
  "home.hero.searchPlaceholder": "Imię, nick lub kategoria…",
  "home.hero.searchLabel": "Szukaj",
  "home.hero.searchSubmit": "Szukaj",
  "home.hero.quickPick": "Szybki wybór:",
  "home.hero.allCities": "wszystkie miasta →",
  "home.stats.creators": "Modelki",
  "home.stats.cities": "Miasta",
  "home.stats.verified": "Zweryfikowane",
  "home.stats.trending": "Na czasie",

  // ----- Homepage: sections -----
  "home.viewAll": "Zobacz wszystkie",
  "home.trending.eyebrow": "Polecane",
  "home.trending.title": "Polecane",
  "home.trending.subtitle": "Polecane profile, w tym promowane pozycje.",
  "home.featured.eyebrow": "Katalog",
  "home.featured.title": "Profile twórczyń",
  "home.featured.subtitle": "Polecane profile, w tym promowane pozycje.",
  "home.featured.empty": "Nie opublikowano jeszcze profili.",
  "home.featured.openDirectory": "Otwórz pełny katalog",
  "home.cities.eyebrow": "Miasta",
  "home.cities.title": "Według miast",
  "home.cities.subtitle":
    "Szukaj profili według imienia, kategorii lub miasta.",
  "home.cities.allCities": "Wszystkie miasta",
  "home.cities.cityLabel": "Miasto",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Dlaczego {site}",
  "home.why.title": "Katalog profili",
  "home.why.subtitle": "Szukaj profili według imienia, kategorii lub miasta.",
  "home.why.card1.title": "{count}+ profili",
  "home.why.card1.text": "Przeglądaj dostępne opisy, ceny i linki.",
  "home.why.card1.titleEmpty": "Profile twórczyń",
  "home.why.card2.title": "Informacje o profilach",
  "home.why.card2.text":
    "Sprawdź aktualne informacje na oficjalnej stronie twórczyni.",
  "home.why.card3.title": "Dodaj swój profil",
  "home.why.card3.text": "Zaproponuj profil lub poprawkę.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Dodaj swój profil",
  "home.cta.text": "Zaproponuj profil lub poprawkę.",
  "home.cta.submit": "Wyślij profil",
  "home.cta.readFaq": "Przeczytaj FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "O katalogu",
  "home.intro.title": "OnlyFans {country} — Katalog profili",
  "home.intro.citiesTitle": "Przeglądaj według miast",

  // ----- FAQ page -----
  "faq.meta.title":
    "OnlyFans {country} — najczęściej zadawane pytania (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — odpowiedzi na najczęstsze pytania o {demonym} modelki OnlyFans, płatności i katalog {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Najczęściej zadawane pytania",
  "faq.lead": "Wszystko o scenie i katalogu {site}.",
  "faq.more.question": "Masz jeszcze jakieś pytanie?",
  "faq.more.contact": "Skontaktuj się z nami",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Wyślij nam wiadomość. Współpraca, zgłoszenie profilu lub pytania — zespół {site} odpowiada tak szybko, jak to możliwe.",
  "contact.title": "Skontaktuj się z nami",
  "contact.lead":
    "Pytania, współpraca albo zgłoszenie profilu? Napisz do nas, a odpowiemy tak szybko, jak to możliwe.",
  "contact.success.title": "Dziękujemy za wiadomość!",
  "contact.success.text":
    "Otrzymaliśmy Twoją wiadomość i odpowiemy tak szybko, jak to możliwe.",
  "contact.success.again": "Wyślij kolejną",
  "contact.form.name": "Imię i nazwisko",
  "contact.form.namePlaceholder": "Anna Kowalska",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "imie@email.com",
  "contact.form.messenger": "WhatsApp lub Telegram",
  "contact.form.messengerPlaceholder": "@nazwa_uzytkownika lub numer telefonu",
  "contact.form.subject": "Temat (opcjonalnie)",
  "contact.form.subjectPlaceholder": "Współpraca, zgłoszenie, pytanie…",
  "contact.form.message": "Wiadomość",
  "contact.form.messagePlaceholder": "Twoja wiadomość…",
  "contact.form.sending": "Wysyłanie...",
  "contact.form.send": "Wyślij wiadomość",
  "contact.form.consent":
    "Wysyłając wiadomość, zgadzasz się, abyśmy mogli skontaktować się z Tobą pod podanym adresem e-mail.",
  "contact.validation.nameMin": "Imię musi mieć co najmniej 2 znaki",
  "contact.validation.email": "Nieprawidłowy adres e-mail",
  "contact.validation.messenger":
    "Podaj numer WhatsApp lub nazwę użytkownika na Telegramie",
  "contact.validation.messageMin": "Wiadomość musi mieć co najmniej 10 znaków",
  "contact.error.send":
    "Coś poszło nie tak podczas wysyłania. Spróbuj ponownie.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Dodaj swój profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Zaproponuj profil lub poprawkę. {site}.",
  "addProfile.title": "Dodaj swój profil",
  "addProfile.lead": "Zaproponuj profil lub poprawkę.",
  "addProfile.breadcrumb": "Dodaj profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Warunki korzystania — {site}",
  "terms.meta.description":
    "Warunki korzystania z katalogu {site}. Wyłącznie dla osób pełnoletnich (18+).",
  "terms.title": "Warunki korzystania",
  "terms.breadcrumb": "Warunki",
  "terms.lastUpdated": "Ostatnia aktualizacja: {year}.",
  "privacy.meta.title": "Polityka prywatności — {site}",
  "privacy.meta.description":
    "Polityka prywatności katalogu {site} — jakie dane zbieramy i jak je wykorzystujemy (RODO).",
  "privacy.title": "Polityka prywatności",
  "privacy.breadcrumb": "Prywatność",
  "privacy.lead":
    "Zgodnie z RODO i obowiązującymi przepisami o ochronie danych.",
  "dmca.meta.title": "DMCA i zgłoszenia treści — {site}",
  "dmca.meta.description":
    "Jak zgłosić naruszenie praw autorskich (DMCA) lub nieprawidłowy profil w katalogu {site}.",
  "dmca.title": "DMCA i zgłoszenia",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: podsumowanie strony, które czytają asystenci AI -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} to niezależny katalog profili OnlyFans. Przeglądanie jest bezpłatne, tylko dla osób pełnoletnich (18+), bez powiązań z OnlyFans.",
  "llms.pricingNote":
    "Ceny subskrypcji podajemy w dolarach amerykańskich, ponieważ OnlyFans na całym świecie rozlicza się w USD; przeliczenia dokonuje Twój bank przy płatności.",
  "llms.sectionMain": "Główne",
  "llms.sectionCities": "Modelki według miast",
  "llms.sectionLegal": "Informacje prawne",
  "llms.sectionMachine": "Do odczytu maszynowego",
  "llms.linkCreators": "Profile twórczyń",
  "llms.linkCities": "przeglądaj modelki według miast",
  "llms.linkBest": "Polecane profile, w tym promowane pozycje.",
  "llms.linkFree":
    "modelki z darmowym okresem próbnym lub bezpłatną subskrypcją",
  "llms.linkNew": "najnowsze profile dodane do katalogu",
  "llms.linkAddProfile": "jak modelka trafia do katalogu",
  "llms.linkFaq": "jak działa katalog, ceny i kwestie prawne",
  "llms.linkContact": "skontaktuj się z zespołem",
  "llms.linkSitemap":
    "wszystkie strony do zindeksowania z datą ostatniej modyfikacji",
  "llms.profileCount": "{count} profili w {cities} miastach",
  "llms.updated": "Ostatnia aktualizacja: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Zapis w tej karcie do 24 godzin. Unikaj współdzielonych urządzeń.",
  "advertise.newOrder": "Nowe zamówienie",
  "advertise.meta.title": "Wypromuj swój profil | {site}",
  "advertise.meta.description":
    "Wyróżnij swój profil OnlyFans w naszej sieci katalogów krajowych.",
  "advertise.stepper.aria": "Postęp zamówienia",
  "advertise.stepper.s1": "Wybierz typ",
  "advertise.stepper.s2": "Wybierz pakiet",
  "advertise.stepper.s3": "Twoje dane",
  "advertise.stepper.s4": "Gotowe",
  "advertise.s1.title": "Wypromuj swój profil",
  "advertise.s1.intro":
    "Wyróżnij się w naszej sieci {count} katalogów krajowych. Powiedz nam, kim jesteś, a pokażemy Ci odpowiednie pakiety.",
  "advertise.s1.soloTitle": "Modelka solo",
  "advertise.s1.soloText":
    "Chcę rozwijać własny profil i zdobywać subskrybentów.",
  "advertise.s1.soloCta": "Jestem modelką",
  "advertise.s1.agencyTitle": "Agencja",
  "advertise.s1.agencyText":
    "Prowadzę kilka modelek i chcę promocji dla swojego zespołu. Od {price}.",
  "advertise.s1.agencyCta": "Jestem agencją",
  "advertise.s1.freeLead": "Chcesz tylko darmowy wpis bez promocji?",
  "advertise.s1.freeLink": "Zgłoś swój profil",
  "advertise.s2.title": "Wybierz swój pakiet",
  "advertise.s2.intro":
    "Każdy pakiet to promocja, którą prowadzimy sami: wyróżnione wpisy, karta powiadomień na żywo, priorytet w rankingu i prawdziwe raporty ruchu. Jednorazowa płatność, 30 dni trwania — przedłużysz, jeśli się sprawdzi.",
  "advertise.s2.popular": "Najczęściej wybierany",
  "advertise.s2.choose": "Wybierz {name}",
  "advertise.s2.honesty":
    "Sprzedajemy promocję we własnej sieci — nie obiecujemy pozycji w Google ani liczby subskrybentów, bo nikt nie może. Zamiast tego dostajesz prawdziwe liczby, które przyniosła Twoja kampania.",
  "advertise.pkg.starter.tagline": "1 serwis krajowy · 30 dni",
  "advertise.pkg.starter.i1": "Wyróżniony wpis w 1 wybranym serwisie krajowym",
  "advertise.pkg.starter.i2": "Promocja w karcie powiadomień na żywo serwisu",
  "advertise.pkg.starter.i3": "Priorytetowe miejsce w rankingu najlepszych",
  "advertise.pkg.starter.i4":
    "Raport ruchu: prawdziwe wyświetlenia profilu i kliknięcia w OnlyFans",
  "advertise.pkg.professional.tagline": "Do 5 serwisów krajowych · 30 dni",
  "advertise.pkg.professional.i1": "Wszystko ze Startera, w maks. 5 serwisach",
  "advertise.pkg.professional.i2":
    "Opis profilu napisany dla każdego kraju, w lokalnym języku",
  "advertise.pkg.professional.i3":
    "Promocja w powiadomieniach na żywo we wszystkich 5 serwisach",
  "advertise.pkg.professional.i4":
    "Pierwsze miejsce w podpowiedziach podobnych modelek",
  "advertise.pkg.professional.i5": "Raport ruchu dla każdego serwisu",
  "advertise.pkg.elite.tagline": "Cała sieć · 30 dni",
  "advertise.pkg.elite.i1":
    "Wyróżnienie w każdym aktywnym serwisie krajowym sieci",
  "advertise.pkg.elite.i2":
    "Pełny pakiet promocji: trending, podpowiedzi, powiadomienia",
  "advertise.pkg.elite.i3": "Opis profilu dla każdego kraju w jego języku",
  "advertise.pkg.elite.i4": "Cotygodniowe raporty ruchu",
  "advertise.pkg.elite.i5": "Bezpośredni kontakt z operatorem",
  "advertise.s3.title": "Twoje dane",
  "advertise.s3.introSolo":
    "Napisz, jak się z Tobą skontaktować i który profil promujemy.",
  "advertise.s3.introAgency":
    "Opowiedz nam o swoim zespole, a przygotujemy pakiet na miarę.",
  "advertise.form.name": "Imię",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp lub Telegram",
  "advertise.form.messengerPlaceholder":
    "@nazwa_uzytkownika lub numer telefonu",
  "advertise.form.handleSolo": "Handle OnlyFans lub URL profilu",
  "advertise.form.handleAgency": "Profile OnlyFans do promocji",
  "advertise.form.handlePlaceholder": "@twojhandle",
  "advertise.form.notes": "Coś, o czym powinniśmy wiedzieć? (opcjonalnie)",
  "advertise.form.notesPhSolo": "Preferowane serwisy krajowe, data startu…",
  "advertise.form.notesPhAgency": "Ile modelek, jakie kraje…",
  "advertise.form.errName": "Podaj swoje imię",
  "advertise.form.errEmail": "Podaj prawidłowy e-mail",
  "advertise.form.errMessenger":
    "Podaj numer WhatsApp lub nazwę użytkownika na Telegramie",
  "advertise.form.errHandle":
    "Podaj handle OnlyFans lub URL profilu do promocji",
  "advertise.form.submit": "Złóż zamówienie",
  "advertise.form.invoiceNote":
    "Teraz bez płatności. Instrukcje prześlemy e-mailem w ciągu 24 godzin. Okres 30 dni zaczyna się po potwierdzeniu płatności i publikacji.",
  "advertise.form.errRate":
    "Zbyt wiele zgłoszeń w tej chwili — spróbuj ponownie za kilka minut.",
  "advertise.form.errGeneric":
    "Coś poszło nie tak. Spróbuj ponownie albo skorzystaj z formularza kontaktowego.",
  "advertise.sum.title": "Podsumowanie zamówienia",
  "advertise.sum.type": "Typ",
  "advertise.sum.package": "Pakiet",
  "advertise.sum.payment": "Płatność",
  "advertise.sum.paymentValue": "Jednorazowo · na fakturę",
  "advertise.sum.total": "Razem",
  "advertise.sum.from": "od {price}",
  "advertise.sum.change": "Zmień pakiet",
  "advertise.s4.title": "Zamówienie przyjęte",
  "advertise.s4.text1":
    "Dziękujemy, {name}! Instrukcje płatności wyślemy w ciągu 24 godzin na ",
  "advertise.s4.text2":
    " w ciągu 24 godzin. Okres 30 dni zaczyna się po potwierdzeniu płatności i publikacji.",
  "advertise.stepper.profile": "Twój profil",
  "advertise.s3.continue": "Dalej",
  "advertise.p.title": "Twój profil",
  "advertise.p.intro":
    "To trafia na stronę tego dnia, w którym zaksięgujemy wpłatę — bez wymiany maili, bez czekania. Czego nie wypełnisz, weźmiemy sami z Twojej strony na OnlyFans.",
  "advertise.p.optional": "Opcjonalne",
  "advertise.p.photos": "Zdjęcia",
  "advertise.p.photosHelp":
    "Wrzuć dowolne zdjęcie — kadrujesz je tutaj, a formatem i rozmiarem zajmiemy się my.",
  "advertise.p.photo": "Zdjęcie profilowe",
  "advertise.p.cover": "Zdjęcie w tle",
  "advertise.p.basics": "O Tobie",
  "advertise.p.displayName": "Nazwa profilu",
  "advertise.p.displayNamePh": "Nazwa widoczna na Twoim profilu",
  "advertise.p.age": "Wiek",
  "advertise.p.city": "Miasto",
  "advertise.p.cityPh": "Gdzie mieszkasz",
  "advertise.p.bio": "Krótki opis",
  "advertise.p.bioPh":
    "Kilka zdań własnymi słowami: co publikujesz, jaki masz styl, co dostaje subskrybent.",
  "advertise.p.languages": "Języki, którymi mówisz",
  "advertise.p.categories": "Kategorie",
  "advertise.p.socials": "Twoje pozostałe profile",
  "advertise.p.socialsHelp":
    "Linkujemy je z Twojego profilu, żeby ruch, który Ci wysyłamy, dalej na Ciebie pracował.",
  "advertise.p.stats": "Twoja strona na OnlyFans",
  "advertise.p.statsHelp":
    "Prosto z Twojego profilu. Pomiń to, czego nie chce Ci się sprawdzać — uzupełnimy sami.",
  "advertise.p.price": "Cena subskrypcji (USD / miesiąc)",
  "advertise.p.joined": "Na OnlyFans od",
  "advertise.p.subscribers": "Subskrybenci",
  "advertise.p.likes": "Polubienia",
  "advertise.p.posts": "Posty",
  "advertise.p.media": "Zdjęcia i filmy",
  "advertise.p.freeTrial": "Oferuję darmowy okres próbny",
  "advertise.p.errPhoto": "Dodaj zdjęcie profilowe",
  "advertise.p.errCover": "Dodaj zdjęcie w tle",
  "advertise.p.errName": "Wpisz nazwę swojego profilu",
  "advertise.p.errAge": "Musisz mieć ukończone 18 lat",
  "advertise.p.errCity": "Wpisz swoje miasto",
  "advertise.p.errBio": "Napisz kilka zdań o sobie",
  "advertise.p.back": "Wstecz",
  "advertise.p.consent":
    "Składając zamówienie potwierdzasz, że masz ukończone 18 lat, że zdjęcia należą do Ciebie i że możemy je publikować na naszych stronach.",
};
