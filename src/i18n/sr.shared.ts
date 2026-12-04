import type { enShared } from "./en.shared";

// Serbian (Latin) translations for the SHARED area — identical keys to
// en.shared (enforced by the Record type below). Machine-drafted; MUST be
// reviewed by a native speaker before launch (launch gate). Country flavor is
// tenant-injected: {country} arrives in NOMINATIVE and may appear ONLY in the
// frozen apposition "OnlyFans {country}"; {demonym} is a preposed feminine
// plural adjective ("{demonym} kreatorke") and never sentence-initial.
export const srShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — početna",
  "shared.header.mainNav": "Glavna navigacija",
  "shared.header.mobileNav": "Mobilna navigacija",
  "shared.header.openMenu": "Otvori meni",
  "shared.header.closeMenu": "Zatvori meni",
  "shared.addProfile": "Dodaj profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — imenik: {demonym} OnlyFans kreatorke po gradovima i kategorijama.",
  "shared.footer.colDirectory": "Imenik",
  "shared.footer.linkAllCreators": "Sve kreatorke",
  "shared.footer.linkByCity": "Kreatorke po gradovima",
  "shared.footer.linkNew": "Nove kreatorke",
  "shared.footer.linkPopular": "Popularne kreatorke",
  "shared.footer.colCities": "Kreatorke po gradovima",
  "shared.footer.comingSoon": "Uskoro",
  "shared.footer.colLegal": "Pravno",
  "shared.footer.linkTerms": "Uslovi korišćenja",
  "shared.footer.linkPrivacy": "Privatnost",
  "shared.footer.linkDmca": "DMCA / Prijava",
  "shared.footer.copyright":
    "© {year} {site} — nezavisan imenik. Nismo zvanično povezani sa platformom.",
  "shared.footer.backToTop": "Nazad na vrh",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Provera godina",
  "shared.ageGate.title": "Imaš li 18 ili više godina?",
  "shared.ageGate.body1": "Sadržaj koji ćeš videti namenjen je ",
  "shared.ageGate.bodyEmphasis": "isključivo punoletnima",
  "shared.ageGate.body2": ". Nastavkom potvrđuješ da imaš najmanje 18 godina.",
  "shared.ageGate.confirm": "Imam 18+ — nastavi",
  "shared.ageGate.cancel": "Odustani",
  "shared.ageGate.remember": "Zapamtićemo tvoju potvrdu na ovom uređaju.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Uživo",
  "shared.activity.openedOf": "Neko je otišao na OnlyFans profil {name}",
  "shared.activity.subscribedOne": "Neko se pretplatio na {name}",
  "shared.activity.subscribedMany": "{count} ljudi se pretplatilo na {name}",
  "shared.activity.cta": "Pretplati se i ti",
  "shared.activity.eyebrowSubs": "Nove pretplate",
  "shared.activity.eyebrowFeatured": "Izdvojeno",
  "shared.activity.featuredMsg": "Otkrij {name} na OnlyFansu",
  "shared.activity.ctaPrice": "Pretplati se · {price}",
  "shared.activity.ctaTrial": "Isprobaj besplatno",
  "shared.activity.ctaView": "Pogledaj njen OnlyFans",
  "shared.activity.verified": "Link profila proveren",
  "shared.activity.pillAria": "Prikaži obaveštenje",
  "shared.activity.justNow": "Sada",
  "shared.activity.minAgo": "U poslednjih sat vremena",
  "shared.activity.hoursAgo": "Pre nekoliko sati",
  "shared.activity.dismiss": "Sakrij obaveštenja",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Ime / pseudonim",
  "shared.submit.form.namePlaceholder": "Milica K.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@milicaonlyfans",
  "shared.submit.form.instagram": "Instagram (opciono)",
  "shared.submit.form.instagramPlaceholder": "@milicainstagram",
  "shared.submit.form.tiktok": "TikTok (opciono)",
  "shared.submit.form.tiktokPlaceholder": "@milicatiktok",
  "shared.submit.form.email": "Email",
  "shared.submit.form.emailPlaceholder": "ti@email.com",
  "shared.submit.form.messenger": "WhatsApp ili Telegram",
  "shared.submit.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "shared.submit.form.city": "Grad",
  "shared.submit.form.cityPlaceholder": "Tvoj grad",
  "shared.submit.form.about": "O tebi / tvom sadržaju",
  "shared.submit.form.aboutPlaceholder": "Kratak opis tvog profila i sadržaja…",
  "shared.submit.validation.nameMin": "Ime mora imati najmanje 2 karaktera",
  "shared.submit.validation.handle": "Unesi svoj handle",
  "shared.submit.validation.email": "Neispravna email adresa",
  "shared.submit.validation.messenger":
    "Unesite WhatsApp broj ili Telegram korisničko ime",
  "shared.messenger.private":
    "Koristimo samo da te kontaktiramo — nikada se ne prikazuje na sajtu.",
  "shared.submit.validation.messageMin":
    "Poruka mora imati najmanje 10 karaktera",
  "shared.submit.subject": "Prijava profila: @{handle}",
  "shared.submit.bodyHandle": "Handle kreatorke",
  "shared.submit.bodyCity": "Grad",
  "shared.submit.error":
    "Nešto je pošlo po zlu prilikom slanja. Pokušaj ponovo.",
  "shared.submit.success.title": "Hvala na prijavi!",
  "shared.submit.success.text":
    "Pregledaćemo tvoj profil i javićemo ti se što pre.",
  "shared.submit.success.again": "Pošalji novu prijavu",
  "shared.submit.sending": "Slanje…",
  "shared.submit.send": "Pošalji prijavu",
  "shared.submit.consent":
    "Slanjem prijave prihvataš da te kontaktiramo na navedenu email adresu.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Javićemo ti se na {email} ili na navedeni WhatsApp ili Telegram.",
  "shared.reply.spam":
    "Proveri i folder za neželjenu poštu (spam) — tamo naš odgovor zna da završi.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Izaberi…",
  "shared.multiSelect.searchPlaceholder": "Pretraži…",
  "shared.multiSelect.loading": "Učitavanje…",
  "shared.multiSelect.noOptions": "Nema opcija.",
  "shared.multiSelect.noResults": "Nema rezultata.",
  "shared.multiSelect.removeAria": "Ukloni {label}",
  "shared.multiSelect.emptyHint": "Još nema unetih opcija.",
  "shared.multiSelect.manageList": "Upravljaj listom",

  // ----- Image upload -----
  "shared.upload.notImage": "Fajl mora biti slika",
  "shared.upload.reloadFailed":
    "Slika nije mogla ponovo da se učita za isecanje (CORS).",
  "shared.upload.notSignedIn":
    "Nisi prijavljen — prijavi se kao administrator.",
  "shared.upload.noPermission":
    "Nemaš dozvolu za otpremanje. Proveri da li je tvoj nalog administratorski.",
  "shared.upload.genericError": "Otpremanje nije uspelo",
  "shared.upload.removeImage": "Ukloni sliku",
  "shared.upload.dropFile": "Pusti fajl…",
  "shared.upload.dragOrUpload": "Prevuci i pusti ili otpremi",
  "shared.upload.uploading": "Otpremanje…",
  "shared.upload.replaceImage": "Zameni sliku",
  "shared.upload.uploadImage": "Otpremi sliku",
  "shared.upload.editCrop": "Uredi isečak",
  "shared.upload.hint":
    "Otvara editor za isecanje — vidiš tačno šta će biti prikazano. Čuva se kao WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilna fotografija (4:5)",
  "shared.cropper.presetCover": "Naslovna slika (8:3)",
  "shared.cropper.loadError": "Slika nije mogla da se učita (CORS?)",
  "shared.cropper.canvasError": "Canvas nije dostupan",
  "shared.cropper.encodeError": "WebP enkodiranje nije uspelo",
  "shared.cropper.title": "Iseci sliku",
  "shared.cropper.subtitle": "{preset} — izlaz {w}×{h} WebP",
  "shared.cropper.close": "Zatvori",
  "shared.dialog.close": "Zatvori",
  "shared.skipToContent": "Pređi na sadržaj",
  "shared.cropper.zoom": "Zum",
  "shared.cropper.reset": "Resetuj",
  "shared.cropper.dragHint":
    "Prevuci sliku da je pomeriš; skroluj ili koristi klizač za zumiranje.",
  "shared.cropper.preview": "Pregled",
  "shared.cropper.previewCard": "Kartica u listi",
  "shared.cropper.previewAvatar": "Avatar na profilu",
  "shared.cropper.previewMobileHero": "Hero na mobilnom",
  "shared.cropper.previewDesktopHero": "Hero na desktopu",
  "shared.cropper.cancel": "Odustani",
  "shared.cropper.saving": "Čuvanje…",
  "shared.cropper.save": "Sačuvaj isečak",
  "shared.cropper.error": "Greška",

  // ----- Root 404 -----
  "shared.notFound.title": "Stranica nije pronađena",
  "shared.notFound.text":
    "Stranica koju tražiš ne postoji ili je premeštena. Pretraži imenik ili nastavi da istražuješ ispod.",
  "shared.notFound.searchPlaceholder": "Pretraži kreatorke…",
  "shared.notFound.searchAria": "Pretraga kreatorki",
  "shared.notFound.search": "Traži",
  "shared.notFound.allCreators": "Sve kreatorke",

  // ----- Root error screen -----
  "shared.error.title": "Stranica nije mogla da se učita",
  "shared.error.text":
    "Nešto je pošlo po zlu. Pokušaj ponovo ili se vrati na početnu.",
  "shared.error.retry": "Pokušaj ponovo",
  "shared.error.backHome": "Nazad na početnu",
};
