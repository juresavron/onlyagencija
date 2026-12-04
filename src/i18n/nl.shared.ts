import type { enShared } from "./en.shared";

// Dutch catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Country-neutral: country/city flavor lives in the tenant
// content pack, not here.
export const nlShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — home",
  "shared.header.mainNav": "Hoofdnavigatie",
  "shared.header.mobileNav": "Mobiele navigatie",
  "shared.header.openMenu": "Menu openen",
  "shared.header.closeMenu": "Menu sluiten",
  "shared.addProfile": "Profiel toevoegen",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — een directory van {demonym} OnlyFans-modellen, per stad en categorie.",
  "shared.footer.colDirectory": "Directory",
  "shared.footer.linkAllCreators": "Alle modellen",
  "shared.footer.linkByCity": "Modellen per stad",
  "shared.footer.linkNew": "Nieuwe modellen",
  "shared.footer.linkPopular": "Populaire modellen",
  "shared.footer.colCities": "Modellen per stad",
  "shared.footer.comingSoon": "Binnenkort beschikbaar",
  "shared.footer.colLegal": "Juridisch",
  "shared.footer.linkTerms": "Gebruiksvoorwaarden",
  "shared.footer.linkPrivacy": "Privacy",
  "shared.footer.linkDmca": "DMCA / Melden",
  "shared.footer.copyright":
    "© {year} {site} — een onafhankelijke directory. We zijn niet officieel verbonden aan het platform.",
  "shared.footer.backToTop": "Terug naar boven",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Leeftijdsverificatie",
  "shared.ageGate.title": "Ben je 18 jaar of ouder?",
  "shared.ageGate.body1": "De content die je gaat bekijken is bestemd voor ",
  "shared.ageGate.bodyEmphasis": "uitsluitend volwassenen",
  "shared.ageGate.body2":
    ". Door verder te gaan bevestig je dat je minstens 18 jaar oud bent.",
  "shared.ageGate.confirm": "Ik ben 18+ — doorgaan",
  "shared.ageGate.cancel": "Annuleren",
  "shared.ageGate.remember": "We onthouden je bevestiging op dit apparaat.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Iemand ging naar de OnlyFans van {name}",
  "shared.activity.subscribedOne": "Iemand heeft zich op {name} geabonneerd",
  "shared.activity.subscribedMany":
    "{count} mensen hebben zich op {name} geabonneerd",
  "shared.activity.cta": "Abonneer je ook",
  "shared.activity.eyebrowSubs": "Nieuwe abonnees",
  "shared.activity.eyebrowFeatured": "Uitgelicht",
  "shared.activity.featuredMsg": "Ontdek {name} op OnlyFans",
  "shared.activity.ctaPrice": "Abonneer · {price}",
  "shared.activity.ctaTrial": "Probeer gratis",
  "shared.activity.ctaView": "Bekijk haar OnlyFans",
  "shared.activity.verified": "Profiellink gecontroleerd",
  "shared.activity.pillAria": "Melding tonen",
  "shared.activity.justNow": "Nu",
  "shared.activity.minAgo": "In het afgelopen uur",
  "shared.activity.hoursAgo": "Een paar uur geleden",
  "shared.activity.dismiss": "Meldingen verbergen",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Naam / alias",
  "shared.submit.form.namePlaceholder": "Marieke K.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@mariekeonlyfans",
  "shared.submit.form.instagram": "Instagram (optioneel)",
  "shared.submit.form.instagramPlaceholder": "@mariekeinstagram",
  "shared.submit.form.tiktok": "TikTok (optioneel)",
  "shared.submit.form.tiktokPlaceholder": "@marieketiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "jij@email.com",
  "shared.submit.form.messenger": "WhatsApp of Telegram",
  "shared.submit.form.messengerPlaceholder":
    "@gebruikersnaam of telefoonnummer",
  "shared.submit.form.city": "Stad",
  "shared.submit.form.cityPlaceholder": "Je stad",
  "shared.submit.form.about": "Over jou / je content",
  "shared.submit.form.aboutPlaceholder":
    "Een korte beschrijving van je profiel en content…",
  "shared.submit.validation.nameMin":
    "De naam moet minstens 2 tekens lang zijn",
  "shared.submit.validation.handle": "Vul je handle in",
  "shared.submit.validation.email": "Ongeldig e-mailadres",
  "shared.submit.validation.messenger":
    "Vul een WhatsApp-nummer of een Telegram-gebruikersnaam in",
  "shared.messenger.private":
    "Alleen om contact met je op te nemen — nooit zichtbaar op de site.",
  "shared.submit.validation.messageMin":
    "Het bericht moet minstens 10 tekens lang zijn",
  "shared.submit.subject": "Profielaanmelding: @{handle}",
  "shared.submit.bodyHandle": "Handle van het model",
  "shared.submit.bodyCity": "Stad",
  "shared.submit.error":
    "Er is iets misgegaan bij het verzenden. Probeer het opnieuw.",
  "shared.submit.success.title": "Bedankt voor je aanmelding!",
  "shared.submit.success.text":
    "We beoordelen je profiel en nemen zo snel mogelijk contact met je op.",
  "shared.submit.success.again": "Nog een aanmelding versturen",
  "shared.submit.sending": "Verzenden…",
  "shared.submit.send": "Aanmelding versturen",
  "shared.submit.consent":
    "Door je aan te melden ga je ermee akkoord dat we contact met je mogen opnemen via het opgegeven e-mailadres.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "We reageren op {email} of via de WhatsApp of Telegram die je hebt opgegeven.",
  "shared.reply.spam":
    "Kijk ook even in je spammap — daar belandt ons antwoord soms.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Selecteren…",
  "shared.multiSelect.searchPlaceholder": "Zoeken…",
  "shared.multiSelect.loading": "Laden…",
  "shared.multiSelect.noOptions": "Geen opties.",
  "shared.multiSelect.noResults": "Geen resultaten.",
  "shared.multiSelect.removeAria": "{label} verwijderen",
  "shared.multiSelect.emptyHint": "Nog geen opties ingevoerd.",
  "shared.multiSelect.manageList": "Lijst beheren",

  // ----- Image upload -----
  "shared.upload.notImage": "Het bestand moet een afbeelding zijn",
  "shared.upload.reloadFailed":
    "De afbeelding kon niet opnieuw worden geladen om bij te snijden (CORS).",
  "shared.upload.notSignedIn": "Je bent niet ingelogd — log in als beheerder.",
  "shared.upload.noPermission":
    "Je hebt geen rechten om te uploaden. Controleer of je account een beheerdersaccount is.",
  "shared.upload.genericError": "Uploaden mislukt",
  "shared.upload.removeImage": "Afbeelding verwijderen",
  "shared.upload.dropFile": "Laat het bestand los…",
  "shared.upload.dragOrUpload": "Sleep hierheen of upload",
  "shared.upload.uploading": "Uploaden…",
  "shared.upload.replaceImage": "Afbeelding vervangen",
  "shared.upload.uploadImage": "Afbeelding uploaden",
  "shared.upload.editCrop": "Uitsnede bewerken",
  "shared.upload.hint":
    "Opent de bijsnij-editor — je ziet precies wat er getoond wordt. Opgeslagen als WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profielfoto (4:5)",
  "shared.cropper.presetCover": "Omslagafbeelding (8:3)",
  "shared.cropper.loadError": "De afbeelding kon niet worden geladen (CORS?)",
  "shared.cropper.canvasError": "Canvas is niet beschikbaar",
  "shared.cropper.encodeError": "WebP-codering mislukt",
  "shared.cropper.title": "Afbeelding bijsnijden",
  "shared.cropper.subtitle": "{preset} — uitvoer {w}×{h} WebP",
  "shared.cropper.close": "Sluiten",
  "shared.dialog.close": "Sluiten",
  "shared.skipToContent": "Ga naar de inhoud",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Resetten",
  "shared.cropper.dragHint":
    "Sleep de afbeelding om hem te verplaatsen; scroll of gebruik de schuifregelaar om te zoomen.",
  "shared.cropper.preview": "Voorbeeld",
  "shared.cropper.previewCard": "Kaart in de lijst",
  "shared.cropper.previewAvatar": "Avatar op het profiel",
  "shared.cropper.previewMobileHero": "Mobiele hero",
  "shared.cropper.previewDesktopHero": "Desktop-hero",
  "shared.cropper.cancel": "Annuleren",
  "shared.cropper.saving": "Opslaan…",
  "shared.cropper.save": "Uitsnede opslaan",
  "shared.cropper.error": "Fout",

  // ----- Root 404 -----
  "shared.notFound.title": "Pagina niet gevonden",
  "shared.notFound.text":
    "De pagina die je zoekt bestaat niet of is verplaatst. Zoek in de directory of blijf hieronder verkennen.",
  "shared.notFound.searchPlaceholder": "Zoek modellen…",
  "shared.notFound.searchAria": "Zoek modellen",
  "shared.notFound.search": "Zoeken",
  "shared.notFound.allCreators": "Alle modellen",

  // ----- Root error screen -----
  "shared.error.title": "De pagina kon niet worden geladen",
  "shared.error.text":
    "Er is iets misgegaan. Probeer het opnieuw of ga terug naar de homepage.",
  "shared.error.retry": "Opnieuw proberen",
  "shared.error.backHome": "Terug naar home",
} as const;
