import type { enShared } from "./en.shared";

// Finnish catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Country-neutral: country/city flavor lives in the tenant
// content pack, not here.
export const fiShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — etusivu",
  "shared.header.mainNav": "Päänavigointi",
  "shared.header.mobileNav": "Mobiilinavigointi",
  "shared.header.openMenu": "Avaa valikko",
  "shared.header.closeMenu": "Sulje valikko",
  "shared.addProfile": "Lisää profiili",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — hakemisto: {demonym} OnlyFans-mallit kaupungin ja kategorian mukaan.",
  "shared.footer.colDirectory": "Hakemisto",
  "shared.footer.linkAllCreators": "Kaikki mallit",
  "shared.footer.linkByCity": "Mallit kaupungeittain",
  "shared.footer.linkNew": "Uudet mallit",
  "shared.footer.linkPopular": "Suositut mallit",
  "shared.footer.colCities": "Mallit kaupungeittain",
  "shared.footer.comingSoon": "Tulossa pian",
  "shared.footer.colLegal": "Lakiasiat",
  "shared.footer.linkTerms": "Käyttöehdot",
  "shared.footer.linkPrivacy": "Tietosuoja",
  "shared.footer.linkDmca": "DMCA / Ilmoitus",
  "shared.footer.copyright":
    "© {year} {site} — riippumaton hakemisto. Emme ole virallisesti sidoksissa alustaan.",
  "shared.footer.backToTop": "Takaisin ylös",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Iän vahvistus",
  "shared.ageGate.title": "Oletko 18-vuotias tai vanhempi?",
  "shared.ageGate.body1": "Sisältö, jota olet avaamassa, on tarkoitettu ",
  "shared.ageGate.bodyEmphasis": "vain aikuisille",
  "shared.ageGate.body2":
    ". Jatkamalla vahvistat olevasi vähintään 18-vuotias.",
  "shared.ageGate.confirm": "Olen yli 18 — jatka",
  "shared.ageGate.cancel": "Peruuta",
  "shared.ageGate.remember": "Muistamme vahvistuksesi tällä laitteella.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Live",
  "shared.activity.openedOf": "Joku siirtyi käyttäjän {name} OnlyFansiin",
  "shared.activity.subscribedOne": "Joku tilasi käyttäjän {name}",
  "shared.activity.subscribedMany": "{count} ihmistä tilasi käyttäjän {name}",
  "shared.activity.cta": "Tilaa sinäkin",
  "shared.activity.eyebrowSubs": "Uudet tilaajat",
  "shared.activity.eyebrowFeatured": "Suositeltu",
  "shared.activity.featuredMsg": "Tutustu käyttäjään {name} OnlyFansissa",
  "shared.activity.ctaPrice": "Tilaa · {price}",
  "shared.activity.ctaTrial": "Kokeile ilmaiseksi",
  "shared.activity.ctaView": "Katso hänen OnlyFansinsa",
  "shared.activity.verified": "Profiililinkki tarkistettu",
  "shared.activity.pillAria": "Näytä ilmoitus",
  "shared.activity.justNow": "Nyt",
  "shared.activity.minAgo": "Viimeisen tunnin aikana",
  "shared.activity.hoursAgo": "Muutama tunti sitten",
  "shared.activity.dismiss": "Piilota ilmoitukset",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Nimi / alias",
  "shared.submit.form.namePlaceholder": "Maria K.",
  "shared.submit.form.handle": "@ käyttäjänimi",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (valinnainen)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (valinnainen)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "Sähköposti",
  "shared.submit.form.emailPlaceholder": "sinä@esimerkki.com",
  "shared.submit.form.messenger": "WhatsApp tai Telegram",
  "shared.submit.form.messengerPlaceholder":
    "@käyttäjätunnus tai puhelinnumero",
  "shared.submit.form.city": "Kaupunki",
  "shared.submit.form.cityPlaceholder": "Kaupunkisi",
  "shared.submit.form.about": "Sinusta / sisällöstäsi",
  "shared.submit.form.aboutPlaceholder":
    "Lyhyt kuvaus profiilistasi ja sisällöstäsi…",
  "shared.submit.validation.nameMin": "Nimessä on oltava vähintään 2 merkkiä",
  "shared.submit.validation.handle": "Anna käyttäjänimesi",
  "shared.submit.validation.email": "Virheellinen sähköpostiosoite",
  "shared.submit.validation.messenger":
    "Anna WhatsApp-numero tai Telegram-käyttäjätunnus",
  "shared.messenger.private":
    "Käytämme vain yhteydenottoon — ei näy koskaan sivustolla.",
  "shared.submit.validation.messageMin":
    "Viestissä on oltava vähintään 10 merkkiä",
  "shared.submit.subject": "Profiilin lisäys: @{handle}",
  "shared.submit.bodyHandle": "Mallin käyttäjänimi",
  "shared.submit.bodyCity": "Kaupunki",
  "shared.submit.error": "Lähetyksessä tapahtui virhe. Yritä uudelleen.",
  "shared.submit.success.title": "Kiitos profiilistasi!",
  "shared.submit.success.text":
    "Tarkistamme profiilisi ja otamme sinuun yhteyttä mahdollisimman pian.",
  "shared.submit.success.again": "Lähetä uusi profiili",
  "shared.submit.sending": "Lähetetään…",
  "shared.submit.send": "Lähetä profiili",
  "shared.submit.consent":
    "Lähettämällä lomakkeen hyväksyt, että voimme ottaa sinuun yhteyttä antamaasi sähköpostiosoitteeseen.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Vastaamme osoitteeseen {email} tai antamaasi WhatsAppiin tai Telegramiin.",
  "shared.reply.spam":
    "Tarkista myös roskapostikansio — vastauksemme päätyy sinne joskus.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Valitse…",
  "shared.multiSelect.searchPlaceholder": "Hae…",
  "shared.multiSelect.loading": "Ladataan…",
  "shared.multiSelect.noOptions": "Ei vaihtoehtoja.",
  "shared.multiSelect.noResults": "Ei tuloksia.",
  "shared.multiSelect.removeAria": "Poista {label}",
  "shared.multiSelect.emptyHint": "Ei vielä lisättyjä vaihtoehtoja.",
  "shared.multiSelect.manageList": "Hallitse listaa",

  // ----- Image upload -----
  "shared.upload.notImage": "Tiedoston on oltava kuva",
  "shared.upload.reloadFailed":
    "Kuvaa ei voitu ladata uudelleen rajausta varten (CORS).",
  "shared.upload.notSignedIn":
    "Et ole kirjautunut sisään — kirjaudu sisään ylläpitäjänä.",
  "shared.upload.noPermission":
    "Sinulla ei ole oikeutta lähettää tiedostoja. Tarkista, että tilisi on ylläpitäjä.",
  "shared.upload.genericError": "Lähetys epäonnistui",
  "shared.upload.removeImage": "Poista kuva",
  "shared.upload.dropFile": "Pudota tiedosto…",
  "shared.upload.dragOrUpload": "Vedä ja pudota tai lataa",
  "shared.upload.uploading": "Lähetetään…",
  "shared.upload.replaceImage": "Vaihda kuva",
  "shared.upload.uploadImage": "Lataa kuva",
  "shared.upload.editCrop": "Muokkaa rajausta",
  "shared.upload.hint":
    "Avaa rajauseditorin — näet tarkalleen, mitä näytetään. Tallennetaan WebP-muodossa.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Profiilikuva (4:5)",
  "shared.cropper.presetCover": "Kansikuva (8:3)",
  "shared.cropper.loadError": "Kuvaa ei voitu ladata (CORS?)",
  "shared.cropper.canvasError": "Canvas ei ole käytettävissä",
  "shared.cropper.encodeError": "WebP-koodaus epäonnistui",
  "shared.cropper.title": "Rajaa kuva",
  "shared.cropper.subtitle": "{preset} — tuloste {w}×{h} WebP",
  "shared.cropper.close": "Sulje",
  "shared.dialog.close": "Sulje",
  "shared.skipToContent": "Siirry sisältöön",
  "shared.cropper.zoom": "Lähennys",
  "shared.cropper.reset": "Nollaa",
  "shared.cropper.dragHint":
    "Siirrä kuvaa vetämällä; zoomaa hiiren rullalla tai liukusäätimellä.",
  "shared.cropper.preview": "Esikatselu",
  "shared.cropper.previewCard": "Kortti listassa",
  "shared.cropper.previewAvatar": "Avatar profiilissa",
  "shared.cropper.previewMobileHero": "Mobiilibanneri",
  "shared.cropper.previewDesktopHero": "Työpöytäbanneri",
  "shared.cropper.cancel": "Peruuta",
  "shared.cropper.saving": "Tallennetaan…",
  "shared.cropper.save": "Tallenna rajaus",
  "shared.cropper.error": "Virhe",

  // ----- Root 404 -----
  "shared.notFound.title": "Sivua ei löytynyt",
  "shared.notFound.text":
    "Etsimääsi sivua ei ole olemassa tai se on siirretty. Hae hakemistosta tai jatka tutustumista alta.",
  "shared.notFound.searchPlaceholder": "Hae malleja…",
  "shared.notFound.searchAria": "Hae malleja",
  "shared.notFound.search": "Hae",
  "shared.notFound.allCreators": "Kaikki mallit",

  // ----- Root error screen -----
  "shared.error.title": "Sivun lataaminen epäonnistui",
  "shared.error.text":
    "Jotain meni pieleen. Yritä uudelleen tai palaa etusivulle.",
  "shared.error.retry": "Yritä uudelleen",
  "shared.error.backHome": "Takaisin etusivulle",
} as const;
