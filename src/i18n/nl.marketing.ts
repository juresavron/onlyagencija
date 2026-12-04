import type { enMarketing } from "./en.marketing";

// Dutch catalog — MARKETING area. Identical keys to en.marketing (enforced by
// the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// {demonym} is the INFLECTED adjective form ("Nederlandse"), so it may occupy
// only slots that require the -e ending: any plural ("{demonym} modellen") or a
// singular introduced by a definite article ("de {demonym} directory"). It must
// NEVER stand before a bare/indefinite singular het-word — "een {demonym}
// model" would need the uninflected "Nederlands", which this single shared
// token cannot supply.
export const nlMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — directory van {demonym} modellen | {site}",
  "home.meta.description":
    "OnlyFans {country} — Bekijk beschikbare beschrijvingen, prijzen en links. Zoek profielen op naam, categorie of stad.",
  "home.meta.collectionName": "OnlyFans {country} — Profielengids",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Directory",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Zoek profielen op naam, categorie of stad. Bekijk beschikbare beschrijvingen, prijzen en links.",
  "home.hero.searchPlaceholder": "Naam, handle of categorie…",
  "home.hero.searchLabel": "Zoeken",
  "home.hero.searchSubmit": "Zoeken",
  "home.hero.quickPick": "Snelle keuzes:",
  "home.hero.allCities": "alle steden →",
  "home.stats.creators": "Modellen",
  "home.stats.cities": "Steden",
  "home.stats.verified": "Geverifieerd",
  "home.stats.trending": "Trending",

  // ----- Homepage: sections -----
  "home.viewAll": "Bekijk alle",
  "home.trending.eyebrow": "Aanbevolen",
  "home.trending.title": "Aanbevolen",
  "home.trending.subtitle":
    "Aanbevolen profielen, inclusief gepromote plaatsingen.",
  "home.featured.eyebrow": "Directory",
  "home.featured.title": "Creatorprofielen",
  "home.featured.subtitle":
    "Aanbevolen profielen, inclusief gepromote plaatsingen.",
  "home.featured.empty": "Er zijn nog geen profielen gepubliceerd.",
  "home.featured.openDirectory": "Open de volledige directory",
  "home.cities.eyebrow": "Steden",
  "home.cities.title": "Per stad",
  "home.cities.subtitle": "Zoek profielen op naam, categorie of stad.",
  "home.cities.allCities": "Alle steden",
  "home.cities.cityLabel": "Stad",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Waarom {site}",
  "home.why.title": "Profielengids",
  "home.why.subtitle": "Zoek profielen op naam, categorie of stad.",
  "home.why.card1.title": "{count}+ profielen",
  "home.why.card1.text": "Bekijk beschikbare beschrijvingen, prijzen en links.",
  "home.why.card1.titleEmpty": "Creatorprofielen",
  "home.why.card2.title": "Profielgegevens",
  "home.why.card2.text":
    "Controleer actuele gegevens op de officiële pagina van de creator.",
  "home.why.card3.title": "Voeg je profiel toe",
  "home.why.card3.text": "Stel een profiel of correctie voor.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Voeg je profiel toe",
  "home.cta.text": "Stel een profiel of correctie voor.",
  "home.cta.submit": "Profiel indienen",
  "home.cta.readFaq": "Lees de FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Over de directory",
  "home.intro.title": "OnlyFans {country} — Profielengids",
  "home.intro.citiesTitle": "Blader per stad",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Veelgestelde vragen (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — antwoorden op de meestgestelde vragen over {demonym} OnlyFans-modellen, betalingen en de directory van {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Veelgestelde vragen",
  "faq.lead": "Alles over de scene en de directory van {site}.",
  "faq.more.question": "Nog een vraag?",
  "faq.more.contact": "Neem contact op",

  // ----- Contact page -----
  "contact.meta.title": "Contact — {site}",
  "contact.meta.description":
    "Stuur ons een bericht. Samenwerking, profielaanmeldingen of vragen — het team van {site} reageert zo snel mogelijk.",
  "contact.title": "Neem contact op",
  "contact.lead":
    "Vragen, samenwerking of een profielaanmelding? Stuur een bericht en we nemen zo snel mogelijk contact met je op.",
  "contact.success.title": "Bedankt voor je bericht!",
  "contact.success.text":
    "We hebben je bericht ontvangen en reageren zo snel mogelijk.",
  "contact.success.again": "Nog een bericht sturen",
  "contact.form.name": "Volledige naam",
  "contact.form.namePlaceholder": "Je naam",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "jij@email.com",
  "contact.form.messenger": "WhatsApp of Telegram",
  "contact.form.messengerPlaceholder": "@gebruikersnaam of telefoonnummer",
  "contact.form.subject": "Onderwerp (optioneel)",
  "contact.form.subjectPlaceholder": "Samenwerking, aanmelding, vraag…",
  "contact.form.message": "Bericht",
  "contact.form.messagePlaceholder": "Je bericht…",
  "contact.form.sending": "Verzenden...",
  "contact.form.send": "Bericht verzenden",
  "contact.form.consent":
    "Door een bericht te verzenden ga je ermee akkoord dat we contact met je mogen opnemen via het opgegeven e-mailadres.",
  "contact.validation.nameMin": "De naam moet minstens 2 tekens lang zijn",
  "contact.validation.email": "Ongeldig e-mailadres",
  "contact.validation.messenger":
    "Vul een WhatsApp-nummer of een Telegram-gebruikersnaam in",
  "contact.validation.messageMin":
    "Het bericht moet minstens 10 tekens lang zijn",
  "contact.error.send":
    "Er is iets misgegaan bij het verzenden. Probeer het opnieuw.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Voeg je profiel toe | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Stel een profiel of correctie voor. {site}.",
  "addProfile.title": "Voeg je profiel toe",
  "addProfile.lead": "Stel een profiel of correctie voor.",
  "addProfile.breadcrumb": "Profiel toevoegen",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Gebruiksvoorwaarden — {site}",
  "terms.meta.description":
    "Gebruiksvoorwaarden van de directory van {site}. Alleen voor volwassenen (18+).",
  "terms.title": "Gebruiksvoorwaarden",
  "terms.breadcrumb": "Voorwaarden",
  "terms.lastUpdated": "Laatst bijgewerkt: {year}.",
  "privacy.meta.title": "Privacybeleid — {site}",
  "privacy.meta.description":
    "Privacybeleid van de directory van {site} — welke gegevens we verzamelen en hoe we ze gebruiken (AVG).",
  "privacy.title": "Privacybeleid",
  "privacy.breadcrumb": "Privacy",
  "privacy.lead":
    "In overeenstemming met de AVG en de geldende privacywetgeving.",
  "dmca.meta.title": "DMCA en contentmeldingen — {site}",
  "dmca.meta.description":
    "Hoe je een auteursrechtschending (DMCA) of een onjuist profiel in de directory van {site} meldt.",
  "dmca.title": "DMCA en meldingen",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: de samenvatting die AI-assistenten lezen -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} is een onafhankelijke gids voor OnlyFans-profielen. Gratis te bekijken, alleen voor volwassenen van 18 jaar en ouder, niet verbonden met OnlyFans.",
  "llms.pricingNote":
    "Abonnementsprijzen worden in Amerikaanse dollars getoond omdat OnlyFans wereldwijd in USD factureert; je bank rekent om bij het afrekenen.",
  "llms.sectionMain": "Hoofdpagina's",
  "llms.sectionCities": "Modellen per stad",
  "llms.sectionLegal": "Juridisch",
  "llms.sectionMachine": "Machineleesbaar",
  "llms.linkCreators": "Creatorprofielen",
  "llms.linkCities": "blader door modellen per stad",
  "llms.linkBest": "Aanbevolen profielen, inclusief gepromote plaatsingen.",
  "llms.linkFree": "modellen met een gratis proefperiode of gratis abonnement",
  "llms.linkNew": "de nieuwste profielen in de directory",
  "llms.linkAddProfile": "hoe een model in de directory komt",
  "llms.linkFaq": "hoe de directory werkt, prijzen en legaliteit",
  "llms.linkContact": "neem contact op met het team",
  "llms.linkSitemap":
    "elke indexeerbare pagina met de datum van de laatste wijziging",
  "llms.profileCount": "{count} profielen in {cities} steden",
  "llms.updated": "Laatst bijgewerkt: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Maximaal 24 uur opgeslagen in dit tabblad. Vermijd gedeelde apparaten.",
  "advertise.newOrder": "Nieuwe bestelling",
  "advertise.meta.title": "Promoot je profiel | {site}",
  "advertise.meta.description":
    "Laat je OnlyFans-profiel uitlichten in ons netwerk van landendirectory's.",
  "advertise.stepper.aria": "Voortgang bestelling",
  "advertise.stepper.s1": "Kies type",
  "advertise.stepper.s2": "Kies pakket",
  "advertise.stepper.s3": "Je gegevens",
  "advertise.stepper.s4": "Klaar",
  "advertise.s1.title": "Promoot je profiel",
  "advertise.s1.intro":
    "Word uitgelicht in ons netwerk van {count} landendirectory's. Vertel ons wie je bent, dan tonen we de juiste pakketten.",
  "advertise.s1.soloTitle": "Zelfstandig model",
  "advertise.s1.soloText":
    "Ik wil mijn eigen profiel en abonneebestand laten groeien.",
  "advertise.s1.soloCta": "Ik ben model",
  "advertise.s1.agencyTitle": "Agency",
  "advertise.s1.agencyText":
    "Ik manage meerdere modellen en wil plaatsing voor mijn roster. Vanaf {price}.",
  "advertise.s1.agencyCta": "Ik ben een agency",
  "advertise.s1.freeLead":
    "Wil je alleen een gratis vermelding zonder promotie?",
  "advertise.s1.freeLink": "Dien je profiel in",
  "advertise.s2.title": "Kies je pakket",
  "advertise.s2.intro":
    "Elk pakket is plaatsing die we zelf beheren: uitgelichte vermeldingen, de live meldingskaart, voorrang in de ranking en echte traffic-rapporten. Eenmalige betaling, 30 dagen looptijd — verleng als het voor je werkt.",
  "advertise.s2.popular": "Populairste keuze",
  "advertise.s2.choose": "Kies {name}",
  "advertise.s2.honesty":
    "We verkopen plaatsing op ons eigen netwerk — we beloven geen Google-posities of abonneeaantallen, want dat kan niemand. Je krijgt wél de echte cijfers die je campagne opleverde.",
  "advertise.pkg.starter.tagline": "1 landensite · 30 dagen",
  "advertise.pkg.starter.i1":
    "Uitgelichte vermelding op 1 landensite naar keuze",
  "advertise.pkg.starter.i2": "Promotie in de live meldingskaart van de site",
  "advertise.pkg.starter.i3": "Voorrangsplek in de ranking van de besten",
  "advertise.pkg.starter.i4":
    "Traffic-rapport: echte profielweergaven & OnlyFans-kliks",
  "advertise.pkg.professional.tagline": "Tot 5 landensites · 30 dagen",
  "advertise.pkg.professional.i1": "Alles van Starter, op maximaal 5 sites",
  "advertise.pkg.professional.i2":
    "Profieltekst per land geschreven, in de lokale taal",
  "advertise.pkg.professional.i3": "Live meldingspromotie op alle 5 de sites",
  "advertise.pkg.professional.i4":
    "Bovenaan bij de suggesties voor vergelijkbare modellen",
  "advertise.pkg.professional.i5": "Traffic-rapport per site",
  "advertise.pkg.elite.tagline": "Het hele netwerk · 30 dagen",
  "advertise.pkg.elite.i1":
    "Uitgelicht op elke actieve landensite in het netwerk",
  "advertise.pkg.elite.i2":
    "Volledige behandeling: trending, suggesties, meldingen",
  "advertise.pkg.elite.i3": "Profieltekst voor elk land in de eigen taal",
  "advertise.pkg.elite.i4": "Wekelijkse traffic-rapporten",
  "advertise.pkg.elite.i5": "Directe lijn met de beheerder",
  "advertise.s3.title": "Je gegevens",
  "advertise.s3.introSolo":
    "Vertel ons hoe we je bereiken en welk profiel we promoten.",
  "advertise.s3.introAgency":
    "Vertel ons over je roster, dan stellen we een pakket op maat samen.",
  "advertise.form.name": "Naam",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp of Telegram",
  "advertise.form.messengerPlaceholder": "@gebruikersnaam of telefoonnummer",
  "advertise.form.handleSolo": "OnlyFans-handle of profiel-URL",
  "advertise.form.handleAgency": "Te promoten OnlyFans-profielen",
  "advertise.form.handlePlaceholder": "@jouwhandle",
  "advertise.form.notes": "Iets wat we moeten weten? (optioneel)",
  "advertise.form.notesPhSolo": "Voorkeurslandensites, startdatum…",
  "advertise.form.notesPhAgency": "Hoeveel modellen, welke landen…",
  "advertise.form.errName": "Vul je naam in",
  "advertise.form.errEmail": "Vul een geldig e-mailadres in",
  "advertise.form.errMessenger":
    "Vul een WhatsApp-nummer of een Telegram-gebruikersnaam in",
  "advertise.form.errHandle": "Vul de OnlyFans-handle of profiel-URL in",
  "advertise.form.submit": "Bestelling plaatsen",
  "advertise.form.invoiceNote":
    "Nu geen betaling. Betaalinstructies volgen binnen 24 uur per e-mail. De 30 dagen starten na bevestiging van betaling en publicatie.",
  "advertise.form.errRate":
    "Te veel aanmeldingen op dit moment — probeer het over een paar minuten opnieuw.",
  "advertise.form.errGeneric":
    "Er ging iets mis. Probeer het opnieuw of gebruik het contactformulier.",
  "advertise.sum.title": "Besteloverzicht",
  "advertise.sum.type": "Type",
  "advertise.sum.package": "Pakket",
  "advertise.sum.payment": "Betaling",
  "advertise.sum.paymentValue": "Eenmalig · op factuur",
  "advertise.sum.total": "Totaal",
  "advertise.sum.from": "vanaf {price}",
  "advertise.sum.change": "Ander pakket",
  "advertise.s4.title": "Bestelling ontvangen",
  "advertise.s4.text1":
    "Bedankt, {name}! We mailen binnen 24 uur betaalinstructies naar ",
  "advertise.s4.text2":
    " binnen 24 uur. De 30 dagen starten na bevestiging van betaling en publicatie.",
  "advertise.stepper.profile": "Je profiel",
  "advertise.s3.continue": "Doorgaan",
  "advertise.p.title": "Je profiel",
  "advertise.p.intro":
    "Dit is wat online gaat op de dag dat je betaling binnen is — geen e-mails heen en weer, geen wachten. Wat je leeg laat, halen wij zelf van je OnlyFans-pagina.",
  "advertise.p.optional": "Optioneel",
  "advertise.p.photos": "Foto's",
  "advertise.p.photosHelp":
    "Upload elke foto — jij snijdt hem hier bij, wij zorgen voor formaat en afmetingen.",
  "advertise.p.photo": "Profielfoto",
  "advertise.p.cover": "Omslagfoto",
  "advertise.p.basics": "Over jou",
  "advertise.p.displayName": "Profielnaam",
  "advertise.p.displayNamePh": "De naam die op je profiel staat",
  "advertise.p.age": "Leeftijd",
  "advertise.p.city": "Stad",
  "advertise.p.cityPh": "Waar je woont",
  "advertise.p.bio": "Korte omschrijving",
  "advertise.p.bioPh":
    "Een paar zinnen in je eigen woorden: wat je post, je stijl, wat een abonnee krijgt.",
  "advertise.p.languages": "Talen die je spreekt",
  "advertise.p.categories": "Categorieën",
  "advertise.p.socials": "Je andere profielen",
  "advertise.p.socialsHelp":
    "Worden vanaf je profiel gelinkt, zodat het verkeer dat wij sturen voor je blijft werken.",
  "advertise.p.stats": "Je OnlyFans-pagina",
  "advertise.p.statsHelp":
    "Rechtstreeks van je profiel. Sla over wat je niet wilt opzoeken — dat vullen wij aan.",
  "advertise.p.price": "Abonnementsprijs (USD / maand)",
  "advertise.p.joined": "Op OnlyFans sinds",
  "advertise.p.subscribers": "Abonnees",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Posts",
  "advertise.p.media": "Foto's en video's",
  "advertise.p.freeTrial": "Ik bied een gratis proefperiode aan",
  "advertise.p.errPhoto": "Voeg een profielfoto toe",
  "advertise.p.errCover": "Voeg een omslagfoto toe",
  "advertise.p.errName": "Vul de naam voor je profiel in",
  "advertise.p.errAge": "Je moet 18 of ouder zijn",
  "advertise.p.errCity": "Vul je stad in",
  "advertise.p.errBio": "Schrijf een paar zinnen over jezelf",
  "advertise.p.back": "Terug",
  "advertise.p.consent":
    "Met het plaatsen van de bestelling bevestig je dat je 18 of ouder bent, dat de foto's van jou zijn en dat wij ze op onze sites mogen publiceren.",
} as const;
