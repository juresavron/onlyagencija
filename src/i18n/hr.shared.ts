import type { enShared } from "./en.shared";

// Croatian catalog for the SHARED area — identical keys to en.shared.ts
// (enforced by the Record type below). Machine-drafted, natural-tone Croatian
// in the informal second person used across the site; MUST be reviewed by a
// native speaker before launch (launch gate). Tenant-injected {country}
// (nominative) appears ONLY in the frozen apposition "OnlyFans {country}";
// {demonym} is a preposed feminine plural adjective before "kreatorice".
export const hrShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — početna",
  "shared.header.mainNav": "Glavna navigacija",
  "shared.header.mobileNav": "Mobilna navigacija",
  "shared.header.openMenu": "Otvori izbornik",
  "shared.header.closeMenu": "Zatvori izbornik",
  "shared.addProfile": "Dodaj profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — {demonym} kreatorice po gradovima i kategorijama, sve na jednom mjestu.",
  "shared.footer.colDirectory": "Imenik",
  "shared.footer.linkAllCreators": "Sve kreatorice",
  "shared.footer.linkByCity": "Kreatorice po gradovima",
  "shared.footer.linkNew": "Nove kreatorice",
  "shared.footer.linkPopular": "Popularne kreatorice",
  "shared.footer.colCities": "Kreatorice po gradovima",
  "shared.footer.comingSoon": "Uskoro",
  "shared.footer.colLegal": "Pravno",
  "shared.footer.linkTerms": "Uvjeti korištenja",
  "shared.footer.linkPrivacy": "Privatnost",
  "shared.footer.linkDmca": "DMCA / Prijava",
  "shared.footer.copyright":
    "© {year} {site} — neovisni imenik. Nismo službeno povezani s platformom.",
  "shared.footer.backToTop": "Povratak na vrh",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Provjera dobi",
  "shared.ageGate.title": "Imaš li 18 ili više godina?",
  "shared.ageGate.body1": "Sadržaj koji ćeš vidjeti namijenjen je ",
  "shared.ageGate.bodyEmphasis": "isključivo punoljetnima",
  "shared.ageGate.body2": ". Nastavkom potvrđuješ da imaš najmanje 18 godina.",
  "shared.ageGate.confirm": "Imam 18+ — nastavi",
  "shared.ageGate.cancel": "Odustani",
  "shared.ageGate.remember": "Tvoju ćemo potvrdu zapamtiti na ovom uređaju.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Uživo",
  "shared.activity.openedOf": "Netko je otišao na OnlyFans profil {name}",
  "shared.activity.subscribedOne": "Netko se pretplatio na {name}",
  "shared.activity.subscribedMany": "{count} ljudi se pretplatilo na {name}",
  "shared.activity.cta": "Pretplati se i ti",
  "shared.activity.eyebrowSubs": "Nove pretplate",
  "shared.activity.eyebrowFeatured": "Izdvojeno",
  "shared.activity.featuredMsg": "Otkrij {name} na OnlyFansu",
  "shared.activity.ctaPrice": "Pretplati se · {price}",
  "shared.activity.ctaTrial": "Isprobaj besplatno",
  "shared.activity.ctaView": "Pogledaj njezin OnlyFans",
  "shared.activity.verified": "Poveznica profila provjerena",
  "shared.activity.pillAria": "Prikaži obavijest",
  "shared.activity.justNow": "Sada",
  "shared.activity.minAgo": "U zadnjih sat vremena",
  "shared.activity.hoursAgo": "Prije nekoliko sati",
  "shared.activity.dismiss": "Sakrij obavijesti",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Ime / pseudonim",
  "shared.submit.form.namePlaceholder": "Ana K.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@anaonlyfans",
  "shared.submit.form.instagram": "Instagram (neobavezno)",
  "shared.submit.form.instagramPlaceholder": "@anainstagram",
  "shared.submit.form.tiktok": "TikTok (neobavezno)",
  "shared.submit.form.tiktokPlaceholder": "@anatiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "ime@email.com",
  "shared.submit.form.messenger": "WhatsApp ili Telegram",
  "shared.submit.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "shared.submit.form.city": "Grad",
  "shared.submit.form.cityPlaceholder": "Tvoj grad",
  "shared.submit.form.about": "O tebi / tvom sadržaju",
  "shared.submit.form.aboutPlaceholder": "Kratak opis tvog profila i sadržaja…",
  "shared.submit.validation.nameMin": "Ime mora imati najmanje 2 znaka",
  "shared.submit.validation.handle": "Upiši svoj handle",
  "shared.submit.validation.email": "Neispravna e-mail adresa",
  "shared.submit.validation.messenger":
    "Unesite WhatsApp broj ili korisničko ime na Telegramu",
  "shared.messenger.private":
    "Koristimo samo za kontakt s tobom — nikad se ne prikazuje na stranici.",
  "shared.submit.validation.messageMin":
    "Poruka mora imati najmanje 10 znakova",
  "shared.submit.subject": "Prijava profila: @{handle}",
  "shared.submit.bodyHandle": "Handle kreatorice",
  "shared.submit.bodyCity": "Grad",
  "shared.submit.error": "Nešto je pošlo po zlu pri slanju. Pokušaj ponovno.",
  "shared.submit.success.title": "Hvala na prijavi!",
  "shared.submit.success.text":
    "Pregledat ćemo tvoj profil i javiti ti se u najkraćem mogućem roku.",
  "shared.submit.success.again": "Pošalji novu prijavu",
  "shared.submit.sending": "Slanje…",
  "shared.submit.send": "Pošalji prijavu",
  "shared.submit.consent":
    "Slanjem prijave pristaješ da te kontaktiramo na navedenu e-mail adresu.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Javit ćemo ti se na {email} ili na navedeni WhatsApp ili Telegram.",
  "shared.reply.spam":
    "Provjeri i mapu neželjene pošte (spam) — ondje nam odgovor zna završiti.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Odaberi…",
  "shared.multiSelect.searchPlaceholder": "Pretraži…",
  "shared.multiSelect.loading": "Učitavanje…",
  "shared.multiSelect.noOptions": "Nema opcija.",
  "shared.multiSelect.noResults": "Nema rezultata.",
  "shared.multiSelect.removeAria": "Ukloni {label}",
  "shared.multiSelect.emptyHint": "Još nema unesenih opcija.",
  "shared.multiSelect.manageList": "Uredi popis",

  // ----- Image upload -----
  "shared.upload.notImage": "Datoteka mora biti slika",
  "shared.upload.reloadFailed":
    "Sliku nije bilo moguće ponovno učitati za izrezivanje (CORS).",
  "shared.upload.notSignedIn":
    "Nisi prijavljen — prijavi se kao administrator.",
  "shared.upload.noPermission":
    "Nemaš dopuštenje za prijenos. Provjeri je li tvoj račun administratorski.",
  "shared.upload.genericError": "Prijenos nije uspio",
  "shared.upload.removeImage": "Ukloni sliku",
  "shared.upload.dropFile": "Ispusti datoteku…",
  "shared.upload.dragOrUpload": "Povuci i ispusti ili učitaj",
  "shared.upload.uploading": "Učitavanje…",
  "shared.upload.replaceImage": "Zamijeni sliku",
  "shared.upload.uploadImage": "Učitaj sliku",
  "shared.upload.editCrop": "Uredi izrez",
  "shared.upload.hint":
    "Otvara uređivač izreza — vidiš točno što će biti prikazano. Sprema se kao WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilna fotografija (4:5)",
  "shared.cropper.presetCover": "Naslovna slika (8:3)",
  "shared.cropper.loadError": "Sliku nije bilo moguće učitati (CORS?)",
  "shared.cropper.canvasError": "Canvas nije dostupan",
  "shared.cropper.encodeError": "WebP kodiranje nije uspjelo",
  "shared.cropper.title": "Izreži sliku",
  "shared.cropper.subtitle": "{preset} — izlaz {w}×{h} WebP",
  "shared.cropper.close": "Zatvori",
  "shared.dialog.close": "Zatvori",
  "shared.skipToContent": "Preskoči na sadržaj",
  "shared.cropper.zoom": "Zumiranje",
  "shared.cropper.reset": "Poništi",
  "shared.cropper.dragHint":
    "Povuci sliku da je pomakneš; zumiraj kotačićem miša ili klizačem.",
  "shared.cropper.preview": "Pregled",
  "shared.cropper.previewCard": "Kartica u popisu",
  "shared.cropper.previewAvatar": "Avatar na profilu",
  "shared.cropper.previewMobileHero": "Mobilni hero",
  "shared.cropper.previewDesktopHero": "Desktop hero",
  "shared.cropper.cancel": "Odustani",
  "shared.cropper.saving": "Spremanje…",
  "shared.cropper.save": "Spremi izrez",
  "shared.cropper.error": "Pogreška",

  // ----- Root 404 -----
  "shared.notFound.title": "Stranica nije pronađena",
  "shared.notFound.text":
    "Stranica koju tražiš ne postoji ili je premještena. Pretraži imenik ili nastavi istraživati u nastavku.",
  "shared.notFound.searchPlaceholder": "Pretraži kreatorice…",
  "shared.notFound.searchAria": "Pretraži kreatorice",
  "shared.notFound.search": "Pretraži",
  "shared.notFound.allCreators": "Sve kreatorice",

  // ----- Root error screen -----
  "shared.error.title": "Stranica se nije uspjela učitati",
  "shared.error.text":
    "Nešto je pošlo po zlu. Pokušaj ponovno ili se vrati na početnu stranicu.",
  "shared.error.retry": "Pokušaj ponovno",
  "shared.error.backHome": "Natrag na početnu",
};
