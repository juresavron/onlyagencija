import type { enMarketing } from "./en.marketing";

// Swedish catalog — MARKETING area. Identical keys to en.marketing (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// Machine-drafted, natural-tone Swedish; MUST be reviewed by a native speaker
// before launch (launch gate).
//
// {demonym} is the plural/definite adjective form ("svenska"), so it may
// occupy only slots that require that form: any plural ("{demonym} modeller")
// or a singular after a definite determiner ("den {demonym} modellen"). It must
// NEVER stand in an INDEFINITE singular slot — "en {demonym} modell" would need
// the uninflected "svensk", which this single shared token cannot supply.
export const svMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — katalogen över {demonym} modeller | {site}",
  "home.meta.description":
    "OnlyFans {country} — Se tillgängliga beskrivningar, priser och länkar. Sök efter profiler efter namn, kategori eller stad.",
  "home.meta.collectionName": "OnlyFans {country} — Profilkatalog",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Katalog",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Sök efter profiler efter namn, kategori eller stad. Se tillgängliga beskrivningar, priser och länkar.",
  "home.hero.searchPlaceholder": "Namn, användarnamn eller kategori…",
  "home.hero.searchLabel": "Sök",
  "home.hero.searchSubmit": "Sök",
  "home.hero.quickPick": "Förslag:",
  "home.hero.allCities": "alla städer →",
  "home.stats.creators": "Modeller",
  "home.stats.cities": "Städer",
  "home.stats.verified": "Verifierade",
  "home.stats.trending": "Populära",

  // ----- Homepage: sections -----
  "home.viewAll": "Visa alla",
  "home.trending.eyebrow": "Rekommenderade",
  "home.trending.title": "Rekommenderade",
  "home.trending.subtitle":
    "Rekommenderade profiler, inklusive marknadsförda placeringar.",
  "home.featured.eyebrow": "Katalog",
  "home.featured.title": "Skaparprofiler",
  "home.featured.subtitle":
    "Rekommenderade profiler, inklusive marknadsförda placeringar.",
  "home.featured.empty": "Inga profiler har publicerats ännu.",
  "home.featured.openDirectory": "Öppna hela katalogen",
  "home.cities.eyebrow": "Städer",
  "home.cities.title": "Efter stad",
  "home.cities.subtitle": "Sök efter profiler efter namn, kategori eller stad.",
  "home.cities.allCities": "Alla städer",
  "home.cities.cityLabel": "Stad",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Varför {site}",
  "home.why.title": "Profilkatalog",
  "home.why.subtitle": "Sök efter profiler efter namn, kategori eller stad.",
  "home.why.card1.title": "{count}+ profiler",
  "home.why.card1.text": "Se tillgängliga beskrivningar, priser och länkar.",
  "home.why.card1.titleEmpty": "Skaparprofiler",
  "home.why.card2.title": "Profiluppgifter",
  "home.why.card2.text":
    "Kontrollera aktuella uppgifter på skaparens officiella sida.",
  "home.why.card3.title": "Lägg till din profil",
  "home.why.card3.text": "Föreslå en profil eller rättelse.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Lägg till din profil",
  "home.cta.text": "Föreslå en profil eller rättelse.",
  "home.cta.submit": "Skicka in profil",
  "home.cta.readFaq": "Läs FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Om katalogen",
  "home.intro.title": "OnlyFans {country} — Profilkatalog",
  "home.intro.citiesTitle": "Bläddra efter stad",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Vanliga frågor (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — svar på de vanligaste frågorna om {demonym} OnlyFans-modeller, betalningar och {site}-katalogen.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Vanliga frågor",
  "faq.lead": "Allt om scenen och {site}-katalogen.",
  "faq.more.question": "Har du en annan fråga?",
  "faq.more.contact": "Kontakta oss",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Skicka ett meddelande till oss. Samarbete, inskickad profil eller frågor — {site}-teamet svarar så snart som möjligt.",
  "contact.title": "Kontakta oss",
  "contact.lead":
    "Har du en fråga, ett samarbete eller vill du skicka in en profil? Skriv till oss, så återkommer vi så snart som möjligt.",
  "contact.success.title": "Tack för ditt meddelande!",
  "contact.success.text":
    "Vi har tagit emot ditt meddelande och återkommer så snart som möjligt.",
  "contact.success.again": "Skicka ett nytt meddelande",
  "contact.form.name": "Fullständigt namn",
  "contact.form.namePlaceholder": "Ditt namn",
  "contact.form.email": "E-post",
  "contact.form.emailPlaceholder": "du@epost.se",
  "contact.form.messenger": "WhatsApp eller Telegram",
  "contact.form.messengerPlaceholder": "@användarnamn eller telefonnummer",
  "contact.form.subject": "Ämne (valfritt)",
  "contact.form.subjectPlaceholder": "Samarbete, inskickad profil, fråga…",
  "contact.form.message": "Meddelande",
  "contact.form.messagePlaceholder": "Ditt meddelande…",
  "contact.form.sending": "Skickar...",
  "contact.form.send": "Skicka meddelandet",
  "contact.form.consent":
    "Genom att skicka ett meddelande godkänner du att vi får kontakta dig på den angivna e-postadressen.",
  "contact.validation.nameMin": "Namnet måste innehålla minst 2 tecken",
  "contact.validation.email": "Ogiltig e-postadress",
  "contact.validation.messenger":
    "Ange ett WhatsApp-nummer eller ett Telegram-användarnamn",
  "contact.validation.messageMin":
    "Meddelandet måste innehålla minst 10 tecken",
  "contact.error.send":
    "Något gick fel när meddelandet skulle skickas. Försök igen.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Lägg till din profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Föreslå en profil eller rättelse. {site}.",
  "addProfile.title": "Lägg till din profil",
  "addProfile.lead": "Föreslå en profil eller rättelse.",
  "addProfile.breadcrumb": "Lägg till profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Användarvillkor — {site}",
  "terms.meta.description":
    "Användarvillkor för {site}-katalogen. Endast för vuxna (18+).",
  "terms.title": "Användarvillkor",
  "terms.breadcrumb": "Villkor",
  "terms.lastUpdated": "Senast uppdaterad: {year}.",
  "privacy.meta.title": "Integritetspolicy — {site}",
  "privacy.meta.description":
    "Integritetspolicy för {site}-katalogen — vilka uppgifter vi samlar in och hur vi använder dem (GDPR).",
  "privacy.title": "Integritetspolicy",
  "privacy.breadcrumb": "Integritet",
  "privacy.lead": "I enlighet med GDPR och gällande dataskyddslagstiftning.",
  "dmca.meta.title": "DMCA och anmälningar — {site}",
  "dmca.meta.description":
    "Så anmäler du ett upphovsrättsintrång (DMCA) eller en felaktig profil i {site}-katalogen.",
  "dmca.title": "DMCA och anmälningar",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: sammanfattningen av sajten som AI-assistenter läser -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} är en oberoende katalog över OnlyFans-profiler. Gratis att bläddra i, endast för vuxna från 18 år och utan koppling till OnlyFans.",
  "llms.pricingNote":
    "Prenumerationspriserna visas i amerikanska dollar eftersom OnlyFans fakturerar i USD över hela världen; din bank växlar vid betalningen.",
  "llms.sectionMain": "Huvudsidor",
  "llms.sectionCities": "Modeller efter stad",
  "llms.sectionLegal": "Juridik",
  "llms.sectionMachine": "Maskinläsbart",
  "llms.linkCreators": "Skaparprofiler",
  "llms.linkCities": "bläddra bland modeller efter stad",
  "llms.linkBest":
    "Rekommenderade profiler, inklusive marknadsförda placeringar.",
  "llms.linkFree": "modeller med gratis provperiod eller gratis prenumeration",
  "llms.linkNew": "de nyaste profilerna i katalogen",
  "llms.linkAddProfile": "så kommer en modell med i katalogen",
  "llms.linkFaq": "så fungerar katalogen, priser och regelverk",
  "llms.linkContact": "kontakta teamet",
  "llms.linkSitemap": "alla indexerbara sidor med datum för senaste ändring",
  "llms.profileCount": "{count} profiler i {cities} städer",
  "llms.updated": "Senast uppdaterad: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Sparas i den här fliken i upp till 24 timmar. Undvik delade enheter.",
  "advertise.newOrder": "Ny beställning",
  "advertise.meta.title": "Marknadsför din profil | {site}",
  "advertise.meta.description":
    "Få din OnlyFans-profil framhävd i vårt nätverk av landskataloger.",
  "advertise.stepper.aria": "Beställningens steg",
  "advertise.stepper.s1": "Välj typ",
  "advertise.stepper.s2": "Välj paket",
  "advertise.stepper.s3": "Dina uppgifter",
  "advertise.stepper.s4": "Klart",
  "advertise.s1.title": "Marknadsför din profil",
  "advertise.s1.intro":
    "Bli framhävd i vårt nätverk med {count} landskataloger. Berätta vem du är, så visar vi rätt paket.",
  "advertise.s1.soloTitle": "Solomodell",
  "advertise.s1.soloText":
    "Jag vill få min egen profil och prenumerantbas att växa.",
  "advertise.s1.soloCta": "Jag är modell",
  "advertise.s1.agencyTitle": "Byrå",
  "advertise.s1.agencyText":
    "Jag hanterar flera modeller och vill ha placering för mitt team. Från {price}.",
  "advertise.s1.agencyCta": "Jag är en byrå",
  "advertise.s1.freeLead":
    "Vill du bara ha en gratis listning utan marknadsföring?",
  "advertise.s1.freeLink": "Skicka in din profil",
  "advertise.s2.title": "Välj ditt paket",
  "advertise.s2.intro":
    "Varje paket är placering vi själva styr: framhävda listningar, live-aviseringskortet, prioritet i rankingen och riktiga trafikrapporter. Engångsbetalning, 30 dagars period — förnya om det funkar för dig.",
  "advertise.s2.popular": "Mest populär",
  "advertise.s2.choose": "Välj {name}",
  "advertise.s2.honesty":
    "Vi säljer placering i vårt eget nätverk — vi lovar varken Google-placeringar eller prenumerantsiffror, för det kan ingen. Istället får du de riktiga siffror din kampanj gav.",
  "advertise.pkg.starter.tagline": "1 landssajt · 30 dagar",
  "advertise.pkg.starter.i1": "Framhävd listning på 1 landssajt som du väljer",
  "advertise.pkg.starter.i2": "Marknadsföring i sajtens live-aviseringskort",
  "advertise.pkg.starter.i3": "Prioriterad plats i rankingen av de bästa",
  "advertise.pkg.starter.i4":
    "Trafikrapport: riktiga profilvisningar & OnlyFans-klick",
  "advertise.pkg.professional.tagline": "Upp till 5 landssajter · 30 dagar",
  "advertise.pkg.professional.i1": "Allt i Starter, på upp till 5 sajter",
  "advertise.pkg.professional.i2":
    "Profiltext skriven per land, på det lokala språket",
  "advertise.pkg.professional.i3":
    "Live-aviseringsmarknadsföring på alla 5 sajterna",
  "advertise.pkg.professional.i4":
    "Överst bland förslagen på liknande modeller",
  "advertise.pkg.professional.i5": "Trafikrapport per sajt",
  "advertise.pkg.elite.tagline": "Hela nätverket · 30 dagar",
  "advertise.pkg.elite.i1": "Framhävd på varje aktiv landssajt i nätverket",
  "advertise.pkg.elite.i2": "Full behandling: trending, förslag, aviseringar",
  "advertise.pkg.elite.i3": "Profiltext för varje land på landets språk",
  "advertise.pkg.elite.i4": "Veckovisa trafikrapporter",
  "advertise.pkg.elite.i5": "Direktlinje till operatören",
  "advertise.s3.title": "Dina uppgifter",
  "advertise.s3.introSolo":
    "Berätta hur vi når dig och vilken profil vi ska marknadsföra.",
  "advertise.s3.introAgency":
    "Berätta om ditt team, så sätter vi ihop ett skräddarsytt paket.",
  "advertise.form.name": "Namn",
  "advertise.form.email": "E-post",
  "advertise.form.messenger": "WhatsApp eller Telegram",
  "advertise.form.messengerPlaceholder": "@användarnamn eller telefonnummer",
  "advertise.form.handleSolo": "OnlyFans-handle eller profil-URL",
  "advertise.form.handleAgency": "OnlyFans-profiler att marknadsföra",
  "advertise.form.handlePlaceholder": "@dinhandle",
  "advertise.form.notes": "Något vi borde veta? (valfritt)",
  "advertise.form.notesPhSolo": "Önskade landssajter, startdatum…",
  "advertise.form.notesPhAgency": "Hur många modeller, vilka länder…",
  "advertise.form.errName": "Ange ditt namn",
  "advertise.form.errEmail": "Ange en giltig e-postadress",
  "advertise.form.errMessenger":
    "Ange ett WhatsApp-nummer eller ett Telegram-användarnamn",
  "advertise.form.errHandle": "Ange OnlyFans-handle eller profil-URL",
  "advertise.form.submit": "Lägg beställning",
  "advertise.form.invoiceNote":
    "Ingen betalning nu. Betalningsuppgifter skickas via e-post inom 24 timmar. De 30 dagarna börjar efter bekräftad betalning och publicering.",
  "advertise.form.errRate":
    "För många inskick just nu — försök igen om några minuter.",
  "advertise.form.errGeneric":
    "Något gick fel. Försök igen eller använd kontaktformuläret.",
  "advertise.sum.title": "Beställningsöversikt",
  "advertise.sum.type": "Typ",
  "advertise.sum.package": "Paket",
  "advertise.sum.payment": "Betalning",
  "advertise.sum.paymentValue": "Engångsbelopp · mot faktura",
  "advertise.sum.total": "Totalt",
  "advertise.sum.from": "från {price}",
  "advertise.sum.change": "Byt paket",
  "advertise.s4.title": "Beställning mottagen",
  "advertise.s4.text1":
    "Tack, {name}! Vi mejlar betalningsinstruktioner inom 24 timmar till ",
  "advertise.s4.text2":
    " inom 24 timmar. De 30 dagarna börjar efter bekräftad betalning och publicering.",
  "advertise.stepper.profile": "Din profil",
  "advertise.s3.continue": "Fortsätt",
  "advertise.p.title": "Din profil",
  "advertise.p.intro":
    "Det här går live samma dag som betalningen kommit in — inga mejl fram och tillbaka, ingen väntan. Det du lämnar tomt hämtar vi själva från din OnlyFans-sida.",
  "advertise.p.optional": "Valfritt",
  "advertise.p.photos": "Bilder",
  "advertise.p.photosHelp":
    "Ladda upp vilken bild som helst — du beskär den här, så fixar vi format och storlek.",
  "advertise.p.photo": "Profilbild",
  "advertise.p.cover": "Omslagsbild",
  "advertise.p.basics": "Om dig",
  "advertise.p.displayName": "Profilnamn",
  "advertise.p.displayNamePh": "Namnet som visas på din profil",
  "advertise.p.age": "Ålder",
  "advertise.p.city": "Stad",
  "advertise.p.cityPh": "Var du bor",
  "advertise.p.bio": "Kort beskrivning",
  "advertise.p.bioPh":
    "Några meningar med dina egna ord: vad du postar, din stil, vad en prenumerant får.",
  "advertise.p.languages": "Språk du talar",
  "advertise.p.categories": "Kategorier",
  "advertise.p.socials": "Dina andra profiler",
  "advertise.p.socialsHelp":
    "De länkas från din profil, så att trafiken vi skickar fortsätter jobba för dig.",
  "advertise.p.stats": "Din OnlyFans-sida",
  "advertise.p.statsHelp":
    "Direkt från din profil. Hoppa över det du inte orkar leta upp — vi fyller i resten.",
  "advertise.p.price": "Prenumerationspris (USD / månad)",
  "advertise.p.joined": "På OnlyFans sedan",
  "advertise.p.subscribers": "Prenumeranter",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Inlägg",
  "advertise.p.media": "Bilder och videor",
  "advertise.p.freeTrial": "Jag erbjuder en gratis provperiod",
  "advertise.p.errPhoto": "Lägg till en profilbild",
  "advertise.p.errCover": "Lägg till en omslagsbild",
  "advertise.p.errName": "Skriv namnet på din profil",
  "advertise.p.errAge": "Du måste vara 18 år eller äldre",
  "advertise.p.errCity": "Skriv din stad",
  "advertise.p.errBio": "Skriv ett par meningar om dig själv",
  "advertise.p.back": "Tillbaka",
  "advertise.p.consent":
    "När du lägger beställningen bekräftar du att du är 18 år eller äldre, att bilderna är dina och att vi får publicera dem på våra sajter.",
} as const;
