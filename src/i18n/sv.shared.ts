import type { enShared } from "./en.shared";

// Swedish catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Country-neutral: country/city flavor lives in the tenant
// content pack, not here.
//
// Machine-drafted, natural-tone Swedish in the informal "du" used across the
// site; MUST be reviewed by a native speaker before launch (launch gate).
//
// {demonym} is the plural/definite adjective form ("svenska") and may sit only
// in plural or definite-singular slots — never in an indefinite singular one,
// which would need the uninflected "svensk".
export const svShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — startsidan",
  "shared.header.mainNav": "Huvudnavigering",
  "shared.header.mobileNav": "Mobilnavigering",
  "shared.header.openMenu": "Öppna menyn",
  "shared.header.closeMenu": "Stäng menyn",
  "shared.addProfile": "Lägg till profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — en katalog över {demonym} OnlyFans-modeller efter stad och kategori.",
  "shared.footer.colDirectory": "Katalog",
  "shared.footer.linkAllCreators": "Alla modeller",
  "shared.footer.linkByCity": "Modeller efter stad",
  "shared.footer.linkNew": "Nya modeller",
  "shared.footer.linkPopular": "Populära modeller",
  "shared.footer.colCities": "Modeller efter stad",
  "shared.footer.comingSoon": "Kommer snart",
  "shared.footer.colLegal": "Juridik",
  "shared.footer.linkTerms": "Användarvillkor",
  "shared.footer.linkPrivacy": "Integritet",
  "shared.footer.linkDmca": "DMCA / Anmälan",
  "shared.footer.copyright":
    "© {year} {site} — en oberoende katalog. Vi har ingen officiell koppling till plattformen.",
  "shared.footer.backToTop": "Tillbaka till toppen",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Ålderskontroll",
  "shared.ageGate.title": "Är du 18 år eller äldre?",
  "shared.ageGate.body1":
    "Innehållet du är på väg att se är endast avsett för ",
  "shared.ageGate.bodyEmphasis": "vuxna",
  "shared.ageGate.body2":
    ". Genom att fortsätta bekräftar du att du är minst 18 år.",
  "shared.ageGate.confirm": "Jag är 18+ — fortsätt",
  "shared.ageGate.cancel": "Avbryt",
  "shared.ageGate.remember":
    "Vi kommer ihåg din bekräftelse på den här enheten.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Någon gick in på {name}s OnlyFans",
  "shared.activity.subscribedOne": "Någon prenumererade på {name}",
  "shared.activity.subscribedMany": "{count} personer prenumererade på {name}",
  "shared.activity.cta": "Prenumerera du också",
  "shared.activity.eyebrowSubs": "Nya prenumeranter",
  "shared.activity.eyebrowFeatured": "Utvald",
  "shared.activity.featuredMsg": "Upptäck {name} på OnlyFans",
  "shared.activity.ctaPrice": "Prenumerera · {price}",
  "shared.activity.ctaTrial": "Prova gratis",
  "shared.activity.ctaView": "Se hennes OnlyFans",
  "shared.activity.verified": "Profillänk kontrollerad",
  "shared.activity.pillAria": "Visa avisering",
  "shared.activity.justNow": "Nu",
  "shared.activity.minAgo": "Under den senaste timmen",
  "shared.activity.hoursAgo": "För några timmar sedan",
  "shared.activity.dismiss": "Dölj aviseringar",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Namn / alias",
  "shared.submit.form.namePlaceholder": "Maria K.",
  "shared.submit.form.handle": "@ användarnamn",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (valfritt)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (valfritt)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "E-post",
  "shared.submit.form.emailPlaceholder": "du@epost.se",
  "shared.submit.form.messenger": "WhatsApp eller Telegram",
  "shared.submit.form.messengerPlaceholder":
    "@användarnamn eller telefonnummer",
  "shared.submit.form.city": "Stad",
  "shared.submit.form.cityPlaceholder": "Din stad",
  "shared.submit.form.about": "Om dig / ditt innehåll",
  "shared.submit.form.aboutPlaceholder":
    "En kort beskrivning av din profil och ditt innehåll…",
  "shared.submit.validation.nameMin": "Namnet måste innehålla minst 2 tecken",
  "shared.submit.validation.handle": "Ange ditt användarnamn",
  "shared.submit.validation.email": "Ogiltig e-postadress",
  "shared.submit.validation.messenger":
    "Ange ett WhatsApp-nummer eller ett Telegram-användarnamn",
  "shared.messenger.private":
    "Används bara för att kontakta dig — visas aldrig på sajten.",
  "shared.submit.validation.messageMin":
    "Meddelandet måste innehålla minst 10 tecken",
  "shared.submit.subject": "Inskickad profil: @{handle}",
  "shared.submit.bodyHandle": "Modellens användarnamn",
  "shared.submit.bodyCity": "Stad",
  "shared.submit.error":
    "Något gick fel när meddelandet skulle skickas. Försök igen.",
  "shared.submit.success.title": "Tack för din inskickade profil!",
  "shared.submit.success.text":
    "Vi granskar din profil och återkommer så snart som möjligt.",
  "shared.submit.success.again": "Skicka in en ny profil",
  "shared.submit.sending": "Skickar…",
  "shared.submit.send": "Skicka in profilen",
  "shared.submit.consent":
    "Genom att skicka in det här formuläret godkänner du att vi får kontakta dig på den angivna e-postadressen.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Vi svarar dig på {email} eller på den WhatsApp eller Telegram du angav.",
  "shared.reply.spam": "Kolla även skräpposten — vårt svar hamnar ibland där.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Välj…",
  "shared.multiSelect.searchPlaceholder": "Sök…",
  "shared.multiSelect.loading": "Laddar…",
  "shared.multiSelect.noOptions": "Inga alternativ.",
  "shared.multiSelect.noResults": "Inga träffar.",
  "shared.multiSelect.removeAria": "Ta bort {label}",
  "shared.multiSelect.emptyHint": "Inga alternativ inlagda ännu.",
  "shared.multiSelect.manageList": "Hantera listan",

  // ----- Image upload -----
  "shared.upload.notImage": "Filen måste vara en bild",
  "shared.upload.reloadFailed":
    "Bilden kunde inte läsas in på nytt för beskärning (CORS).",
  "shared.upload.notSignedIn":
    "Du är inte inloggad — logga in som administratör.",
  "shared.upload.noPermission":
    "Du har inte behörighet att ladda upp. Kontrollera att ditt konto är administratör.",
  "shared.upload.genericError": "Uppladdningen misslyckades",
  "shared.upload.removeImage": "Ta bort bilden",
  "shared.upload.dropFile": "Släpp filen…",
  "shared.upload.dragOrUpload": "Dra och släpp eller ladda upp",
  "shared.upload.uploading": "Laddar upp…",
  "shared.upload.replaceImage": "Byt ut bilden",
  "shared.upload.uploadImage": "Ladda upp bild",
  "shared.upload.editCrop": "Redigera beskärningen",
  "shared.upload.hint":
    "Öppnar beskärningsverktyget — du ser exakt vad som visas. Sparas som WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profilbild (4:5)",
  "shared.cropper.presetCover": "Omslagsbild (8:3)",
  "shared.cropper.loadError": "Bilden kunde inte läsas in (CORS?)",
  "shared.cropper.canvasError": "Canvas är inte tillgängligt",
  "shared.cropper.encodeError": "WebP-kodningen misslyckades",
  "shared.cropper.title": "Beskär bilden",
  "shared.cropper.subtitle": "{preset} — utdata {w}×{h} WebP",
  "shared.cropper.close": "Stäng",
  "shared.dialog.close": "Stäng",
  "shared.skipToContent": "Hoppa till innehåll",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Återställ",
  "shared.cropper.dragHint":
    "Dra i bilden för att flytta den; scrolla eller använd reglaget för att zooma.",
  "shared.cropper.preview": "Förhandsvisning",
  "shared.cropper.previewCard": "Kort i listan",
  "shared.cropper.previewAvatar": "Avatar på profilen",
  "shared.cropper.previewMobileHero": "Mobilbanner",
  "shared.cropper.previewDesktopHero": "Skrivbordsbanner",
  "shared.cropper.cancel": "Avbryt",
  "shared.cropper.saving": "Sparar…",
  "shared.cropper.save": "Spara beskärningen",
  "shared.cropper.error": "Fel",

  // ----- Root 404 -----
  "shared.notFound.title": "Sidan hittades inte",
  "shared.notFound.text":
    "Sidan du letar efter finns inte eller har flyttats. Sök i katalogen, eller fortsätt utforska nedan.",
  "shared.notFound.searchPlaceholder": "Sök efter modeller…",
  "shared.notFound.searchAria": "Sök efter modeller",
  "shared.notFound.search": "Sök",
  "shared.notFound.allCreators": "Alla modeller",

  // ----- Root error screen -----
  "shared.error.title": "Sidan kunde inte laddas",
  "shared.error.text":
    "Något gick fel. Försök igen, eller gå tillbaka till startsidan.",
  "shared.error.retry": "Försök igen",
  "shared.error.backHome": "Tillbaka till startsidan",
} as const;
