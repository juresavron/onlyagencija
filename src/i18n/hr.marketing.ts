import type { enMarketing } from "./en.marketing";

// Croatian catalog for the MARKETING area — identical keys to en.marketing.ts
// (enforced by the Record type below). Machine-drafted, natural-tone Croatian
// in the informal second person; MUST be reviewed by a native speaker before
// launch (launch gate). Tenant-injected {country} (nominative, e.g. "Hrvatska")
// appears ONLY in the frozen apposition "OnlyFans {country}"; {demonym} is a
// preposed feminine plural adjective (e.g. "hrvatske") used before "kreatorice"
// in nominative/accusative slots (or the identical gen. sg. fem. form) — never
// sentence-initial and never in a slot needing another case.
export const hrMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — profili, cijene i kategorije | {site}",
  "home.meta.description":
    "OnlyFans {country} — Pregledaj dostupne opise, cijene i poveznice. Pretraži profile po imenu, kategoriji ili gradu.",
  "home.meta.collectionName": "OnlyFans {country} — Imenik profila",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Imenik",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Pretraži profile po imenu, kategoriji ili gradu. Pregledaj dostupne opise, cijene i poveznice.",
  "home.hero.searchPlaceholder": "Ime, handle ili kategorija…",
  "home.hero.searchLabel": "Pretraga",
  "home.hero.searchSubmit": "Pretraži",
  "home.hero.quickPick": "Brzi odabir:",
  "home.hero.allCities": "svi gradovi →",
  "home.stats.creators": "Kreatorice",
  "home.stats.cities": "Gradovi",
  "home.stats.verified": "Provjereno",
  "home.stats.trending": "U trendu",

  // ----- Homepage: sections -----
  "home.viewAll": "Prikaži sve",
  "home.trending.eyebrow": "Preporučeno",
  "home.trending.title": "Preporučeno",
  "home.trending.subtitle":
    "Preporučeni profili, uključujući promovirane pozicije.",
  "home.featured.eyebrow": "Imenik",
  "home.featured.title": "Profili kreatorica",
  "home.featured.subtitle":
    "Preporučeni profili, uključujući promovirane pozicije.",
  "home.featured.empty": "Još nema objavljenih profila.",
  "home.featured.openDirectory": "Otvori cijeli imenik",
  "home.cities.eyebrow": "Gradovi",
  "home.cities.title": "Po gradovima",
  "home.cities.subtitle": "Pretraži profile po imenu, kategoriji ili gradu.",
  "home.cities.allCities": "Svi gradovi",
  "home.cities.cityLabel": "Grad",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Zašto {site}",
  "home.why.title": "Imenik profila",
  "home.why.subtitle": "Pretraži profile po imenu, kategoriji ili gradu.",
  "home.why.card1.title": "{count}+ profila",
  "home.why.card1.text": "Pregledaj dostupne opise, cijene i poveznice.",
  "home.why.card1.titleEmpty": "Profili kreatorica",
  "home.why.card2.title": "Podaci o profilima",
  "home.why.card2.text":
    "Aktualne podatke provjeri na službenoj stranici kreatorice.",
  "home.why.card3.title": "Dodaj svoj profil",
  "home.why.card3.text": "Predloži profil ili ispravak.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Dodaj svoj profil",
  "home.cta.text": "Predloži profil ili ispravak.",
  "home.cta.submit": "Pošalji profil",
  "home.cta.readFaq": "Pročitaj FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "O imeniku",
  "home.intro.title": "OnlyFans {country} — Imenik profila",
  "home.intro.citiesTitle": "Pregled po gradovima",

  // ----- FAQ page -----
  "faq.meta.title":
    "OnlyFans {country} — često postavljana pitanja (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — odgovori na najčešća pitanja: {demonym} OnlyFans kreatorice, plaćanja i imenik {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Često postavljana pitanja",
  "faq.lead": "Sve što te zanima o sceni i imeniku {site}.",
  "faq.more.question": "Imaš još neko pitanje?",
  "faq.more.contact": "Kontaktiraj nas",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Pošalji nam poruku. Suradnja, prijava profila ili pitanja — {site} tim odgovara u najkraćem mogućem roku.",
  "contact.title": "Kontaktiraj nas",
  "contact.lead":
    "Pitanja, suradnja ili prijava profila? Pošalji poruku i javit ćemo ti se u najkraćem mogućem roku.",
  "contact.success.title": "Hvala na poruci!",
  "contact.success.text":
    "Primili smo tvoju poruku i odgovorit ćemo u najkraćem mogućem roku.",
  "contact.success.again": "Pošalji još jednu",
  "contact.form.name": "Ime i prezime",
  "contact.form.namePlaceholder": "Ana Kovač",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "ime@email.com",
  "contact.form.messenger": "WhatsApp ili Telegram",
  "contact.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "contact.form.subject": "Predmet (neobavezno)",
  "contact.form.subjectPlaceholder": "Suradnja, prijava, pitanje…",
  "contact.form.message": "Poruka",
  "contact.form.messagePlaceholder": "Tvoja poruka…",
  "contact.form.sending": "Slanje...",
  "contact.form.send": "Pošalji poruku",
  "contact.form.consent":
    "Slanjem poruke pristaješ da te kontaktiramo na navedenu e-mail adresu.",
  "contact.validation.nameMin": "Ime mora imati najmanje 2 znaka",
  "contact.validation.email": "Neispravna e-mail adresa",
  "contact.validation.messenger":
    "Unesite WhatsApp broj ili korisničko ime na Telegramu",
  "contact.validation.messageMin": "Poruka mora imati najmanje 10 znakova",
  "contact.error.send": "Nešto je pošlo po zlu pri slanju. Pokušaj ponovno.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Dodaj svoj profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Predloži profil ili ispravak. {site}.",
  "addProfile.title": "Dodaj svoj profil",
  "addProfile.lead": "Predloži profil ili ispravak.",
  "addProfile.breadcrumb": "Dodavanje profila",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Uvjeti korištenja — {site}",
  "terms.meta.description":
    "Uvjeti korištenja imenika {site}. Isključivo za punoljetne osobe (18+).",
  "terms.title": "Uvjeti korištenja",
  "terms.breadcrumb": "Uvjeti",
  "terms.lastUpdated": "Posljednje ažuriranje: {year}.",
  "privacy.meta.title": "Pravila privatnosti — {site}",
  "privacy.meta.description":
    "Pravila privatnosti imenika {site} — koje podatke prikupljamo i kako ih koristimo (GDPR).",
  "privacy.title": "Pravila privatnosti",
  "privacy.breadcrumb": "Privatnost",
  "privacy.lead": "U skladu s GDPR-om i važećim propisima.",
  "dmca.meta.title": "DMCA i prijave sadržaja — {site}",
  "dmca.meta.description":
    "Kako prijaviti povredu autorskih prava (DMCA) ili netočan profil u imeniku {site}.",
  "dmca.title": "DMCA i prijave",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: sažetak stranice koji čitaju AI asistenti -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} je neovisan imenik OnlyFans profila. Pregledavanje je besplatno, isključivo za punoljetne (18+), i nismo povezani s OnlyFansom.",
  "llms.pricingNote":
    "Cijene pretplate prikazane su u američkim dolarima jer OnlyFans u cijelom svijetu naplaćuje u USD; preračun radi tvoja banka pri plaćanju.",
  "llms.sectionMain": "Glavno",
  "llms.sectionCities": "Kreatorice po gradovima",
  "llms.sectionLegal": "Pravno",
  "llms.sectionMachine": "Strojno čitljivo",
  "llms.linkCreators": "Profili kreatorica",
  "llms.linkCities": "pregled kreatorica po gradovima",
  "llms.linkBest": "Preporučeni profili, uključujući promovirane pozicije.",
  "llms.linkFree": "kreatorice s besplatnom probom ili besplatnom pretplatom",
  "llms.linkNew": "najnoviji profili dodani u imenik",
  "llms.linkAddProfile": "kako kreatorica dolazi u imenik",
  "llms.linkFaq": "kako imenik radi, cijene i zakonitost",
  "llms.linkContact": "javi se timu",
  "llms.linkSitemap": "sve stranice za indeksiranje s datumom zadnje izmjene",
  "llms.profileCount": "{count} profila u {cities} gradova",
  "llms.updated": "Zadnje ažuriranje: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Spremljeno u ovoj kartici do 24 sata. Izbjegavajte dijeljene uređaje.",
  "advertise.newOrder": "Nova narudžba",
  "advertise.meta.title": "Promoviraj svoj profil | {site}",
  "advertise.meta.description":
    "Istakni svoj OnlyFans profil u našoj mreži imenika po državama.",
  "advertise.stepper.aria": "Tijek narudžbe",
  "advertise.stepper.s1": "Odaberi tip",
  "advertise.stepper.s2": "Odaberi paket",
  "advertise.stepper.s3": "Tvoji podaci",
  "advertise.stepper.s4": "Gotovo",
  "advertise.s1.title": "Promoviraj svoj profil",
  "advertise.s1.intro":
    "Istakni se u našoj mreži od {count} imenika po državama. Reci nam tko si da ti pokažemo prave pakete.",
  "advertise.s1.soloTitle": "Samostalna kreatorica",
  "advertise.s1.soloText":
    "Želim povećati vlastiti profil i broj pretplatnika.",
  "advertise.s1.soloCta": "Ja sam kreatorica",
  "advertise.s1.agencyTitle": "Agencija",
  "advertise.s1.agencyText":
    "Vodim više kreatorica i želim plasman za svoj tim. Od {price}.",
  "advertise.s1.agencyCta": "Ja sam agencija",
  "advertise.s1.freeLead": "Želiš samo besplatan unos bez promocije?",
  "advertise.s1.freeLink": "Pošalji svoj profil",
  "advertise.s2.title": "Odaberi svoj paket",
  "advertise.s2.intro":
    "Svaki paket je plasman koji sami vodimo: istaknuti profili, kartica obavijesti uživo, prednost u poretku i stvarni izvještaji o prometu. Jednokratno plaćanje, 30 dana trajanja — produlji ako ti se isplati.",
  "advertise.s2.popular": "Najpopularniji",
  "advertise.s2.choose": "Odaberi {name}",
  "advertise.s2.honesty":
    "Prodajemo plasman u vlastitoj mreži — ne obećavamo pozicije na Googleu ni broj pretplatnika, jer to nitko ne može. Umjesto toga dobivaš stvarne brojke koje je tvoja kampanja ostvarila.",
  "advertise.pkg.starter.tagline": "Jedna nacionalna stranica · 30 dana",
  "advertise.pkg.starter.i1":
    "Istaknuti profil na 1 nacionalnoj stranici po tvom izboru",
  "advertise.pkg.starter.i2":
    "Promocija u kartici obavijesti uživo na stranici",
  "advertise.pkg.starter.i3": "Prednost u poretku najboljih",
  "advertise.pkg.starter.i4":
    "Izvještaj o prometu: stvarni pregledi profila i klikovi na OnlyFans",
  "advertise.pkg.professional.tagline": "Do 5 nacionalnih stranica · 30 dana",
  "advertise.pkg.professional.i1": "Sve iz Startera, na do 5 stranica",
  "advertise.pkg.professional.i2":
    "Tekst profila napisan za svaku državu, na lokalnom jeziku",
  "advertise.pkg.professional.i3":
    "Promocija u obavijestima uživo na svih 5 stranica",
  "advertise.pkg.professional.i4":
    "Prvo mjesto u prijedlozima sličnih kreatorica",
  "advertise.pkg.professional.i5": "Izvještaj o prometu za svaku stranicu",
  "advertise.pkg.elite.tagline": "Cijela mreža · 30 dana",
  "advertise.pkg.elite.i1":
    "Istaknuta na svakoj aktivnoj nacionalnoj stranici u mreži",
  "advertise.pkg.elite.i2": "Puni tretman: trending, prijedlozi, obavijesti",
  "advertise.pkg.elite.i3": "Tekst profila za svaku državu na njenom jeziku",
  "advertise.pkg.elite.i4": "Tjedni izvještaji o prometu",
  "advertise.pkg.elite.i5": "Izravna linija do operatera",
  "advertise.s3.title": "Tvoji podaci",
  "advertise.s3.introSolo":
    "Reci nam kako da te kontaktiramo i koji profil promoviramo.",
  "advertise.s3.introAgency":
    "Reci nam nešto o svom timu i složit ćemo paket po mjeri.",
  "advertise.form.name": "Ime",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp ili Telegram",
  "advertise.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "advertise.form.handleSolo": "OnlyFans handle ili URL profila",
  "advertise.form.handleAgency": "OnlyFans profili za promociju",
  "advertise.form.handlePlaceholder": "@tvojhandle",
  "advertise.form.notes": "Nešto što bismo trebali znati? (neobavezno)",
  "advertise.form.notesPhSolo": "Željene nacionalne stranice, datum početka…",
  "advertise.form.notesPhAgency": "Koliko kreatorica, koje države…",
  "advertise.form.errName": "Upiši svoje ime",
  "advertise.form.errEmail": "Upiši ispravan e-mail",
  "advertise.form.errMessenger":
    "Unesite WhatsApp broj ili korisničko ime na Telegramu",
  "advertise.form.errHandle":
    "Upiši OnlyFans handle ili URL profila za promociju",
  "advertise.form.submit": "Pošalji narudžbu",
  "advertise.form.invoiceNote":
    "Sada nema plaćanja. Upute za plaćanje šaljemo e-poštom u roku od 24 sata. Razdoblje od 30 dana počinje nakon potvrde plaćanja i objave.",
  "advertise.form.errRate":
    "Trenutno je previše prijava — pokušaj ponovno za nekoliko minuta.",
  "advertise.form.errGeneric":
    "Nešto je pošlo po zlu. Pokušaj ponovno ili nam se javi preko kontakt forme.",
  "advertise.sum.title": "Sažetak narudžbe",
  "advertise.sum.type": "Tip",
  "advertise.sum.package": "Paket",
  "advertise.sum.payment": "Plaćanje",
  "advertise.sum.paymentValue": "Jednokratno · po računu",
  "advertise.sum.total": "Ukupno",
  "advertise.sum.from": "od {price}",
  "advertise.sum.change": "Promijeni paket",
  "advertise.s4.title": "Narudžba zaprimljena",
  "advertise.s4.text1":
    "Hvala, {name}! Upute za plaćanje šaljemo u roku od 24 sata na ",
  "advertise.s4.text2":
    " u roku od 24 sata. Razdoblje od 30 dana počinje nakon potvrde plaćanja i objave.",
  "advertise.stepper.profile": "Tvoj profil",
  "advertise.s3.continue": "Nastavi",
  "advertise.p.title": "Tvoj profil",
  "advertise.p.intro":
    "Ovo ide online onog dana kad plaćanje sjedne — bez dopisivanja mailovima, bez čekanja. Što ostaviš prazno, sami ćemo preuzeti s tvoje OnlyFans stranice.",
  "advertise.p.optional": "Neobavezno",
  "advertise.p.photos": "Fotografije",
  "advertise.p.photosHelp":
    "Učitaj bilo koju sliku — ti je izrežeš ovdje, a format i veličinu rješavamo mi.",
  "advertise.p.photo": "Profilna fotografija",
  "advertise.p.cover": "Naslovna fotografija",
  "advertise.p.basics": "O tebi",
  "advertise.p.displayName": "Ime profila",
  "advertise.p.displayNamePh": "Ime koje stoji na tvom profilu",
  "advertise.p.age": "Godine",
  "advertise.p.city": "Grad",
  "advertise.p.cityPh": "Gdje živiš",
  "advertise.p.bio": "Kratki opis",
  "advertise.p.bioPh":
    "Nekoliko rečenica svojim riječima: što objavljuješ, tvoj stil, što dobiva pretplatnik.",
  "advertise.p.languages": "Jezici koje govoriš",
  "advertise.p.categories": "Kategorije",
  "advertise.p.socials": "Tvoji ostali profili",
  "advertise.p.socialsHelp":
    "Povezujemo ih s tvog profila, da promet koji ti šaljemo i dalje radi za tebe.",
  "advertise.p.stats": "Tvoja OnlyFans stranica",
  "advertise.p.statsHelp":
    "Ravno s tvog profila. Preskoči ono što ti se ne da tražiti — nadopunit ćemo sami.",
  "advertise.p.price": "Cijena pretplate (USD / mjesec)",
  "advertise.p.joined": "Na OnlyFansu od",
  "advertise.p.subscribers": "Pretplatnici",
  "advertise.p.likes": "Lajkovi",
  "advertise.p.posts": "Objave",
  "advertise.p.media": "Fotografije i videi",
  "advertise.p.freeTrial": "Nudim besplatno probno razdoblje",
  "advertise.p.errPhoto": "Dodaj profilnu fotografiju",
  "advertise.p.errCover": "Dodaj naslovnu fotografiju",
  "advertise.p.errName": "Upiši ime svog profila",
  "advertise.p.errAge": "Moraš imati 18 ili više godina",
  "advertise.p.errCity": "Upiši svoj grad",
  "advertise.p.errBio": "Napiši par rečenica o sebi",
  "advertise.p.back": "Natrag",
  "advertise.p.consent":
    "Slanjem narudžbe potvrđuješ da imaš 18 ili više godina, da su fotografije tvoje i da ih smijemo objaviti na našim stranicama.",
};
