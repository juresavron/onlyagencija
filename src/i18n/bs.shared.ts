import type { enShared } from "./en.shared";

// Bosnian catalog for the SHARED area — identical keys to en.shared.ts
// (enforced by the Record type below). Machine-drafted Bosnian in the
// informal second person used across the site; MUST be reviewed by a native
// speaker before launch (launch gate). Tenant-injected {country} (nominative)
// appears ONLY in the frozen apposition "OnlyFans {country}"; {demonym} is a
// preposed feminine plural adjective before "kreatorke".
export const bsShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — početna",
  "shared.header.mainNav": "Glavna navigacija",
  "shared.header.mobileNav": "Mobilna navigacija",
  "shared.header.openMenu": "Otvori meni",
  "shared.header.closeMenu": "Zatvori meni",
  "shared.addProfile": "Dodaj profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — {demonym} OnlyFans kreatorke po gradovima i kategorijama.",
  "shared.footer.colDirectory": "Katalog",
  "shared.footer.linkAllCreators": "Sve kreatorke",
  "shared.footer.linkByCity": "Kreatorke po gradovima",
  "shared.footer.linkNew": "Nove kreatorke",
  "shared.footer.linkPopular": "Popularne kreatorke",
  "shared.footer.colCities": "Kreatorke po gradovima",
  "shared.footer.comingSoon": "Uskoro",
  "shared.footer.colLegal": "Pravno",
  "shared.footer.linkTerms": "Uslovi korištenja",
  "shared.footer.linkPrivacy": "Privatnost",
  "shared.footer.linkDmca": "DMCA / Prijava",
  "shared.footer.copyright":
    "© {year} {site} — nezavisni katalog. Nismo zvanično povezani s platformom.",
  "shared.footer.backToTop": "Nazad na vrh",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Provjera punoljetnosti",
  "shared.ageGate.title": "Imaš li 18 ili više godina?",
  "shared.ageGate.body1": "Sadržaj koji ćeš vidjeti namijenjen je ",
  "shared.ageGate.bodyEmphasis": "isključivo punoljetnima",
  "shared.ageGate.body2": ". Nastavkom potvrđuješ da imaš najmanje 18 godina.",
  "shared.ageGate.confirm": "Imam 18+ — nastavi",
  "shared.ageGate.cancel": "Otkaži",
  "shared.ageGate.remember": "Zapamtit ćemo tvoju potvrdu na ovom uređaju.",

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
  "shared.activity.verified": "Poveznica profila provjerena",
  "shared.activity.pillAria": "Prikaži obavijest",
  "shared.activity.justNow": "Sada",
  "shared.activity.minAgo": "U zadnjih sat vremena",
  "shared.activity.hoursAgo": "Prije nekoliko sati",
  "shared.activity.dismiss": "Sakrij obavještenja",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Ime / pseudonim",
  "shared.submit.form.namePlaceholder": "Amina H.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@aminaonlyfans",
  "shared.submit.form.instagram": "Instagram (opcionalno)",
  "shared.submit.form.instagramPlaceholder": "@aminainstagram",
  "shared.submit.form.tiktok": "TikTok (opcionalno)",
  "shared.submit.form.tiktokPlaceholder": "@aminatiktok",
  "shared.submit.form.email": "Email",
  "shared.submit.form.emailPlaceholder": "ime@email.com",
  "shared.submit.form.messenger": "WhatsApp ili Telegram",
  "shared.submit.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "shared.submit.form.city": "Grad",
  "shared.submit.form.cityPlaceholder": "Tvoj grad",
  "shared.submit.form.about": "O tebi / tvom sadržaju",
  "shared.submit.form.aboutPlaceholder": "Kratak opis tvog profila i sadržaja…",
  "shared.submit.validation.nameMin": "Ime mora imati najmanje 2 znaka",
  "shared.submit.validation.handle": "Unesi svoj handle",
  "shared.submit.validation.email": "Neispravna email adresa",
  "shared.submit.validation.messenger":
    "Unesite WhatsApp broj ili Telegram korisničko ime",
  "shared.messenger.private":
    "Koristimo samo da te kontaktiramo — nikada se ne prikazuje na sajtu.",
  "shared.submit.validation.messageMin":
    "Poruka mora imati najmanje 10 znakova",
  "shared.submit.subject": "Prijava novog profila: @{handle}",
  "shared.submit.bodyHandle": "Handle kreatorke",
  "shared.submit.bodyCity": "Grad",
  "shared.submit.error": "Došlo je do greške pri slanju. Pokušaj ponovo.",
  "shared.submit.success.title": "Hvala na prijavi!",
  "shared.submit.success.text":
    "Pregledat ćemo tvoj profil i javiti ti se u najkraćem roku.",
  "shared.submit.success.again": "Pošalji još jednu prijavu",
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
    "Javit ćemo ti se na {email} ili na navedeni WhatsApp ili Telegram.",
  "shared.reply.spam":
    "Provjeri i folder za neželjenu poštu (spam) — tu naš odgovor zna završiti.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Odaberi…",
  "shared.multiSelect.searchPlaceholder": "Pretraga…",
  "shared.multiSelect.loading": "Učitavanje…",
  "shared.multiSelect.noOptions": "Nema opcija.",
  "shared.multiSelect.noResults": "Nema rezultata.",
  "shared.multiSelect.removeAria": "Ukloni {label}",
  "shared.multiSelect.emptyHint": "Još nema unesenih opcija.",
  "shared.multiSelect.manageList": "Upravljaj listom",

  // ----- Image upload -----
  "shared.upload.notImage": "Datoteka mora biti slika",
  "shared.upload.reloadFailed":
    "Slika se nije mogla ponovo učitati za izrezivanje (CORS).",
  "shared.upload.notSignedIn":
    "Potrebna je prijava — prijavi se kao administrator.",
  "shared.upload.noPermission":
    "Nemaš dozvolu za učitavanje. Provjeri da li je tvoj račun administratorski.",
  "shared.upload.genericError": "Učitavanje nije uspjelo",
  "shared.upload.removeImage": "Ukloni sliku",
  "shared.upload.dropFile": "Pusti datoteku…",
  "shared.upload.dragOrUpload": "Prevuci i pusti ili učitaj",
  "shared.upload.uploading": "Učitavanje…",
  "shared.upload.replaceImage": "Zamijeni sliku",
  "shared.upload.uploadImage": "Učitaj sliku",
  "shared.upload.editCrop": "Uredi izrez",
  "shared.upload.hint":
    "Otvara uređivač izreza — vidiš tačno šta će biti prikazano. Čuva se kao WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilna fotografija (4:5)",
  "shared.cropper.presetCover": "Naslovna slika (8:3)",
  "shared.cropper.loadError": "Slika se ne može učitati (CORS?)",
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
    "Prevuci sliku da je pomjeriš; skrolaj ili koristi klizač za zumiranje.",
  "shared.cropper.preview": "Pregled",
  "shared.cropper.previewCard": "Kartica u listi",
  "shared.cropper.previewAvatar": "Avatar na profilu",
  "shared.cropper.previewMobileHero": "Hero na mobitelu",
  "shared.cropper.previewDesktopHero": "Hero na računaru",
  "shared.cropper.cancel": "Otkaži",
  "shared.cropper.saving": "Čuvanje…",
  "shared.cropper.save": "Sačuvaj izrez",
  "shared.cropper.error": "Greška",

  // ----- Root 404 -----
  "shared.notFound.title": "Stranica nije pronađena",
  "shared.notFound.text":
    "Stranica koju tražiš ne postoji ili je premještena. Pretraži katalog ili nastavi istraživati ispod.",
  "shared.notFound.searchPlaceholder": "Pretraga kreatorki…",
  "shared.notFound.searchAria": "Pretraga kreatorki",
  "shared.notFound.search": "Pretraži",
  "shared.notFound.allCreators": "Sve kreatorke",

  // ----- Root error screen -----
  "shared.error.title": "Stranica se nije uspjela učitati",
  "shared.error.text":
    "Nešto je pošlo po zlu. Pokušaj ponovo ili se vrati na početnu.",
  "shared.error.retry": "Pokušaj ponovo",
  "shared.error.backHome": "Nazad na početnu",
};
