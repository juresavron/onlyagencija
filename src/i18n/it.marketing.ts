import type { enMarketing } from "./en.marketing";

// Italian catalog — MARKETING area. Identical keys to en.marketing (enforced
// by the Record type below). Machine-drafted; MUST be reviewed by a native
// speaker before launch (launch gate). Country-neutral: country/city flavor
// lives in the tenant content pack, not here.
export const itMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — la directory delle creatrici {demonym} | {site}",
  "home.meta.description":
    "OnlyFans {country} — Consulta descrizioni, prezzi e link disponibili. Cerca profili per nome, categoria o città.",
  "home.meta.collectionName": "OnlyFans {country} — Directory di profili",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Directory",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Cerca profili per nome, categoria o città. Consulta descrizioni, prezzi e link disponibili.",
  "home.hero.searchPlaceholder": "Nome, handle o categoria…",
  "home.hero.searchLabel": "Cerca",
  "home.hero.searchSubmit": "Cerca",
  "home.hero.quickPick": "Scelte rapide:",
  "home.hero.allCities": "tutte le città →",
  "home.stats.creators": "Creatrici",
  "home.stats.cities": "Città",
  "home.stats.verified": "Verificate",
  "home.stats.trending": "In tendenza",

  // ----- Homepage: sections -----
  "home.viewAll": "Vedi tutte",
  "home.trending.eyebrow": "Consigliati",
  "home.trending.title": "Consigliati",
  "home.trending.subtitle":
    "Profili consigliati, inclusi posizionamenti promossi.",
  "home.featured.eyebrow": "Directory",
  "home.featured.title": "Profili delle creatrici",
  "home.featured.subtitle":
    "Profili consigliati, inclusi posizionamenti promossi.",
  "home.featured.empty": "Nessun profilo ancora pubblicato.",
  "home.featured.openDirectory": "Apri la directory completa",
  "home.cities.eyebrow": "Città",
  "home.cities.title": "Per città",
  "home.cities.subtitle": "Cerca profili per nome, categoria o città.",
  "home.cities.allCities": "Tutte le città",
  "home.cities.cityLabel": "Città",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Perché {site}",
  "home.why.title": "Directory di profili",
  "home.why.subtitle": "Cerca profili per nome, categoria o città.",
  "home.why.card1.title": "{count}+ profili",
  "home.why.card1.text": "Consulta descrizioni, prezzi e link disponibili.",
  "home.why.card1.titleEmpty": "Profili delle creatrici",
  "home.why.card2.title": "Dettagli dei profili",
  "home.why.card2.text":
    "Verifica i dettagli attuali sulla pagina ufficiale della creatrice.",
  "home.why.card3.title": "Aggiungi il tuo profilo",
  "home.why.card3.text": "Suggerisci un profilo o una correzione.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Aggiungi il tuo profilo",
  "home.cta.text": "Suggerisci un profilo o una correzione.",
  "home.cta.submit": "Invia il profilo",
  "home.cta.readFaq": "Leggi le FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Sulla directory",
  "home.intro.title": "OnlyFans {country} — Directory di profili",
  "home.intro.citiesTitle": "Sfoglia per città",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Domande frequenti (FAQ) | {site}",
  "faq.meta.description":
    "FAQ OnlyFans {country} — risposte alle domande più comuni su creatrici OnlyFans {demonym}, pagamenti e directory {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Domande frequenti",
  "faq.lead":
    "Tutto quello che c'è da sapere sulla scena e sulla directory {site}.",
  "faq.more.question": "Hai un'altra domanda?",
  "faq.more.contact": "Contattaci",

  // ----- Contact page -----
  "contact.meta.title": "Contatti — {site}",
  "contact.meta.description":
    "Mandaci un messaggio. Collaborazioni, invio di profili o domande — il team di {site} risponde il prima possibile.",
  "contact.title": "Contattaci",
  "contact.lead":
    "Domande, collaborazioni o l'invio di un profilo? Scrivici e ti risponderemo il prima possibile.",
  "contact.success.title": "Grazie per il messaggio!",
  "contact.success.text":
    "Abbiamo ricevuto il tuo messaggio e ti risponderemo il prima possibile.",
  "contact.success.again": "Invia un altro messaggio",
  "contact.form.name": "Nome e cognome",
  "contact.form.namePlaceholder": "Maria Rossi",
  "contact.form.email": "Email",
  "contact.form.emailPlaceholder": "nome@email.com",
  "contact.form.messenger": "WhatsApp o Telegram",
  "contact.form.messengerPlaceholder": "@username o numero di telefono",
  "contact.form.subject": "Oggetto (facoltativo)",
  "contact.form.subjectPlaceholder": "Collaborazione, invio profilo, domanda…",
  "contact.form.message": "Messaggio",
  "contact.form.messagePlaceholder": "Il tuo messaggio…",
  "contact.form.sending": "Invio in corso...",
  "contact.form.send": "Invia messaggio",
  "contact.form.consent":
    "Inviando il messaggio accetti che possiamo contattarti all'indirizzo email indicato.",
  "contact.validation.nameMin": "Il nome deve contenere almeno 2 caratteri",
  "contact.validation.email": "Indirizzo email non valido",
  "contact.validation.messenger":
    "Inserisci un numero WhatsApp o un nome utente Telegram",
  "contact.validation.messageMin":
    "Il messaggio deve contenere almeno 10 caratteri",
  "contact.error.send": "Qualcosa è andato storto durante l'invio. Riprova.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Aggiungi il tuo profilo | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Suggerisci un profilo o una correzione. {site}.",
  "addProfile.title": "Aggiungi il tuo profilo",
  "addProfile.lead": "Suggerisci un profilo o una correzione.",
  "addProfile.breadcrumb": "Aggiungi profilo",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Termini di utilizzo — {site}",
  "terms.meta.description":
    "Termini di utilizzo della directory {site}. Solo per maggiorenni (18+).",
  "terms.title": "Termini di utilizzo",
  "terms.breadcrumb": "Termini",
  "terms.lastUpdated": "Ultimo aggiornamento: {year}.",
  "privacy.meta.title": "Informativa sulla privacy — {site}",
  "privacy.meta.description":
    "Informativa sulla privacy della directory {site} — quali dati raccogliamo e come li usiamo (GDPR).",
  "privacy.title": "Informativa sulla privacy",
  "privacy.breadcrumb": "Privacy",
  "privacy.lead": "In conformità al GDPR e alla normativa vigente.",
  "dmca.meta.title": "DMCA e segnalazioni — {site}",
  "dmca.meta.description":
    "Come segnalare una violazione del copyright (DMCA) o un profilo errato nella directory {site}.",
  "dmca.title": "DMCA e segnalazioni",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: il riepilogo del sito che leggono gli assistenti IA -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} è una directory indipendente di profili OnlyFans. Consultazione gratuita, solo per maggiorenni (18+), senza affiliazione con OnlyFans.",
  "llms.pricingNote":
    "I prezzi degli abbonamenti sono indicati in dollari statunitensi perché OnlyFans addebita in USD in tutto il mondo; la conversione la fa la tua banca al momento del pagamento.",
  "llms.sectionMain": "Pagine principali",
  "llms.sectionCities": "Creatrici per città",
  "llms.sectionLegal": "Note legali",
  "llms.sectionMachine": "Leggibile dalle macchine",
  "llms.linkCreators": "Profili delle creatrici",
  "llms.linkCities": "sfoglia le creatrici per città",
  "llms.linkBest": "Profili consigliati, inclusi posizionamenti promossi.",
  "llms.linkFree": "creatrici con prova gratuita o abbonamento gratis",
  "llms.linkNew": "i profili più recenti aggiunti alla directory",
  "llms.linkAddProfile": "come una creatrice entra nella directory",
  "llms.linkFaq": "come funziona la directory, i prezzi e gli aspetti legali",
  "llms.linkContact": "contatta il team",
  "llms.linkSitemap":
    "tutte le pagine indicizzabili con la data dell'ultima modifica",
  "llms.profileCount": "{count} profili in {cities} città",
  "llms.updated": "Ultimo aggiornamento: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Salvato in questa scheda per un massimo di 24 ore. Evita dispositivi condivisi.",
  "advertise.newOrder": "Nuovo ordine",
  "advertise.meta.title": "Promuovi il tuo profilo | {site}",
  "advertise.meta.description":
    "Metti in evidenza il tuo profilo OnlyFans nella nostra rete di directory per paese.",
  "advertise.stepper.aria": "Avanzamento ordine",
  "advertise.stepper.s1": "Scegli il tipo",
  "advertise.stepper.s2": "Scegli il pacchetto",
  "advertise.stepper.s3": "I tuoi dati",
  "advertise.stepper.s4": "Fatto",
  "advertise.s1.title": "Promuovi il tuo profilo",
  "advertise.s1.intro":
    "Fatti notare nella nostra rete di {count} directory per paese. Dicci chi sei e ti mostriamo i pacchetti giusti.",
  "advertise.s1.soloTitle": "Creatrice indipendente",
  "advertise.s1.soloText":
    "Voglio far crescere il mio profilo e i miei abbonati.",
  "advertise.s1.soloCta": "Sono una creatrice",
  "advertise.s1.agencyTitle": "Agenzia",
  "advertise.s1.agencyText":
    "Gestisco più creatrici e voglio visibilità per il mio roster. Da {price}.",
  "advertise.s1.agencyCta": "Sono un'agenzia",
  "advertise.s1.freeLead":
    "Vuoi solo un inserimento gratuito senza promozione?",
  "advertise.s1.freeLink": "Invia il tuo profilo",
  "advertise.s2.title": "Scegli il tuo pacchetto",
  "advertise.s2.intro":
    "Ogni pacchetto è visibilità che gestiamo noi stessi: inserimenti in evidenza, la card delle notifiche live, priorità in classifica e report di traffico reali. Pagamento una tantum, durata 30 giorni — rinnovi se funziona.",
  "advertise.s2.popular": "Il più scelto",
  "advertise.s2.choose": "Scegli {name}",
  "advertise.s2.honesty":
    "Vendiamo visibilità sulla nostra rete — non promettiamo posizioni su Google né numeri di abbonati, perché nessuno può. In cambio ricevi i numeri reali prodotti dalla tua campagna.",
  "advertise.pkg.starter.tagline": "1 sito paese · 30 giorni",
  "advertise.pkg.starter.i1":
    "Inserimento in evidenza su 1 sito paese a tua scelta",
  "advertise.pkg.starter.i2":
    "Promozione nella card delle notifiche live del sito",
  "advertise.pkg.starter.i3":
    "Posizione prioritaria nella classifica delle migliori",
  "advertise.pkg.starter.i4":
    "Report di traffico: visite reali al profilo e clic verso OnlyFans",
  "advertise.pkg.professional.tagline": "Fino a 5 siti paese · 30 giorni",
  "advertise.pkg.professional.i1": "Tutto di Starter, su fino a 5 siti",
  "advertise.pkg.professional.i2":
    "Testo del profilo scritto per ogni paese, nella lingua locale",
  "advertise.pkg.professional.i3":
    "Promozione nelle notifiche live su tutti e 5 i siti",
  "advertise.pkg.professional.i4":
    "In testa ai suggerimenti di creatrici simili",
  "advertise.pkg.professional.i5": "Report di traffico per sito",
  "advertise.pkg.elite.tagline": "Tutta la rete · 30 giorni",
  "advertise.pkg.elite.i1": "In evidenza su ogni sito paese attivo della rete",
  "advertise.pkg.elite.i2":
    "Trattamento completo: trending, suggerimenti, notifiche",
  "advertise.pkg.elite.i3": "Testo del profilo per ogni paese nella sua lingua",
  "advertise.pkg.elite.i4": "Report di traffico settimanali",
  "advertise.pkg.elite.i5": "Linea diretta con l'operatore",
  "advertise.s3.title": "I tuoi dati",
  "advertise.s3.introSolo":
    "Dicci come contattarti e quale profilo promuovere.",
  "advertise.s3.introAgency":
    "Raccontaci del tuo roster e prepariamo un pacchetto su misura.",
  "advertise.form.name": "Nome",
  "advertise.form.email": "Email",
  "advertise.form.messenger": "WhatsApp o Telegram",
  "advertise.form.messengerPlaceholder": "@username o numero di telefono",
  "advertise.form.handleSolo": "Handle OnlyFans o URL del profilo",
  "advertise.form.handleAgency": "Profili OnlyFans da promuovere",
  "advertise.form.handlePlaceholder": "@tuohandle",
  "advertise.form.notes": "Qualcosa che dovremmo sapere? (facoltativo)",
  "advertise.form.notesPhSolo": "Siti paese preferiti, data di inizio…",
  "advertise.form.notesPhAgency": "Quante creatrici, quali paesi…",
  "advertise.form.errName": "Inserisci il tuo nome",
  "advertise.form.errEmail": "Inserisci un'email valida",
  "advertise.form.errMessenger":
    "Inserisci un numero WhatsApp o un nome utente Telegram",
  "advertise.form.errHandle":
    "Inserisci l'handle OnlyFans o l'URL del profilo da promuovere",
  "advertise.form.submit": "Invia l'ordine",
  "advertise.form.invoiceNote":
    "Nessun pagamento ora. Inviamo le istruzioni via email entro 24 ore. I 30 giorni iniziano dopo la conferma del pagamento e della pubblicazione.",
  "advertise.form.errRate":
    "Troppi invii in questo momento — riprova tra qualche minuto.",
  "advertise.form.errGeneric":
    "Qualcosa è andato storto. Riprova o usa il modulo di contatto.",
  "advertise.sum.title": "Riepilogo ordine",
  "advertise.sum.type": "Tipo",
  "advertise.sum.package": "Pacchetto",
  "advertise.sum.payment": "Pagamento",
  "advertise.sum.paymentValue": "Una tantum · su fattura",
  "advertise.sum.total": "Totale",
  "advertise.sum.from": "da {price}",
  "advertise.sum.change": "Cambia pacchetto",
  "advertise.s4.title": "Ordine ricevuto",
  "advertise.s4.text1":
    "Grazie, {name}! Ti invieremo le istruzioni di pagamento entro 24 ore a ",
  "advertise.s4.text2":
    " entro 24 ore. I 30 giorni iniziano dopo la conferma del pagamento e della pubblicazione.",
  "advertise.stepper.profile": "Il tuo profilo",
  "advertise.s3.continue": "Continua",
  "advertise.p.title": "Il tuo profilo",
  "advertise.p.intro":
    "È quello che va online il giorno in cui il pagamento è confermato — senza email avanti e indietro, senza attese. Quello che lasci vuoto lo prendiamo noi dalla tua pagina OnlyFans.",
  "advertise.p.optional": "Facoltativo",
  "advertise.p.photos": "Foto",
  "advertise.p.photosHelp":
    "Carica qualsiasi immagine: la ritagli qui e al formato e alle dimensioni pensiamo noi.",
  "advertise.p.photo": "Foto profilo",
  "advertise.p.cover": "Foto di copertina",
  "advertise.p.basics": "Su di te",
  "advertise.p.displayName": "Nome del profilo",
  "advertise.p.displayNamePh": "Il nome che appare sul tuo profilo",
  "advertise.p.age": "Età",
  "advertise.p.city": "Città",
  "advertise.p.cityPh": "Dove vivi",
  "advertise.p.bio": "Breve descrizione",
  "advertise.p.bioPh":
    "Qualche frase con parole tue: cosa pubblichi, il tuo stile, cosa trova chi si abbona.",
  "advertise.p.languages": "Lingue che parli",
  "advertise.p.categories": "Categorie",
  "advertise.p.socials": "I tuoi altri profili",
  "advertise.p.socialsHelp":
    "Vengono collegati dal tuo profilo, così il traffico che ti mandiamo continua a lavorare per te.",
  "advertise.p.stats": "La tua pagina OnlyFans",
  "advertise.p.statsHelp":
    "Presi dal tuo profilo. Salta quello che non hai voglia di cercare: lo completiamo noi.",
  "advertise.p.price": "Prezzo dell'abbonamento (USD / mese)",
  "advertise.p.joined": "Su OnlyFans da",
  "advertise.p.subscribers": "Iscritti",
  "advertise.p.likes": "Like",
  "advertise.p.posts": "Post",
  "advertise.p.media": "Foto e video",
  "advertise.p.freeTrial": "Offro una prova gratuita",
  "advertise.p.errPhoto": "Aggiungi una foto profilo",
  "advertise.p.errCover": "Aggiungi una foto di copertina",
  "advertise.p.errName": "Inserisci il nome del tuo profilo",
  "advertise.p.errAge": "Devi avere 18 anni o più",
  "advertise.p.errCity": "Inserisci la tua città",
  "advertise.p.errBio": "Scrivi un paio di frasi su di te",
  "advertise.p.back": "Indietro",
  "advertise.p.consent":
    "Effettuando l'ordine confermi di avere 18 anni o più, che le foto sono tue e che possiamo pubblicarle sui nostri siti.",
} as const;
