import type { enMarketing } from "./en.marketing";

// Norwegian Bokmål catalog — MARKETING area. Identical keys to en.marketing
// (enforced by the Record type below). Country-neutral: country/city flavor
// lives in the tenant content pack, not here.
//
// Machine-drafted, natural-tone Bokmål; MUST be reviewed by a native speaker
// before launch (launch gate).
//
// {demonym} is the -e (definite/plural) adjective form ("norske"), so it may
// occupy only slots that require that form: any plural ("{demonym} modeller")
// or a singular after a definite determiner ("den {demonym} modellen"). It must
// NEVER stand in an INDEFINITE singular slot — "en {demonym} modell" would need
// the uninflected "norsk", which this single shared token cannot supply.
export const nbMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — profiler, priser og kategorier | {site}",
  "home.meta.description":
    "OnlyFans {country} — Se tilgjengelige beskrivelser, priser og lenker. Søk etter profiler etter navn, kategori eller by.",
  "home.meta.collectionName": "OnlyFans {country} — Profilkatalog",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Katalog",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Søk etter profiler etter navn, kategori eller by. Se tilgjengelige beskrivelser, priser og lenker.",
  "home.hero.searchPlaceholder": "Navn, brukernavn eller kategori…",
  "home.hero.searchLabel": "Søk",
  "home.hero.searchSubmit": "Søk",
  "home.hero.quickPick": "Forslag:",
  "home.hero.allCities": "alle byer →",
  "home.stats.creators": "Modeller",
  "home.stats.cities": "Byer",
  "home.stats.verified": "Verifiserte",
  "home.stats.trending": "Populære",

  // ----- Homepage: sections -----
  "home.viewAll": "Se alle",
  "home.trending.eyebrow": "Anbefalte",
  "home.trending.title": "Anbefalte",
  "home.trending.subtitle":
    "Anbefalte profiler, inkludert promoterte plasseringer.",
  "home.featured.eyebrow": "Katalog",
  "home.featured.title": "Skaperprofiler",
  "home.featured.subtitle":
    "Anbefalte profiler, inkludert promoterte plasseringer.",
  "home.featured.empty": "Ingen profiler er publisert ennå.",
  "home.featured.openDirectory": "Åpne hele katalogen",
  "home.cities.eyebrow": "Byer",
  "home.cities.title": "Etter by",
  "home.cities.subtitle": "Søk etter profiler etter navn, kategori eller by.",
  "home.cities.allCities": "Alle byer",
  "home.cities.cityLabel": "By",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Hvorfor {site}",
  "home.why.title": "Profilkatalog",
  "home.why.subtitle": "Søk etter profiler etter navn, kategori eller by.",
  "home.why.card1.title": "{count}+ profiler",
  "home.why.card1.text": "Se tilgjengelige beskrivelser, priser og lenker.",
  "home.why.card1.titleEmpty": "Skaperprofiler",
  "home.why.card2.title": "Profilopplysninger",
  "home.why.card2.text":
    "Kontroller aktuelle opplysninger på skaperens offisielle side.",
  "home.why.card3.title": "Legg til profilen din",
  "home.why.card3.text": "Foreslå en profil eller rettelse.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Legg til profilen din",
  "home.cta.text": "Foreslå en profil eller rettelse.",
  "home.cta.submit": "Send inn profil",
  "home.cta.readFaq": "Les FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Om katalogen",
  "home.intro.title": "OnlyFans {country} — Profilkatalog",
  "home.intro.citiesTitle": "Bla gjennom etter by",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Ofte stilte spørsmål (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — svar på de vanligste spørsmålene om {demonym} OnlyFans-modeller, betaling og {site}-katalogen.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Ofte stilte spørsmål",
  "faq.lead": "Alt om miljøet og {site}-katalogen.",
  "faq.more.question": "Har du et annet spørsmål?",
  "faq.more.contact": "Kontakt oss",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Send oss en melding. Samarbeid, innsending av profil eller spørsmål — {site}-teamet svarer så raskt som mulig.",
  "contact.title": "Kontakt oss",
  "contact.lead":
    "Har du et spørsmål, et samarbeid eller vil du sende inn en profil? Skriv til oss, så svarer vi så raskt som mulig.",
  "contact.success.title": "Takk for meldingen!",
  "contact.success.text":
    "Vi har mottatt meldingen din og svarer så raskt som mulig.",
  "contact.success.again": "Send en ny melding",
  "contact.form.name": "Fullt navn",
  "contact.form.namePlaceholder": "Navnet ditt",
  "contact.form.email": "E-post",
  "contact.form.emailPlaceholder": "deg@epost.no",
  "contact.form.messenger": "WhatsApp eller Telegram",
  "contact.form.messengerPlaceholder": "@brukernavn eller telefonnummer",
  "contact.form.subject": "Emne (valgfritt)",
  "contact.form.subjectPlaceholder": "Samarbeid, innsending, spørsmål…",
  "contact.form.message": "Melding",
  "contact.form.messagePlaceholder": "Meldingen din…",
  "contact.form.sending": "Sender...",
  "contact.form.send": "Send meldingen",
  "contact.form.consent":
    "Ved å sende en melding godtar du at vi kan kontakte deg på den oppgitte e-postadressen.",
  "contact.validation.nameMin": "Navnet må inneholde minst 2 tegn",
  "contact.validation.email": "Ugyldig e-postadresse",
  "contact.validation.messenger":
    "Oppgi et WhatsApp-nummer eller et Telegram-brukernavn",
  "contact.validation.messageMin": "Meldingen må inneholde minst 10 tegn",
  "contact.error.send": "Noe gikk galt under sendingen. Prøv igjen.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Legg til profilen din | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Foreslå en profil eller rettelse. {site}.",
  "addProfile.title": "Legg til profilen din",
  "addProfile.lead": "Foreslå en profil eller rettelse.",
  "addProfile.breadcrumb": "Legg til profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Brukervilkår — {site}",
  "terms.meta.description":
    "Brukervilkår for {site}-katalogen. Kun for voksne (18+).",
  "terms.title": "Brukervilkår",
  "terms.breadcrumb": "Vilkår",
  "terms.lastUpdated": "Sist oppdatert: {year}.",
  "privacy.meta.title": "Personvernerklæring — {site}",
  "privacy.meta.description":
    "Personvernerklæring for {site}-katalogen — hvilke data vi samler inn og hvordan vi bruker dem (GDPR).",
  "privacy.title": "Personvernerklæring",
  "privacy.breadcrumb": "Personvern",
  "privacy.lead": "I tråd med GDPR og gjeldende personvernlovgivning.",
  "dmca.meta.title": "DMCA og rapportering — {site}",
  "dmca.meta.description":
    "Slik melder du fra om et opphavsrettsbrudd (DMCA) eller en feilaktig profil i {site}-katalogen.",
  "dmca.title": "DMCA og rapportering",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: nettstedsammendraget som KI-assistenter leser -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} er en uavhengig katalog over OnlyFans-profiler. Gratis å bla i, bare for voksne over 18 år, uten tilknytning til OnlyFans.",
  "llms.pricingNote":
    "Abonnementsprisene vises i amerikanske dollar fordi OnlyFans fakturerer i USD over hele verden; banken din veksler ved betaling.",
  "llms.sectionMain": "Hovedsider",
  "llms.sectionCities": "Modeller etter by",
  "llms.sectionLegal": "Juridisk",
  "llms.sectionMachine": "Maskinlesbart",
  "llms.linkCreators": "Skaperprofiler",
  "llms.linkCities": "bla gjennom modeller etter by",
  "llms.linkBest": "Anbefalte profiler, inkludert promoterte plasseringer.",
  "llms.linkFree": "modeller med gratis prøveperiode eller gratis abonnement",
  "llms.linkNew": "de nyeste profilene i katalogen",
  "llms.linkAddProfile": "slik kommer en modell med i katalogen",
  "llms.linkFaq": "slik fungerer katalogen, priser og regelverk",
  "llms.linkContact": "kontakt teamet",
  "llms.linkSitemap": "alle indekserbare sider med dato for siste endring",
  "llms.profileCount": "{count} profiler i {cities} byer",
  "llms.updated": "Sist oppdatert: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Lagret i denne fanen i opptil 24 timer. Unngå delte enheter.",
  "advertise.newOrder": "Ny bestilling",
  "advertise.meta.title": "Promoter profilen din | {site}",
  "advertise.meta.description":
    "Få OnlyFans-profilen din fremhevet i nettverket vårt av landkataloger.",
  "advertise.stepper.aria": "Bestillingsforløp",
  "advertise.stepper.s1": "Velg type",
  "advertise.stepper.s2": "Velg pakke",
  "advertise.stepper.s3": "Dine opplysninger",
  "advertise.stepper.s4": "Ferdig",
  "advertise.s1.title": "Promoter profilen din",
  "advertise.s1.intro":
    "Bli fremhevet i nettverket vårt med {count} landkataloger. Fortell oss hvem du er, så viser vi de riktige pakkene.",
  "advertise.s1.soloTitle": "Solomodell",
  "advertise.s1.soloText":
    "Jeg vil få min egen profil og abonnentbase til å vokse.",
  "advertise.s1.soloCta": "Jeg er modell",
  "advertise.s1.agencyTitle": "Byrå",
  "advertise.s1.agencyText":
    "Jeg håndterer flere modeller og vil ha plassering for teamet mitt. Fra {price}.",
  "advertise.s1.agencyCta": "Jeg er et byrå",
  "advertise.s1.freeLead":
    "Vil du bare ha en gratis oppføring uten promotering?",
  "advertise.s1.freeLink": "Send inn profilen din",
  "advertise.s2.title": "Velg pakken din",
  "advertise.s2.intro":
    "Hver pakke er plassering vi styrer selv: fremhevede oppføringer, live-varselkortet, prioritet i rangeringen og ekte trafikkrapporter. Engangsbetaling, 30 dagers varighet — forny hvis det funker for deg.",
  "advertise.s2.popular": "Mest populær",
  "advertise.s2.choose": "Velg {name}",
  "advertise.s2.honesty":
    "Vi selger plassering i vårt eget nettverk — vi lover verken Google-plasseringer eller abonnenttall, for det kan ingen. I stedet får du de ekte tallene kampanjen din skapte.",
  "advertise.pkg.starter.tagline": "1 landside · 30 dager",
  "advertise.pkg.starter.i1":
    "Fremhevet oppføring på 1 landside du velger selv",
  "advertise.pkg.starter.i2": "Promotering i sidens live-varselkort",
  "advertise.pkg.starter.i3": "Prioritert plassering i rangeringen av de beste",
  "advertise.pkg.starter.i4":
    "Trafikkrapport: ekte profilvisninger og OnlyFans-klikk",
  "advertise.pkg.professional.tagline": "Opptil 5 landsider · 30 dager",
  "advertise.pkg.professional.i1": "Alt fra Starter, på opptil 5 sider",
  "advertise.pkg.professional.i2":
    "Profiltekst skrevet per land, på det lokale språket",
  "advertise.pkg.professional.i3": "Live-varselpromotering på alle 5 sidene",
  "advertise.pkg.professional.i4": "Øverst i forslagene til lignende modeller",
  "advertise.pkg.professional.i5": "Trafikkrapport per side",
  "advertise.pkg.elite.tagline": "Hele nettverket · 30 dager",
  "advertise.pkg.elite.i1": "Fremhevet på alle aktive landsider i nettverket",
  "advertise.pkg.elite.i2": "Full behandling: trending, forslag, varsler",
  "advertise.pkg.elite.i3": "Profiltekst for hvert land på landets språk",
  "advertise.pkg.elite.i4": "Ukentlige trafikkrapporter",
  "advertise.pkg.elite.i5": "Direkte linje til operatøren",
  "advertise.s3.title": "Dine opplysninger",
  "advertise.s3.introSolo":
    "Fortell oss hvordan vi når deg, og hvilken profil vi skal promotere.",
  "advertise.s3.introAgency":
    "Fortell oss om teamet ditt, så setter vi sammen en pakke som passer.",
  "advertise.form.name": "Navn",
  "advertise.form.email": "E-post",
  "advertise.form.messenger": "WhatsApp eller Telegram",
  "advertise.form.messengerPlaceholder": "@brukernavn eller telefonnummer",
  "advertise.form.handleSolo": "OnlyFans-handle eller profil-URL",
  "advertise.form.handleAgency": "OnlyFans-profiler som skal promoteres",
  "advertise.form.handlePlaceholder": "@dinhandle",
  "advertise.form.notes": "Noe vi bør vite? (valgfritt)",
  "advertise.form.notesPhSolo": "Ønskede landsider, startdato…",
  "advertise.form.notesPhAgency": "Hvor mange modeller, hvilke land…",
  "advertise.form.errName": "Skriv inn navnet ditt",
  "advertise.form.errEmail": "Skriv inn en gyldig e-postadresse",
  "advertise.form.errMessenger":
    "Oppgi et WhatsApp-nummer eller et Telegram-brukernavn",
  "advertise.form.errHandle": "Skriv inn OnlyFans-handle eller profil-URL",
  "advertise.form.submit": "Send bestilling",
  "advertise.form.invoiceNote":
    "Ingen betaling nå. Betalingsinformasjon sendes på e-post innen 24 timer. De 30 dagene starter etter bekreftet betaling og publisering.",
  "advertise.form.errRate":
    "For mange innsendinger akkurat nå — prøv igjen om noen minutter.",
  "advertise.form.errGeneric":
    "Noe gikk galt. Prøv igjen, eller bruk kontaktskjemaet.",
  "advertise.sum.title": "Bestillingsoversikt",
  "advertise.sum.type": "Type",
  "advertise.sum.package": "Pakke",
  "advertise.sum.payment": "Betaling",
  "advertise.sum.paymentValue": "Engangsbeløp · på faktura",
  "advertise.sum.total": "Totalt",
  "advertise.sum.from": "fra {price}",
  "advertise.sum.change": "Bytt pakke",
  "advertise.s4.title": "Bestilling mottatt",
  "advertise.s4.text1":
    "Takk, {name}! Vi sender betalingsinstruksjoner innen 24 timer til ",
  "advertise.s4.text2":
    " innen 24 timer. De 30 dagene starter etter bekreftet betaling og publisering.",
  "advertise.stepper.profile": "Profilen din",
  "advertise.s3.continue": "Fortsett",
  "advertise.p.title": "Profilen din",
  "advertise.p.intro":
    "Dette går på lufta den dagen betalingen er registrert — ingen e-poster fram og tilbake, ingen venting. Det du lar stå tomt, henter vi selv fra OnlyFans-siden din.",
  "advertise.p.optional": "Valgfritt",
  "advertise.p.photos": "Bilder",
  "advertise.p.photosHelp":
    "Last opp hvilket som helst bilde — du beskjærer det her, så ordner vi format og størrelse.",
  "advertise.p.photo": "Profilbilde",
  "advertise.p.cover": "Forsidebilde",
  "advertise.p.basics": "Om deg",
  "advertise.p.displayName": "Profilnavn",
  "advertise.p.displayNamePh": "Navnet som står på profilen din",
  "advertise.p.age": "Alder",
  "advertise.p.city": "By",
  "advertise.p.cityPh": "Hvor du bor",
  "advertise.p.bio": "Kort beskrivelse",
  "advertise.p.bioPh":
    "Et par setninger med dine egne ord: hva du poster, stilen din, hva en abonnent får.",
  "advertise.p.languages": "Språk du snakker",
  "advertise.p.categories": "Kategorier",
  "advertise.p.socials": "De andre profilene dine",
  "advertise.p.socialsHelp":
    "De lenkes fra profilen din, så trafikken vi sender fortsetter å jobbe for deg.",
  "advertise.p.stats": "OnlyFans-siden din",
  "advertise.p.statsHelp":
    "Rett fra profilen din. Hopp over det du ikke gidder å slå opp — vi fyller inn resten.",
  "advertise.p.price": "Abonnementspris (USD / måned)",
  "advertise.p.joined": "På OnlyFans siden",
  "advertise.p.subscribers": "Abonnenter",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Innlegg",
  "advertise.p.media": "Bilder og videoer",
  "advertise.p.freeTrial": "Jeg tilbyr en gratis prøveperiode",
  "advertise.p.errPhoto": "Legg til et profilbilde",
  "advertise.p.errCover": "Legg til et forsidebilde",
  "advertise.p.errName": "Skriv navnet på profilen din",
  "advertise.p.errAge": "Du må være 18 år eller eldre",
  "advertise.p.errCity": "Skriv byen din",
  "advertise.p.errBio": "Skriv et par setninger om deg selv",
  "advertise.p.back": "Tilbake",
  "advertise.p.consent":
    "Når du sender bestillingen, bekrefter du at du er 18 år eller eldre, at bildene er dine, og at vi kan publisere dem på sidene våre.",
} as const;
