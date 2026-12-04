import type { enShared } from "./en.shared";

// Norwegian Bokmål catalog — SHARED area. Identical keys to en.shared
// (enforced by the Record type below). Country-neutral: country/city flavor
// lives in the tenant content pack, not here.
//
// Machine-drafted, natural-tone Bokmål in the informal "du" used across the
// site; MUST be reviewed by a native speaker before launch (launch gate).
//
// {demonym} is the -e (definite/plural) adjective form ("norske") and may sit
// only in plural or definite-singular slots — never in an indefinite singular
// one, which would need the uninflected "norsk".
export const nbShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — forsiden",
  "shared.header.mainNav": "Hovednavigasjon",
  "shared.header.mobileNav": "Mobilnavigasjon",
  "shared.header.openMenu": "Åpne menyen",
  "shared.header.closeMenu": "Lukk menyen",
  "shared.addProfile": "Legg til profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — en katalog over {demonym} OnlyFans-modeller etter by og kategori.",
  "shared.footer.colDirectory": "Katalog",
  "shared.footer.linkAllCreators": "Alle modeller",
  "shared.footer.linkByCity": "Modeller etter by",
  "shared.footer.linkNew": "Nye modeller",
  "shared.footer.linkPopular": "Populære modeller",
  "shared.footer.colCities": "Modeller etter by",
  "shared.footer.comingSoon": "Kommer snart",
  "shared.footer.colLegal": "Juridisk",
  "shared.footer.linkTerms": "Brukervilkår",
  "shared.footer.linkPrivacy": "Personvern",
  "shared.footer.linkDmca": "DMCA / Rapportering",
  "shared.footer.copyright":
    "© {year} {site} — en uavhengig katalog. Vi er ikke offisielt tilknyttet plattformen.",
  "shared.footer.backToTop": "Tilbake til toppen",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Aldersbekreftelse",
  "shared.ageGate.title": "Er du 18 år eller eldre?",
  "shared.ageGate.body1": "Innholdet du er i ferd med å se, er kun ment for ",
  "shared.ageGate.bodyEmphasis": "voksne",
  "shared.ageGate.body2":
    ". Ved å fortsette bekrefter du at du er minst 18 år.",
  "shared.ageGate.confirm": "Jeg er 18+ — fortsett",
  "shared.ageGate.cancel": "Avbryt",
  "shared.ageGate.remember": "Vi husker bekreftelsen din på denne enheten.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Noen gikk inn på OnlyFans-profilen til {name}",
  "shared.activity.subscribedOne": "Noen abonnerte på {name}",
  "shared.activity.subscribedMany": "{count} personer abonnerte på {name}",
  "shared.activity.cta": "Abonner du også",
  "shared.activity.eyebrowSubs": "Nye abonnenter",
  "shared.activity.eyebrowFeatured": "Utvalgt",
  "shared.activity.featuredMsg": "Oppdag {name} på OnlyFans",
  "shared.activity.ctaPrice": "Abonner · {price}",
  "shared.activity.ctaTrial": "Prøv gratis",
  "shared.activity.ctaView": "Se hennes OnlyFans",
  "shared.activity.verified": "Profillenke kontrollert",
  "shared.activity.pillAria": "Vis varsel",
  "shared.activity.justNow": "Nå",
  "shared.activity.minAgo": "I løpet av den siste timen",
  "shared.activity.hoursAgo": "For et par timer siden",
  "shared.activity.dismiss": "Skjul varsler",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Navn / alias",
  "shared.submit.form.namePlaceholder": "Maria K.",
  "shared.submit.form.handle": "@ brukernavn",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (valgfritt)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (valgfritt)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "E-post",
  "shared.submit.form.emailPlaceholder": "deg@epost.no",
  "shared.submit.form.messenger": "WhatsApp eller Telegram",
  "shared.submit.form.messengerPlaceholder": "@brukernavn eller telefonnummer",
  "shared.submit.form.city": "By",
  "shared.submit.form.cityPlaceholder": "Byen din",
  "shared.submit.form.about": "Om deg / innholdet ditt",
  "shared.submit.form.aboutPlaceholder":
    "En kort beskrivelse av profilen din og innholdet ditt…",
  "shared.submit.validation.nameMin": "Navnet må inneholde minst 2 tegn",
  "shared.submit.validation.handle": "Skriv inn brukernavnet ditt",
  "shared.submit.validation.email": "Ugyldig e-postadresse",
  "shared.submit.validation.messenger":
    "Oppgi et WhatsApp-nummer eller et Telegram-brukernavn",
  "shared.messenger.private":
    "Brukes kun for å kontakte deg — vises aldri på nettstedet.",
  "shared.submit.validation.messageMin": "Meldingen må inneholde minst 10 tegn",
  "shared.submit.subject": "Innsending av profil: @{handle}",
  "shared.submit.bodyHandle": "Modellens brukernavn",
  "shared.submit.bodyCity": "By",
  "shared.submit.error": "Noe gikk galt under sendingen. Prøv igjen.",
  "shared.submit.success.title": "Takk for innsendingen!",
  "shared.submit.success.text":
    "Vi går gjennom profilen din og svarer så raskt som mulig.",
  "shared.submit.success.again": "Send inn en ny profil",
  "shared.submit.sending": "Sender…",
  "shared.submit.send": "Send inn profilen",
  "shared.submit.consent":
    "Ved å sende inn dette skjemaet godtar du at vi kan kontakte deg på den oppgitte e-postadressen.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Vi svarer deg på {email} eller på WhatsApp eller Telegram du oppga.",
  "shared.reply.spam":
    "Sjekk også søppelpostmappen — svaret vårt havner av og til der.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Velg…",
  "shared.multiSelect.searchPlaceholder": "Søk…",
  "shared.multiSelect.loading": "Laster…",
  "shared.multiSelect.noOptions": "Ingen alternativer.",
  "shared.multiSelect.noResults": "Ingen treff.",
  "shared.multiSelect.removeAria": "Fjern {label}",
  "shared.multiSelect.emptyHint": "Ingen alternativer lagt inn ennå.",
  "shared.multiSelect.manageList": "Administrer listen",

  // ----- Image upload -----
  "shared.upload.notImage": "Filen må være et bilde",
  "shared.upload.reloadFailed":
    "Bildet kunne ikke lastes inn på nytt for beskjæring (CORS).",
  "shared.upload.notSignedIn":
    "Du er ikke logget inn — logg inn som administrator.",
  "shared.upload.noPermission":
    "Du har ikke tillatelse til å laste opp. Kontroller at kontoen din er administrator.",
  "shared.upload.genericError": "Opplastingen mislyktes",
  "shared.upload.removeImage": "Fjern bildet",
  "shared.upload.dropFile": "Slipp filen…",
  "shared.upload.dragOrUpload": "Dra og slipp eller last opp",
  "shared.upload.uploading": "Laster opp…",
  "shared.upload.replaceImage": "Bytt ut bildet",
  "shared.upload.uploadImage": "Last opp bilde",
  "shared.upload.editCrop": "Rediger beskjæringen",
  "shared.upload.hint":
    "Åpner beskjæringsverktøyet — du ser nøyaktig hva som blir vist. Lagres som WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilbilde (4:5)",
  "shared.cropper.presetCover": "Forsidebilde (8:3)",
  "shared.cropper.loadError": "Bildet kunne ikke lastes inn (CORS?)",
  "shared.cropper.canvasError": "Canvas er ikke tilgjengelig",
  "shared.cropper.encodeError": "WebP-koding mislyktes",
  "shared.cropper.title": "Beskjær bildet",
  "shared.cropper.subtitle": "{preset} — utdata {w}×{h} WebP",
  "shared.cropper.close": "Lukk",
  "shared.dialog.close": "Lukk",
  "shared.skipToContent": "Gå til innhold",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Nullstill",
  "shared.cropper.dragHint":
    "Dra i bildet for å flytte det; scroll eller bruk glidebryteren for å zoome.",
  "shared.cropper.preview": "Forhåndsvisning",
  "shared.cropper.previewCard": "Kort i listen",
  "shared.cropper.previewAvatar": "Avatar på profilen",
  "shared.cropper.previewMobileHero": "Mobilbanner",
  "shared.cropper.previewDesktopHero": "Skrivebordsbanner",
  "shared.cropper.cancel": "Avbryt",
  "shared.cropper.saving": "Lagrer…",
  "shared.cropper.save": "Lagre beskjæringen",
  "shared.cropper.error": "Feil",

  // ----- Root 404 -----
  "shared.notFound.title": "Fant ikke siden",
  "shared.notFound.text":
    "Siden du leter etter, finnes ikke eller er flyttet. Søk i katalogen, eller utforsk videre nedenfor.",
  "shared.notFound.searchPlaceholder": "Søk etter modeller…",
  "shared.notFound.searchAria": "Søk etter modeller",
  "shared.notFound.search": "Søk",
  "shared.notFound.allCreators": "Alle modeller",

  // ----- Root error screen -----
  "shared.error.title": "Siden kunne ikke lastes",
  "shared.error.text":
    "Noe gikk galt. Prøv igjen, eller gå tilbake til forsiden.",
  "shared.error.retry": "Prøv igjen",
  "shared.error.backHome": "Tilbake til forsiden",
} as const;
