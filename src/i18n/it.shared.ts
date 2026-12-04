import type { enShared } from "./en.shared";

// Italian catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Machine-drafted; MUST be reviewed by a native speaker
// before launch (launch gate). Country-neutral: country/city flavor lives in
// the tenant content pack, not here.
export const itShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — home",
  "shared.header.mainNav": "Navigazione principale",
  "shared.header.mobileNav": "Navigazione mobile",
  "shared.header.openMenu": "Apri il menu",
  "shared.header.closeMenu": "Chiudi il menu",
  "shared.addProfile": "Aggiungi profilo",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — la directory delle creatrici OnlyFans {demonym}, per città e categoria.",
  "shared.footer.colDirectory": "Directory",
  "shared.footer.linkAllCreators": "Tutte le creatrici",
  "shared.footer.linkByCity": "Creatrici per città",
  "shared.footer.linkNew": "Nuove creatrici",
  "shared.footer.linkPopular": "Creatrici popolari",
  "shared.footer.colCities": "Creatrici per città",
  "shared.footer.comingSoon": "In arrivo",
  "shared.footer.colLegal": "Note legali",
  "shared.footer.linkTerms": "Termini di utilizzo",
  "shared.footer.linkPrivacy": "Privacy",
  "shared.footer.linkDmca": "DMCA / Segnalazioni",
  "shared.footer.copyright":
    "© {year} {site} — una directory indipendente. Non siamo affiliati ufficialmente alla piattaforma.",
  "shared.footer.backToTop": "Torna su",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Verifica dell'età",
  "shared.ageGate.title": "Hai almeno 18 anni?",
  "shared.ageGate.body1":
    "I contenuti che stai per visualizzare sono riservati a un pubblico di ",
  "shared.ageGate.bodyEmphasis": "soli adulti",
  "shared.ageGate.body2": ". Proseguendo confermi di avere almeno 18 anni.",
  "shared.ageGate.confirm": "Ho più di 18 anni — continua",
  "shared.ageGate.cancel": "Annulla",
  "shared.ageGate.remember":
    "Ricorderemo la tua conferma su questo dispositivo.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "In diretta",
  "shared.activity.openedOf": "Qualcuno è entrato nell'OnlyFans di {name}",
  "shared.activity.subscribedOne": "Qualcuno si è abbonato a {name}",
  "shared.activity.subscribedMany": "{count} persone si sono abbonate a {name}",
  "shared.activity.cta": "Abbonati anche tu",
  "shared.activity.eyebrowSubs": "Nuovi abbonati",
  "shared.activity.eyebrowFeatured": "In evidenza",
  "shared.activity.featuredMsg": "Scopri {name} su OnlyFans",
  "shared.activity.ctaPrice": "Abbonati · {price}",
  "shared.activity.ctaTrial": "Prova gratuita",
  "shared.activity.ctaView": "Vedi il suo OnlyFans",
  "shared.activity.verified": "Link del profilo verificato",
  "shared.activity.pillAria": "Mostra notifica",
  "shared.activity.justNow": "Ora",
  "shared.activity.minAgo": "Nell'ultima ora",
  "shared.activity.hoursAgo": "Qualche ora fa",
  "shared.activity.dismiss": "Nascondi notifiche",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Nome / alias",
  "shared.submit.form.namePlaceholder": "Maria R.",
  "shared.submit.form.handle": "@ handle",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (facoltativo)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (facoltativo)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "Email",
  "shared.submit.form.emailPlaceholder": "nome@email.com",
  "shared.submit.form.messenger": "WhatsApp o Telegram",
  "shared.submit.form.messengerPlaceholder": "@username o numero di telefono",
  "shared.submit.form.city": "Città",
  "shared.submit.form.cityPlaceholder": "La tua città",
  "shared.submit.form.about": "Su di te / i tuoi contenuti",
  "shared.submit.form.aboutPlaceholder":
    "Una breve descrizione del tuo profilo e dei tuoi contenuti…",
  "shared.submit.validation.nameMin":
    "Il nome deve contenere almeno 2 caratteri",
  "shared.submit.validation.handle": "Inserisci il tuo handle",
  "shared.submit.validation.email": "Indirizzo email non valido",
  "shared.submit.validation.messenger":
    "Inserisci un numero WhatsApp o un nome utente Telegram",
  "shared.messenger.private":
    "Serve solo per contattarti — non viene mai mostrato sul sito.",
  "shared.submit.validation.messageMin":
    "Il messaggio deve contenere almeno 10 caratteri",
  "shared.submit.subject": "Invio profilo: @{handle}",
  "shared.submit.bodyHandle": "Handle della creatrice",
  "shared.submit.bodyCity": "Città",
  "shared.submit.error": "Qualcosa è andato storto durante l'invio. Riprova.",
  "shared.submit.success.title": "Grazie per il tuo profilo!",
  "shared.submit.success.text":
    "Esamineremo il tuo profilo e ti ricontatteremo il prima possibile.",
  "shared.submit.success.again": "Invia un altro profilo",
  "shared.submit.sending": "Invio in corso…",
  "shared.submit.send": "Invia il profilo",
  "shared.submit.consent":
    "Inviando il modulo accetti che possiamo contattarti all'indirizzo email indicato.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Ti risponderemo a {email} o sul WhatsApp o Telegram che ci hai lasciato.",
  "shared.reply.spam":
    "Controlla anche la cartella spam — a volte la nostra risposta finisce lì.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Seleziona…",
  "shared.multiSelect.searchPlaceholder": "Cerca…",
  "shared.multiSelect.loading": "Caricamento…",
  "shared.multiSelect.noOptions": "Nessuna opzione.",
  "shared.multiSelect.noResults": "Nessun risultato.",
  "shared.multiSelect.removeAria": "Rimuovi {label}",
  "shared.multiSelect.emptyHint": "Nessuna opzione inserita finora.",
  "shared.multiSelect.manageList": "Gestisci elenco",

  // ----- Image upload -----
  "shared.upload.notImage": "Il file deve essere un'immagine",
  "shared.upload.reloadFailed":
    "Impossibile ricaricare l'immagine per il ritaglio (CORS).",
  "shared.upload.notSignedIn":
    "Non hai eseguito l'accesso — accedi come admin.",
  "shared.upload.noPermission":
    "Non hai i permessi per caricare. Verifica che il tuo account sia admin.",
  "shared.upload.genericError": "Caricamento non riuscito",
  "shared.upload.removeImage": "Rimuovi immagine",
  "shared.upload.dropFile": "Rilascia il file…",
  "shared.upload.dragOrUpload": "Trascina qui o carica",
  "shared.upload.uploading": "Caricamento in corso…",
  "shared.upload.replaceImage": "Sostituisci immagine",
  "shared.upload.uploadImage": "Carica immagine",
  "shared.upload.editCrop": "Modifica ritaglio",
  "shared.upload.hint":
    "Apre l'editor di ritaglio — vedi esattamente cosa verrà mostrato. Salvata in WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Foto profilo (4:5)",
  "shared.cropper.presetCover": "Immagine di copertina (8:3)",
  "shared.cropper.loadError": "Impossibile caricare l'immagine (CORS?)",
  "shared.cropper.canvasError": "Canvas non disponibile",
  "shared.cropper.encodeError": "Codifica WebP non riuscita",
  "shared.cropper.title": "Ritaglia immagine",
  "shared.cropper.subtitle": "{preset} — output {w}×{h} WebP",
  "shared.cropper.close": "Chiudi",
  "shared.dialog.close": "Chiudi",
  "shared.skipToContent": "Vai al contenuto",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Reimposta",
  "shared.cropper.dragHint":
    "Trascina l'immagine per spostarla; usa la rotellina o lo slider per lo zoom.",
  "shared.cropper.preview": "Anteprima",
  "shared.cropper.previewCard": "Card nell'elenco",
  "shared.cropper.previewAvatar": "Avatar sul profilo",
  "shared.cropper.previewMobileHero": "Hero mobile",
  "shared.cropper.previewDesktopHero": "Hero desktop",
  "shared.cropper.cancel": "Annulla",
  "shared.cropper.saving": "Salvataggio…",
  "shared.cropper.save": "Salva ritaglio",
  "shared.cropper.error": "Errore",

  // ----- Root 404 -----
  "shared.notFound.title": "Pagina non trovata",
  "shared.notFound.text":
    "La pagina che cerchi non esiste o è stata spostata. Cerca nella directory o continua a esplorare qui sotto.",
  "shared.notFound.searchPlaceholder": "Cerca creatrici…",
  "shared.notFound.searchAria": "Cerca creatrici",
  "shared.notFound.search": "Cerca",
  "shared.notFound.allCreators": "Tutte le creatrici",

  // ----- Root error screen -----
  "shared.error.title": "Impossibile caricare la pagina",
  "shared.error.text":
    "Qualcosa è andato storto. Riprova o torna alla homepage.",
  "shared.error.retry": "Riprova",
  "shared.error.backHome": "Torna alla home",
} as const;
