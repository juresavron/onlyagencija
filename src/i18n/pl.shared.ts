import type { enShared } from "./en.shared";

// Polish catalog for the SHARED area — identical keys to en.shared.ts (enforced
// by the Record type below). Machine-drafted, natural-tone Polish in the
// informal second person used across the site; MUST be reviewed by a native
// speaker before launch (launch gate). Tenant-injected {country} (nominative)
// appears ONLY in the frozen apposition "OnlyFans {country}"; {demonym} is a
// preposed feminine plural adjective before "modelki" in nominative/accusative
// plural slots only.
export const plShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — strona główna",
  "shared.header.mainNav": "Nawigacja główna",
  "shared.header.mobileNav": "Nawigacja mobilna",
  "shared.header.openMenu": "Otwórz menu",
  "shared.header.closeMenu": "Zamknij menu",
  "shared.addProfile": "Dodaj profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — {demonym} modelki OnlyFans według miasta i kategorii.",
  "shared.footer.colDirectory": "Katalog",
  "shared.footer.linkAllCreators": "Wszystkie modelki",
  "shared.footer.linkByCity": "Modelki według miast",
  "shared.footer.linkNew": "Nowe modelki",
  "shared.footer.linkPopular": "Popularne modelki",
  "shared.footer.colCities": "Modelki według miast",
  "shared.footer.comingSoon": "Wkrótce",
  "shared.footer.colLegal": "Informacje prawne",
  "shared.footer.linkTerms": "Warunki korzystania",
  "shared.footer.linkPrivacy": "Prywatność",
  "shared.footer.linkDmca": "DMCA / Zgłoszenia",
  "shared.footer.copyright":
    "© {year} {site} — niezależny katalog. Nie jesteśmy oficjalnie powiązani z platformą.",
  "shared.footer.backToTop": "Powrót na górę",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Weryfikacja wieku",
  "shared.ageGate.title": "Czy masz ukończone 18 lat?",
  "shared.ageGate.body1": "Treści, które zamierzasz zobaczyć, są przeznaczone ",
  "shared.ageGate.bodyEmphasis": "wyłącznie dla dorosłych",
  "shared.ageGate.body2":
    ". Kontynuując, potwierdzasz, że masz ukończone 18 lat.",
  "shared.ageGate.confirm": "Mam ukończone 18 lat — kontynuuj",
  "shared.ageGate.cancel": "Anuluj",
  "shared.ageGate.remember":
    "Zapamiętamy Twoje potwierdzenie na tym urządzeniu.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Na żywo",
  "shared.activity.openedOf": "Ktoś przeszedł na profil OnlyFans {name}",
  "shared.activity.subscribedOne": "Ktoś zasubskrybował {name}",
  "shared.activity.subscribedMany": "{count} osób zasubskrybowało {name}",
  "shared.activity.cta": "Zasubskrybuj i ty",
  "shared.activity.eyebrowSubs": "Nowe subskrypcje",
  "shared.activity.eyebrowFeatured": "Polecane",
  "shared.activity.featuredMsg": "Poznaj {name} na OnlyFans",
  "shared.activity.ctaPrice": "Subskrybuj · {price}",
  "shared.activity.ctaTrial": "Wypróbuj za darmo",
  "shared.activity.ctaView": "Zobacz jej OnlyFans",
  "shared.activity.verified": "Link do profilu sprawdzony",
  "shared.activity.pillAria": "Pokaż powiadomienie",
  "shared.activity.justNow": "Teraz",
  "shared.activity.minAgo": "W ciągu ostatniej godziny",
  "shared.activity.hoursAgo": "Kilka godzin temu",
  "shared.activity.dismiss": "Ukryj powiadomienia",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Imię / pseudonim",
  "shared.submit.form.namePlaceholder": "Anna K.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@annaonlyfans",
  "shared.submit.form.instagram": "Instagram (opcjonalnie)",
  "shared.submit.form.instagramPlaceholder": "@annainstagram",
  "shared.submit.form.tiktok": "TikTok (opcjonalnie)",
  "shared.submit.form.tiktokPlaceholder": "@annatiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "imie@email.com",
  "shared.submit.form.messenger": "WhatsApp lub Telegram",
  "shared.submit.form.messengerPlaceholder":
    "@nazwa_uzytkownika lub numer telefonu",
  "shared.submit.form.city": "Miasto",
  "shared.submit.form.cityPlaceholder": "Twoje miasto",
  "shared.submit.form.about": "O Tobie / Twoich treściach",
  "shared.submit.form.aboutPlaceholder":
    "Krótki opis Twojego profilu i treści…",
  "shared.submit.validation.nameMin": "Imię musi mieć co najmniej 2 znaki",
  "shared.submit.validation.handle": "Wpisz swój handle",
  "shared.submit.validation.email": "Nieprawidłowy adres e-mail",
  "shared.submit.validation.messenger":
    "Podaj numer WhatsApp lub nazwę użytkownika na Telegramie",
  "shared.messenger.private":
    "Używamy tylko do kontaktu z Tobą — nigdy nie pokazujemy na stronie.",
  "shared.submit.validation.messageMin":
    "Wiadomość musi mieć co najmniej 10 znaków",
  "shared.submit.subject": "Zgłoszenie profilu: @{handle}",
  "shared.submit.bodyHandle": "Handle modelki",
  "shared.submit.bodyCity": "Miasto",
  "shared.submit.error":
    "Coś poszło nie tak podczas wysyłania. Spróbuj ponownie.",
  "shared.submit.success.title": "Dziękujemy za zgłoszenie!",
  "shared.submit.success.text":
    "Sprawdzimy Twój profil i odezwiemy się tak szybko, jak to możliwe.",
  "shared.submit.success.again": "Wyślij kolejne zgłoszenie",
  "shared.submit.sending": "Wysyłanie…",
  "shared.submit.send": "Wyślij zgłoszenie",
  "shared.submit.consent":
    "Wysyłając zgłoszenie, zgadzasz się, abyśmy mogli skontaktować się z Tobą pod podanym adresem e-mail.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Odpowiemy na {email} albo na podany WhatsApp lub Telegram.",
  "shared.reply.spam":
    "Sprawdź też folder ze spamem — czasem tam trafia nasza odpowiedź.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Wybierz…",
  "shared.multiSelect.searchPlaceholder": "Szukaj…",
  "shared.multiSelect.loading": "Ładowanie…",
  "shared.multiSelect.noOptions": "Brak opcji.",
  "shared.multiSelect.noResults": "Brak wyników.",
  "shared.multiSelect.removeAria": "Usuń {label}",
  "shared.multiSelect.emptyHint": "Nie wprowadzono jeszcze żadnych opcji.",
  "shared.multiSelect.manageList": "Zarządzaj listą",

  // ----- Image upload -----
  "shared.upload.notImage": "Plik musi być obrazem",
  "shared.upload.reloadFailed":
    "Nie udało się ponownie wczytać obrazu do przycięcia (CORS).",
  "shared.upload.notSignedIn":
    "Nie jesteś zalogowany — zaloguj się jako administrator.",
  "shared.upload.noPermission":
    "Nie masz uprawnień do przesyłania. Sprawdź, czy Twoje konto ma uprawnienia administratora.",
  "shared.upload.genericError": "Przesyłanie nie powiodło się",
  "shared.upload.removeImage": "Usuń obraz",
  "shared.upload.dropFile": "Upuść plik…",
  "shared.upload.dragOrUpload": "Przeciągnij i upuść lub prześlij",
  "shared.upload.uploading": "Przesyłanie…",
  "shared.upload.replaceImage": "Zmień obraz",
  "shared.upload.uploadImage": "Prześlij obraz",
  "shared.upload.editCrop": "Edytuj przycięcie",
  "shared.upload.hint":
    "Otwiera edytor przycięcia — widzisz dokładnie to, co zostanie wyświetlone. Zapisywane jako WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Zdjęcie profilowe (4:5)",
  "shared.cropper.presetCover": "Zdjęcie w tle (8:3)",
  "shared.cropper.loadError": "Nie udało się wczytać obrazu (CORS?)",
  "shared.cropper.canvasError": "Canvas jest niedostępny",
  "shared.cropper.encodeError": "Kodowanie WebP nie powiodło się",
  "shared.cropper.title": "Przytnij obraz",
  "shared.cropper.subtitle": "{preset} — wynik {w}×{h} WebP",
  "shared.cropper.close": "Zamknij",
  "shared.dialog.close": "Zamknij",
  "shared.skipToContent": "Przejdź do treści",
  "shared.cropper.zoom": "Powiększenie",
  "shared.cropper.reset": "Resetuj",
  "shared.cropper.dragHint":
    "Przeciągnij obraz, aby go przesunąć; przybliżaj kółkiem myszy lub suwakiem.",
  "shared.cropper.preview": "Podgląd",
  "shared.cropper.previewCard": "Karta na liście",
  "shared.cropper.previewAvatar": "Awatar w profilu",
  "shared.cropper.previewMobileHero": "Hero mobilny",
  "shared.cropper.previewDesktopHero": "Hero desktopowy",
  "shared.cropper.cancel": "Anuluj",
  "shared.cropper.saving": "Zapisywanie…",
  "shared.cropper.save": "Zapisz przycięcie",
  "shared.cropper.error": "Błąd",

  // ----- Root 404 -----
  "shared.notFound.title": "Nie znaleziono strony",
  "shared.notFound.text":
    "Strona, której szukasz, nie istnieje lub została przeniesiona. Przeszukaj katalog albo eksploruj dalej poniżej.",
  "shared.notFound.searchPlaceholder": "Szukaj modelek…",
  "shared.notFound.searchAria": "Szukaj modelek",
  "shared.notFound.search": "Szukaj",
  "shared.notFound.allCreators": "Wszystkie modelki",

  // ----- Root error screen -----
  "shared.error.title": "Nie udało się załadować strony",
  "shared.error.text":
    "Coś poszło nie tak. Spróbuj ponownie lub wróć na stronę główną.",
  "shared.error.retry": "Spróbuj ponownie",
  "shared.error.backHome": "Powrót na stronę główną",
};
