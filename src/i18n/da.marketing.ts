import type { enMarketing } from "./en.marketing";

// Danish catalog — MARKETING area. Identical keys to en.marketing (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// {demonym} is the -e (definite/plural) adjective form ("danske"), so it may
// occupy only slots that require that form: any plural ("{demonym} modeller")
// or a singular after a definite determiner ("den {demonym} model"). It must
// NEVER stand in an INDEFINITE singular slot — "en {demonym} model" would need
// the uninflected "dansk", which this single shared token cannot supply.
export const daMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — katalog over {demonym} modeller | {site}",
  "home.meta.description":
    "OnlyFans {country} — Se tilgængelige beskrivelser, priser og links. Søg efter profiler efter navn, kategori eller by.",
  "home.meta.collectionName": "OnlyFans {country} — Profilkatalog",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Katalog",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Søg efter profiler efter navn, kategori eller by. Se tilgængelige beskrivelser, priser og links.",
  "home.hero.searchPlaceholder": "Navn, brugernavn eller kategori…",
  "home.hero.searchLabel": "Søg",
  "home.hero.searchSubmit": "Søg",
  "home.hero.quickPick": "Forslag:",
  "home.hero.allCities": "alle byer →",
  "home.stats.creators": "Modeller",
  "home.stats.cities": "Byer",
  "home.stats.verified": "Verificerede",
  "home.stats.trending": "Populære",

  // ----- Homepage: sections -----
  "home.viewAll": "Se alle",
  "home.trending.eyebrow": "Anbefalede",
  "home.trending.title": "Anbefalede",
  "home.trending.subtitle":
    "Anbefalede profiler, herunder promoverede placeringer.",
  "home.featured.eyebrow": "Katalog",
  "home.featured.title": "Creatorprofiler",
  "home.featured.subtitle":
    "Anbefalede profiler, herunder promoverede placeringer.",
  "home.featured.empty": "Der er endnu ingen offentliggjorte profiler.",
  "home.featured.openDirectory": "Åbn hele kataloget",
  "home.cities.eyebrow": "Byer",
  "home.cities.title": "Efter by",
  "home.cities.subtitle": "Søg efter profiler efter navn, kategori eller by.",
  "home.cities.allCities": "Alle byer",
  "home.cities.cityLabel": "By",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Hvorfor {site}",
  "home.why.title": "Profilkatalog",
  "home.why.subtitle": "Søg efter profiler efter navn, kategori eller by.",
  "home.why.card1.title": "{count}+ profiler",
  "home.why.card1.text": "Se tilgængelige beskrivelser, priser og links.",
  "home.why.card1.titleEmpty": "Creatorprofiler",
  "home.why.card2.title": "Profiloplysninger",
  "home.why.card2.text":
    "Kontrollér aktuelle oplysninger på creatorens officielle side.",
  "home.why.card3.title": "Tilføj din profil",
  "home.why.card3.text": "Foreslå en profil eller rettelse.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Tilføj din profil",
  "home.cta.text": "Foreslå en profil eller rettelse.",
  "home.cta.submit": "Send profil",
  "home.cta.readFaq": "Læs FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Om kataloget",
  "home.intro.title": "OnlyFans {country} — Profilkatalog",
  "home.intro.citiesTitle": "Gennemse efter by",

  // ----- FAQ page -----
  "faq.meta.title":
    "OnlyFans {country} — Ofte stillede spørgsmål (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — svar på de mest almindelige spørgsmål om {demonym} OnlyFans-modeller, betalinger og {site}-kataloget.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Ofte stillede spørgsmål",
  "faq.lead": "Alt om miljøet og {site}-kataloget.",
  "faq.more.question": "Har du et andet spørgsmål?",
  "faq.more.contact": "Kontakt os",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Send os en besked. Samarbejde, tilføjelse af profil eller spørgsmål — {site}-teamet svarer så hurtigt som muligt.",
  "contact.title": "Kontakt os",
  "contact.lead":
    "Har du et spørgsmål, et samarbejde eller ønsker at tilføje en profil? Skriv til os, så vender vi tilbage så hurtigt som muligt.",
  "contact.success.title": "Tak for din besked!",
  "contact.success.text":
    "Vi har modtaget din besked og vender tilbage så hurtigt som muligt.",
  "contact.success.again": "Send en ny besked",
  "contact.form.name": "Fulde navn",
  "contact.form.namePlaceholder": "Dit navn",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "dig@email.com",
  "contact.form.messenger": "WhatsApp eller Telegram",
  "contact.form.messengerPlaceholder": "@brugernavn eller telefonnummer",
  "contact.form.subject": "Emne (valgfrit)",
  "contact.form.subjectPlaceholder": "Samarbejde, tilføjelse, spørgsmål…",
  "contact.form.message": "Besked",
  "contact.form.messagePlaceholder": "Din besked…",
  "contact.form.sending": "Sender...",
  "contact.form.send": "Send beskeden",
  "contact.form.consent":
    "Ved at sende en besked accepterer du, at vi må kontakte dig på den angivne e-mailadresse.",
  "contact.validation.nameMin": "Navnet skal indeholde mindst 2 tegn",
  "contact.validation.email": "Ugyldig e-mailadresse",
  "contact.validation.messenger":
    "Angiv et WhatsApp-nummer eller et Telegram-brugernavn",
  "contact.validation.messageMin": "Beskeden skal indeholde mindst 10 tegn",
  "contact.error.send":
    "Der opstod en fejl under afsendelsen. Prøv venligst igen.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Tilføj din profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Foreslå en profil eller rettelse. {site}.",
  "addProfile.title": "Tilføj din profil",
  "addProfile.lead": "Foreslå en profil eller rettelse.",
  "addProfile.breadcrumb": "Tilføj profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Brugsvilkår — {site}",
  "terms.meta.description":
    "Brugsvilkår for {site}-kataloget. Kun for voksne (18+).",
  "terms.title": "Brugsvilkår",
  "terms.breadcrumb": "Vilkår",
  "terms.lastUpdated": "Senest opdateret: {year}.",
  "privacy.meta.title": "Privatlivspolitik — {site}",
  "privacy.meta.description":
    "Privatlivspolitik for {site}-kataloget — hvilke data vi indsamler, og hvordan vi bruger dem (GDPR).",
  "privacy.title": "Privatlivspolitik",
  "privacy.breadcrumb": "Privatliv",
  "privacy.lead":
    "I overensstemmelse med GDPR og gældende databeskyttelseslovgivning.",
  "dmca.meta.title": "DMCA og indberetninger — {site}",
  "dmca.meta.description":
    "Sådan indberetter du en krænkelse af ophavsret (DMCA) eller en forkert profil i {site}-kataloget.",
  "dmca.title": "DMCA og indberetninger",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: resuméet af sitet, som AI-assistenter læser -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} er et uafhængigt katalog over OnlyFans-profiler. Gratis at se, kun for voksne over 18 år og uden tilknytning til OnlyFans.",
  "llms.pricingNote":
    "Abonnementspriser vises i amerikanske dollar, fordi OnlyFans afregner i USD i hele verden; din bank omregner ved betalingen.",
  "llms.sectionMain": "Hovedsider",
  "llms.sectionCities": "Modeller efter by",
  "llms.sectionLegal": "Juridisk",
  "llms.sectionMachine": "Maskinlæsbart",
  "llms.linkCreators": "Creatorprofiler",
  "llms.linkCities": "gennemse modeller efter by",
  "llms.linkBest": "Anbefalede profiler, herunder promoverede placeringer.",
  "llms.linkFree": "modeller med gratis prøveperiode eller gratis abonnement",
  "llms.linkNew": "de nyeste profiler i kataloget",
  "llms.linkAddProfile": "sådan kommer en model med i kataloget",
  "llms.linkFaq": "sådan fungerer kataloget, priser og lovgivning",
  "llms.linkContact": "kontakt teamet",
  "llms.linkSitemap": "alle indekserbare sider med dato for seneste ændring",
  "llms.profileCount": "{count} profiler i {cities} byer",
  "llms.updated": "Senest opdateret: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Gemt i denne fane i op til 24 timer. Undgå delte enheder.",
  "advertise.newOrder": "Ny bestilling",
  "advertise.meta.title": "Promovér din profil | {site}",
  "advertise.meta.description":
    "Få din OnlyFans-profil fremhævet i vores netværk af landekataloger.",
  "advertise.stepper.aria": "Bestillingsforløb",
  "advertise.stepper.s1": "Vælg type",
  "advertise.stepper.s2": "Vælg pakke",
  "advertise.stepper.s3": "Dine oplysninger",
  "advertise.stepper.s4": "Færdig",
  "advertise.s1.title": "Promovér din profil",
  "advertise.s1.intro":
    "Bliv fremhævet i vores netværk af {count} landekataloger. Fortæl os, hvem du er, så viser vi de rigtige pakker.",
  "advertise.s1.soloTitle": "Solo-model",
  "advertise.s1.soloText":
    "Jeg vil gerne udvikle min egen profil og få flere abonnenter.",
  "advertise.s1.soloCta": "Jeg er model",
  "advertise.s1.agencyTitle": "Bureau",
  "advertise.s1.agencyText":
    "Jeg håndterer flere modeller og vil have placering til mit hold. Fra {price}.",
  "advertise.s1.agencyCta": "Jeg er et bureau",
  "advertise.s1.freeLead":
    "Vil du bare have en gratis optagelse uden promovering?",
  "advertise.s1.freeLink": "Indsend din profil",
  "advertise.s2.title": "Vælg din pakke",
  "advertise.s2.intro":
    "Hver pakke er placering, vi selv styrer: fremhævede profiler, live-notifikationskortet, prioritet i rangeringen og ægte trafikrapporter. Engangsbetaling, 30 dages løbetid — forny, hvis det virker for dig.",
  "advertise.s2.popular": "Mest populær",
  "advertise.s2.choose": "Vælg {name}",
  "advertise.s2.honesty":
    "Vi sælger placering på vores eget netværk — vi lover hverken Google-placeringer eller abonnenttal, for det kan ingen. Til gengæld får du de ægte tal, din kampagne skabte.",
  "advertise.pkg.starter.tagline": "1 landeside · 30 dage",
  "advertise.pkg.starter.i1": "Fremhævet profil på 1 landeside efter eget valg",
  "advertise.pkg.starter.i2": "Promovering i sidens live-notifikationskort",
  "advertise.pkg.starter.i3":
    "Prioriteret placering i rangeringen af de bedste",
  "advertise.pkg.starter.i4":
    "Trafikrapport: ægte profilvisninger & OnlyFans-klik",
  "advertise.pkg.professional.tagline": "Op til 5 landesider · 30 dage",
  "advertise.pkg.professional.i1": "Alt fra Starter, på op til 5 sider",
  "advertise.pkg.professional.i2":
    "Profiltekst skrevet pr. land, på det lokale sprog",
  "advertise.pkg.professional.i3":
    "Live-notifikationspromovering på alle 5 sider",
  "advertise.pkg.professional.i4": "Øverst i forslagene til lignende modeller",
  "advertise.pkg.professional.i5": "Trafikrapport pr. side",
  "advertise.pkg.elite.tagline": "Hele netværket · 30 dage",
  "advertise.pkg.elite.i1": "Fremhævet på alle aktive landesider i netværket",
  "advertise.pkg.elite.i2":
    "Fuld behandling: trending, forslag, notifikationer",
  "advertise.pkg.elite.i3": "Profiltekst til hvert land på landets sprog",
  "advertise.pkg.elite.i4": "Ugentlige trafikrapporter",
  "advertise.pkg.elite.i5": "Direkte linje til operatøren",
  "advertise.s3.title": "Dine oplysninger",
  "advertise.s3.introSolo":
    "Fortæl os, hvordan vi kontakter dig, og hvilken profil vi skal promovere.",
  "advertise.s3.introAgency":
    "Fortæl os om dit hold, så sammensætter vi en pakke, der passer.",
  "advertise.form.name": "Navn",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp eller Telegram",
  "advertise.form.messengerPlaceholder": "@brugernavn eller telefonnummer",
  "advertise.form.handleSolo": "OnlyFans-handle eller profil-URL",
  "advertise.form.handleAgency": "OnlyFans-profiler, der skal promoveres",
  "advertise.form.handlePlaceholder": "@dithandle",
  "advertise.form.notes": "Noget, vi bør vide? (valgfrit)",
  "advertise.form.notesPhSolo": "Foretrukne landesider, startdato…",
  "advertise.form.notesPhAgency": "Hvor mange modeller, hvilke lande…",
  "advertise.form.errName": "Skriv dit navn",
  "advertise.form.errEmail": "Skriv en gyldig e-mail",
  "advertise.form.errMessenger":
    "Angiv et WhatsApp-nummer eller et Telegram-brugernavn",
  "advertise.form.errHandle": "Angiv OnlyFans-handle eller profil-URL",
  "advertise.form.submit": "Afgiv bestilling",
  "advertise.form.invoiceNote":
    "Ingen betaling nu. Betalingsoplysninger sendes via e-mail inden for 24 timer. De 30 dage starter efter bekræftet betaling og offentliggørelse.",
  "advertise.form.errRate":
    "For mange indsendelser lige nu — prøv igen om et par minutter.",
  "advertise.form.errGeneric":
    "Noget gik galt. Prøv igen, eller brug kontaktformularen.",
  "advertise.sum.title": "Ordreoversigt",
  "advertise.sum.type": "Type",
  "advertise.sum.package": "Pakke",
  "advertise.sum.payment": "Betaling",
  "advertise.sum.paymentValue": "Engangsbeløb · på faktura",
  "advertise.sum.total": "I alt",
  "advertise.sum.from": "fra {price}",
  "advertise.sum.change": "Skift pakke",
  "advertise.s4.title": "Bestilling modtaget",
  "advertise.s4.text1":
    "Tak, {name}! Vi sender betalingsinstruktioner inden for 24 timer til ",
  "advertise.s4.text2":
    " inden for 24 timer. De 30 dage starter efter bekræftet betaling og offentliggørelse.",
  "advertise.stepper.profile": "Din profil",
  "advertise.s3.continue": "Fortsæt",
  "advertise.p.title": "Din profil",
  "advertise.p.intro":
    "Det her går online den dag, din betaling er gået igennem — ingen mails frem og tilbage, ingen ventetid. Det, du lader stå tomt, henter vi selv fra din OnlyFans-side.",
  "advertise.p.optional": "Valgfrit",
  "advertise.p.photos": "Billeder",
  "advertise.p.photosHelp":
    "Upload et hvilket som helst billede — du beskærer det her, og vi klarer format og størrelse.",
  "advertise.p.photo": "Profilbillede",
  "advertise.p.cover": "Coverbillede",
  "advertise.p.basics": "Om dig",
  "advertise.p.displayName": "Profilnavn",
  "advertise.p.displayNamePh": "Det navn, der står på din profil",
  "advertise.p.age": "Alder",
  "advertise.p.city": "By",
  "advertise.p.cityPh": "Hvor du bor",
  "advertise.p.bio": "Kort beskrivelse",
  "advertise.p.bioPh":
    "Et par sætninger med dine egne ord: hvad du poster, din stil, hvad en abonnent får.",
  "advertise.p.languages": "Sprog du taler",
  "advertise.p.categories": "Kategorier",
  "advertise.p.socials": "Dine andre profiler",
  "advertise.p.socialsHelp":
    "De linkes fra din profil, så den trafik, vi sender, bliver ved med at arbejde for dig.",
  "advertise.p.stats": "Din OnlyFans-side",
  "advertise.p.statsHelp":
    "Direkte fra din profil. Spring det over, du ikke gider slå op — det udfylder vi.",
  "advertise.p.price": "Abonnementspris (USD / måned)",
  "advertise.p.joined": "På OnlyFans siden",
  "advertise.p.subscribers": "Abonnenter",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Opslag",
  "advertise.p.media": "Billeder og videoer",
  "advertise.p.freeTrial": "Jeg tilbyder en gratis prøveperiode",
  "advertise.p.errPhoto": "Tilføj et profilbillede",
  "advertise.p.errCover": "Tilføj et coverbillede",
  "advertise.p.errName": "Skriv navnet på din profil",
  "advertise.p.errAge": "Du skal være 18 år eller derover",
  "advertise.p.errCity": "Skriv din by",
  "advertise.p.errBio": "Skriv et par sætninger om dig selv",
  "advertise.p.back": "Tilbage",
  "advertise.p.consent":
    "Når du sender bestillingen, bekræfter du, at du er 18 år eller derover, at billederne er dine, og at vi må offentliggøre dem på vores sites.",
} as const;
