import type { enShared } from "./en.shared";

// Danish catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Country-neutral: country/city flavor lives in the tenant
// content pack, not here.
export const daShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — forside",
  "shared.header.mainNav": "Hovednavigation",
  "shared.header.mobileNav": "Mobilnavigation",
  "shared.header.openMenu": "Åbn menu",
  "shared.header.closeMenu": "Luk menu",
  "shared.addProfile": "Tilføj profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — et katalog over {demonym} OnlyFans-modeller efter by og kategori.",
  "shared.footer.colDirectory": "Katalog",
  "shared.footer.linkAllCreators": "Alle modeller",
  "shared.footer.linkByCity": "Modeller efter by",
  "shared.footer.linkNew": "Nye modeller",
  "shared.footer.linkPopular": "Populære modeller",
  "shared.footer.colCities": "Modeller efter by",
  "shared.footer.comingSoon": "Kommer snart",
  "shared.footer.colLegal": "Juridisk",
  "shared.footer.linkTerms": "Brugsvilkår",
  "shared.footer.linkPrivacy": "Privatliv",
  "shared.footer.linkDmca": "DMCA / Indberetning",
  "shared.footer.copyright":
    "© {year} {site} — et uafhængigt katalog. Vi er ikke officielt tilknyttet platformen.",
  "shared.footer.backToTop": "Tilbage til toppen",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Aldersverificering",
  "shared.ageGate.title": "Er du 18 år eller derover?",
  "shared.ageGate.body1": "Det indhold, du er ved at se, er kun beregnet til ",
  "shared.ageGate.bodyEmphasis": "voksne",
  "shared.ageGate.body2":
    ". Ved at fortsætte bekræfter du, at du er mindst 18 år.",
  "shared.ageGate.confirm": "Jeg er 18+ — fortsæt",
  "shared.ageGate.cancel": "Annullér",
  "shared.ageGate.remember": "Vi husker din bekræftelse på denne enhed.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Nogen gik ind på {name}s OnlyFans",
  "shared.activity.subscribedOne": "Nogen abonnerede på {name}",
  "shared.activity.subscribedMany": "{count} personer abonnerede på {name}",
  "shared.activity.cta": "Abonnér du også",
  "shared.activity.eyebrowSubs": "Nye abonnenter",
  "shared.activity.eyebrowFeatured": "Udvalgt",
  "shared.activity.featuredMsg": "Oplev {name} på OnlyFans",
  "shared.activity.ctaPrice": "Abonnér · {price}",
  "shared.activity.ctaTrial": "Prøv gratis",
  "shared.activity.ctaView": "Se hendes OnlyFans",
  "shared.activity.verified": "Profillink kontrolleret",
  "shared.activity.pillAria": "Vis notifikation",
  "shared.activity.justNow": "Nu",
  "shared.activity.minAgo": "Inden for den seneste time",
  "shared.activity.hoursAgo": "For et par timer siden",
  "shared.activity.dismiss": "Skjul notifikationer",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Navn / alias",
  "shared.submit.form.namePlaceholder": "Maria K.",
  "shared.submit.form.handle": "@ brugernavn",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (valgfrit)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (valgfrit)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "dig@email.com",
  "shared.submit.form.messenger": "WhatsApp eller Telegram",
  "shared.submit.form.messengerPlaceholder": "@brugernavn eller telefonnummer",
  "shared.submit.form.city": "By",
  "shared.submit.form.cityPlaceholder": "Din by",
  "shared.submit.form.about": "Om dig / dit indhold",
  "shared.submit.form.aboutPlaceholder":
    "En kort beskrivelse af din profil og dit indhold…",
  "shared.submit.validation.nameMin": "Navnet skal indeholde mindst 2 tegn",
  "shared.submit.validation.handle": "Indtast dit brugernavn",
  "shared.submit.validation.email": "Ugyldig e-mailadresse",
  "shared.submit.validation.messenger":
    "Angiv et WhatsApp-nummer eller et Telegram-brugernavn",
  "shared.messenger.private":
    "Bruges kun til at kontakte dig — vises aldrig på sitet.",
  "shared.submit.validation.messageMin":
    "Beskeden skal indeholde mindst 10 tegn",
  "shared.submit.subject": "Tilføjelse af profil: @{handle}",
  "shared.submit.bodyHandle": "Modellens brugernavn",
  "shared.submit.bodyCity": "By",
  "shared.submit.error":
    "Der opstod en fejl under afsendelsen. Prøv venligst igen.",
  "shared.submit.success.title": "Tak for din profil!",
  "shared.submit.success.text":
    "Vi gennemgår din profil og vender tilbage så hurtigt som muligt.",
  "shared.submit.success.again": "Send en ny profil",
  "shared.submit.sending": "Sender…",
  "shared.submit.send": "Send profilen",
  "shared.submit.consent":
    "Ved at indsende denne formular accepterer du, at vi må kontakte dig på den angivne e-mailadresse.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Vi svarer dig på {email} eller på den WhatsApp eller Telegram, du har oplyst.",
  "shared.reply.spam":
    "Tjek også din spammappe — vores svar lander nogle gange der.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Vælg…",
  "shared.multiSelect.searchPlaceholder": "Søg…",
  "shared.multiSelect.loading": "Indlæser…",
  "shared.multiSelect.noOptions": "Ingen muligheder.",
  "shared.multiSelect.noResults": "Ingen resultater.",
  "shared.multiSelect.removeAria": "Fjern {label}",
  "shared.multiSelect.emptyHint": "Ingen muligheder indtastet endnu.",
  "shared.multiSelect.manageList": "Administrér listen",

  // ----- Image upload -----
  "shared.upload.notImage": "Filen skal være et billede",
  "shared.upload.reloadFailed":
    "Billedet kunne ikke genindlæses til beskæring (CORS).",
  "shared.upload.notSignedIn":
    "Du er ikke logget ind — log ind som administrator.",
  "shared.upload.noPermission":
    "Du har ikke tilladelse til at uploade. Kontrollér, at din konto er administrator.",
  "shared.upload.genericError": "Upload mislykkedes",
  "shared.upload.removeImage": "Fjern billede",
  "shared.upload.dropFile": "Slip filen…",
  "shared.upload.dragOrUpload": "Træk og slip eller upload",
  "shared.upload.uploading": "Uploader…",
  "shared.upload.replaceImage": "Erstat billede",
  "shared.upload.uploadImage": "Upload billede",
  "shared.upload.editCrop": "Redigér beskæring",
  "shared.upload.hint":
    "Åbner beskæringseditoren — du ser præcis, hvad der bliver vist. Gemmes som WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilbillede (4:5)",
  "shared.cropper.presetCover": "Coverbillede (8:3)",
  "shared.cropper.loadError": "Billedet kunne ikke indlæses (CORS?)",
  "shared.cropper.canvasError": "Canvas er ikke tilgængeligt",
  "shared.cropper.encodeError": "WebP-kodning mislykkedes",
  "shared.cropper.title": "Beskær billede",
  "shared.cropper.subtitle": "{preset} — output {w}×{h} WebP",
  "shared.cropper.close": "Luk",
  "shared.dialog.close": "Luk",
  "shared.skipToContent": "Gå til indhold",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Nulstil",
  "shared.cropper.dragHint":
    "Træk i billedet for at flytte det; scroll eller brug skyderen for at zoome.",
  "shared.cropper.preview": "Forhåndsvisning",
  "shared.cropper.previewCard": "Kort på listen",
  "shared.cropper.previewAvatar": "Avatar på profilen",
  "shared.cropper.previewMobileHero": "Mobilbanner",
  "shared.cropper.previewDesktopHero": "Skrivebordsbanner",
  "shared.cropper.cancel": "Annullér",
  "shared.cropper.saving": "Gemmer…",
  "shared.cropper.save": "Gem beskæring",
  "shared.cropper.error": "Fejl",

  // ----- Root 404 -----
  "shared.notFound.title": "Siden blev ikke fundet",
  "shared.notFound.text":
    "Den side, du leder efter, findes ikke eller er blevet flyttet. Søg i kataloget, eller udforsk videre nedenfor.",
  "shared.notFound.searchPlaceholder": "Søg efter modeller…",
  "shared.notFound.searchAria": "Søg efter modeller",
  "shared.notFound.search": "Søg",
  "shared.notFound.allCreators": "Alle modeller",

  // ----- Root error screen -----
  "shared.error.title": "Siden kunne ikke indlæses",
  "shared.error.text":
    "Der opstod en fejl. Prøv igen, eller vend tilbage til forsiden.",
  "shared.error.retry": "Prøv igen",
  "shared.error.backHome": "Tilbage til forsiden",
} as const;
