import type { enMarketing } from "./en.marketing";

// Bosnian catalog for the MARKETING area — identical keys to en.marketing
// (enforced by the Record type below). Machine-drafted Bosnian; MUST be
// reviewed by a native speaker before launch (launch gate). Tenant-injected
// {country} (nominative, e.g. "Bosna i Hercegovina") appears ONLY in the
// frozen apposition "OnlyFans {country}"; {demonym} is a preposed feminine
// plural adjective (e.g. "bosanske") used before "kreatorke" in
// nominative/accusative slots (or the identical gen. sg. fem. form) — never
// sentence-initial and never in a slot needing another case.
export const bsMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title": "OnlyFans {country} — {demonym} kreatorke | {site}",
  "home.meta.description":
    "OnlyFans {country} — Pregledaj dostupne opise, cijene i linkove. Pretraži profile po imenu, kategoriji ili gradu.",
  "home.meta.collectionName": "OnlyFans {country} — Katalog profila",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Katalog",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Pretraži profile po imenu, kategoriji ili gradu. Pregledaj dostupne opise, cijene i linkove.",
  "home.hero.searchPlaceholder": "Ime, handle ili kategorija…",
  "home.hero.searchLabel": "Pretraga",
  "home.hero.searchSubmit": "Pretraži",
  "home.hero.quickPick": "Brzi izbor:",
  "home.hero.allCities": "svi gradovi →",
  "home.stats.creators": "Kreatorke",
  "home.stats.cities": "Gradovi",
  "home.stats.verified": "Provjereno",
  "home.stats.trending": "U trendu",

  // ----- Homepage: sections -----
  "home.viewAll": "Pogledaj sve",
  "home.trending.eyebrow": "Preporučeno",
  "home.trending.title": "Preporučeno",
  "home.trending.subtitle":
    "Preporučeni profili, uključujući promovirane pozicije.",
  "home.featured.eyebrow": "Katalog",
  "home.featured.title": "Profili kreatorki",
  "home.featured.subtitle":
    "Preporučeni profili, uključujući promovirane pozicije.",
  "home.featured.empty": "Još nema objavljenih profila.",
  "home.featured.openDirectory": "Otvori cijeli katalog",
  "home.cities.eyebrow": "Gradovi",
  "home.cities.title": "Po gradovima",
  "home.cities.subtitle": "Pretraži profile po imenu, kategoriji ili gradu.",
  "home.cities.allCities": "Svi gradovi",
  "home.cities.cityLabel": "Grad",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Zašto {site}",
  "home.why.title": "Katalog profila",
  "home.why.subtitle": "Pretraži profile po imenu, kategoriji ili gradu.",
  "home.why.card1.title": "{count}+ profila",
  "home.why.card1.text": "Pregledaj dostupne opise, cijene i linkove.",
  "home.why.card1.titleEmpty": "Profili kreatorki",
  "home.why.card2.title": "Podaci o profilima",
  "home.why.card2.text":
    "Aktuelne podatke provjeri na službenoj stranici kreatorke.",
  "home.why.card3.title": "Dodaj svoj profil",
  "home.why.card3.text": "Predloži profil ili ispravku.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Dodaj svoj profil",
  "home.cta.text": "Predloži profil ili ispravku.",
  "home.cta.submit": "Pošalji profil",
  "home.cta.readFaq": "Pročitaj FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "O katalogu",
  "home.intro.title": "OnlyFans {country} — Katalog profila",
  "home.intro.citiesTitle": "Pretraga po gradovima",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — česta pitanja (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} — FAQ s odgovorima na najčešća pitanja: {demonym} OnlyFans kreatorke, plaćanja i katalog {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Često postavljana pitanja",
  "faq.lead": "Sve što te zanima o sceni i katalogu {site}.",
  "faq.more.question": "Imaš još neko pitanje?",
  "faq.more.contact": "Kontaktiraj nas",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Pošalji nam poruku. Saradnja, prijava profila ili pitanja — tim {site} odgovara u najkraćem roku.",
  "contact.title": "Kontaktiraj nas",
  "contact.lead":
    "Pitanja, saradnja ili prijava profila? Pošalji poruku i javit ćemo ti se u najkraćem roku.",
  "contact.success.title": "Hvala na poruci!",
  "contact.success.text":
    "Primili smo tvoju poruku i odgovorit ćemo u najkraćem roku.",
  "contact.success.again": "Pošalji još jednu",
  "contact.form.name": "Ime i prezime",
  "contact.form.namePlaceholder": "Amina Hodžić",
  "contact.form.email": "Email",
  "contact.form.emailPlaceholder": "ime@email.com",
  "contact.form.messenger": "WhatsApp ili Telegram",
  "contact.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "contact.form.subject": "Tema (opcionalno)",
  "contact.form.subjectPlaceholder": "Saradnja, prijava, pitanje…",
  "contact.form.message": "Poruka",
  "contact.form.messagePlaceholder": "Tvoja poruka…",
  "contact.form.sending": "Slanje...",
  "contact.form.send": "Pošalji poruku",
  "contact.form.consent":
    "Slanjem poruke prihvataš da te kontaktiramo na navedenu email adresu.",
  "contact.validation.nameMin": "Ime mora imati najmanje 2 znaka",
  "contact.validation.email": "Neispravna email adresa",
  "contact.validation.messenger":
    "Unesite WhatsApp broj ili Telegram korisničko ime",
  "contact.validation.messageMin": "Poruka mora imati najmanje 10 znakova",
  "contact.error.send": "Došlo je do greške pri slanju. Pokušaj ponovo.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Dodaj svoj profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Predloži profil ili ispravku. {site}.",
  "addProfile.title": "Dodaj svoj profil",
  "addProfile.lead": "Predloži profil ili ispravku.",
  "addProfile.breadcrumb": "Dodavanje profila",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Uslovi korištenja — {site}",
  "terms.meta.description":
    "Uslovi korištenja kataloga {site}. Isključivo za punoljetne (18+).",
  "terms.title": "Uslovi korištenja",
  "terms.breadcrumb": "Uslovi",
  "terms.lastUpdated": "Posljednje ažuriranje: {year}.",
  "privacy.meta.title": "Politika privatnosti — {site}",
  "privacy.meta.description":
    "Politika privatnosti kataloga {site} — koje podatke prikupljamo i kako ih koristimo (GDPR).",
  "privacy.title": "Politika privatnosti",
  "privacy.breadcrumb": "Privatnost",
  "privacy.lead": "U skladu s važećim propisima o zaštiti podataka.",
  "dmca.meta.title": "DMCA i prijave sadržaja — {site}",
  "dmca.meta.description":
    "Kako prijaviti kršenje autorskih prava (DMCA) ili netačan profil u katalogu {site}.",
  "dmca.title": "DMCA i prijave",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: sažetak stranice koji čitaju AI asistenti -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} je nezavisan katalog OnlyFans profila. Pregledanje je besplatno, isključivo za punoljetne (18+), i nismo povezani s OnlyFansom.",
  "llms.pricingNote":
    "Cijene pretplate prikazane su u američkim dolarima jer OnlyFans širom svijeta naplaćuje u USD; preračun radi tvoja banka prilikom plaćanja.",
  "llms.sectionMain": "Glavno",
  "llms.sectionCities": "Kreatorke po gradovima",
  "llms.sectionLegal": "Pravno",
  "llms.sectionMachine": "Mašinski čitljivo",
  "llms.linkCreators": "Profili kreatorki",
  "llms.linkCities": "pregled kreatorki po gradovima",
  "llms.linkBest": "Preporučeni profili, uključujući promovirane pozicije.",
  "llms.linkFree": "kreatorke s besplatnom probom ili besplatnom pretplatom",
  "llms.linkNew": "najnoviji profili dodani u katalog",
  "llms.linkAddProfile": "kako kreatorka dospijeva u katalog",
  "llms.linkFaq": "kako katalog radi, cijene i zakonitost",
  "llms.linkContact": "javi se timu",
  "llms.linkSitemap":
    "sve stranice za indeksiranje s datumom posljednje izmjene",
  "llms.profileCount": "{count} profila u {cities} gradova",
  "llms.updated": "Posljednje ažuriranje: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Sačuvano u ovoj kartici do 24 sata. Izbjegavajte zajedničke uređaje.",
  "advertise.newOrder": "Nova narudžba",
  "advertise.meta.title": "Promoviši svoj profil | {site}",
  "advertise.meta.description":
    "Istakni svoj OnlyFans profil u našoj mreži kataloga po državama.",
  "advertise.stepper.aria": "Tok narudžbe",
  "advertise.stepper.s1": "Izaberi tip",
  "advertise.stepper.s2": "Izaberi paket",
  "advertise.stepper.s3": "Tvoji podaci",
  "advertise.stepper.s4": "Gotovo",
  "advertise.s1.title": "Promoviši svoj profil",
  "advertise.s1.intro":
    "Istakni se u našoj mreži od {count} kataloga po državama. Reci nam ko si da ti pokažemo prave pakete.",
  "advertise.s1.soloTitle": "Samostalna kreatorka",
  "advertise.s1.soloText": "Želim povećati svoj profil i broj pretplatnika.",
  "advertise.s1.soloCta": "Ja sam kreatorka",
  "advertise.s1.agencyTitle": "Agencija",
  "advertise.s1.agencyText":
    "Vodim više kreatorki i želim plasman za svoj tim. Od {price}.",
  "advertise.s1.agencyCta": "Ja sam agencija",
  "advertise.s1.freeLead": "Želiš samo besplatan unos bez promocije?",
  "advertise.s1.freeLink": "Pošalji svoj profil",
  "advertise.s2.title": "Izaberi svoj paket",
  "advertise.s2.intro":
    "Svaki paket je plasman koji sami vodimo: istaknuti profili, kartica obavještenja uživo, prednost u rangiranju i stvarni izvještaji o posjeti. Jednokratno plaćanje, 30 dana trajanja — produži ako ti se isplati.",
  "advertise.s2.popular": "Najpopularniji",
  "advertise.s2.choose": "Izaberi {name}",
  "advertise.s2.honesty":
    "Prodajemo plasman u vlastitoj mreži — ne obećavamo pozicije na Googleu ni broj pretplatnika, jer to niko ne može. Umjesto toga dobijaš stvarne brojke koje je tvoja kampanja ostvarila.",
  "advertise.pkg.starter.tagline": "Jedan nacionalni sajt · 30 dana",
  "advertise.pkg.starter.i1":
    "Istaknut profil na 1 nacionalnom sajtu po tvom izboru",
  "advertise.pkg.starter.i2": "Promocija u kartici obavještenja uživo na sajtu",
  "advertise.pkg.starter.i3": "Prednost u rangiranju najboljih",
  "advertise.pkg.starter.i4":
    "Izvještaj o posjeti: stvarni pregledi profila i klikovi na OnlyFans",
  "advertise.pkg.professional.tagline": "Do 5 nacionalnih sajtova · 30 dana",
  "advertise.pkg.professional.i1": "Sve iz Startera, na do 5 sajtova",
  "advertise.pkg.professional.i2":
    "Tekst profila napisan za svaku državu, na lokalnom jeziku",
  "advertise.pkg.professional.i3":
    "Promocija u obavještenjima uživo na svih 5 sajtova",
  "advertise.pkg.professional.i4":
    "Prvo mjesto u prijedlozima sličnih kreatorki",
  "advertise.pkg.professional.i5": "Izvještaj o posjeti za svaki sajt",
  "advertise.pkg.elite.tagline": "Cijela mreža · 30 dana",
  "advertise.pkg.elite.i1":
    "Istaknuta na svakom aktivnom nacionalnom sajtu u mreži",
  "advertise.pkg.elite.i2": "Pun tretman: trending, prijedlozi, obavještenja",
  "advertise.pkg.elite.i3": "Tekst profila za svaku državu na njenom jeziku",
  "advertise.pkg.elite.i4": "Sedmični izvještaji o posjeti",
  "advertise.pkg.elite.i5": "Direktna linija do operatera",
  "advertise.s3.title": "Tvoji podaci",
  "advertise.s3.introSolo":
    "Reci nam kako da te kontaktiramo i koji profil promovišemo.",
  "advertise.s3.introAgency":
    "Reci nam nešto o svom timu i složit ćemo paket po mjeri.",
  "advertise.form.name": "Ime",
  "advertise.form.email": "Email",
  "advertise.form.messenger": "WhatsApp ili Telegram",
  "advertise.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "advertise.form.handleSolo": "OnlyFans handle ili URL profila",
  "advertise.form.handleAgency": "OnlyFans profili za promociju",
  "advertise.form.handlePlaceholder": "@tvojhandle",
  "advertise.form.notes": "Nešto što treba da znamo? (opcionalno)",
  "advertise.form.notesPhSolo": "Željeni nacionalni sajtovi, datum početka…",
  "advertise.form.notesPhAgency": "Koliko kreatorki, koje države…",
  "advertise.form.errName": "Upiši svoje ime",
  "advertise.form.errEmail": "Upiši ispravan email",
  "advertise.form.errMessenger":
    "Unesite WhatsApp broj ili Telegram korisničko ime",
  "advertise.form.errHandle":
    "Upiši OnlyFans handle ili URL profila za promociju",
  "advertise.form.submit": "Pošalji narudžbu",
  "advertise.form.invoiceNote":
    "Sada nema plaćanja. Upute za plaćanje šaljemo e-poštom u roku od 24 sata. Period od 30 dana počinje nakon potvrde plaćanja i objave.",
  "advertise.form.errRate":
    "Trenutno ima previše prijava — pokušaj ponovo za nekoliko minuta.",
  "advertise.form.errGeneric":
    "Nešto je pošlo po zlu. Pokušaj ponovo ili nam se javi preko kontakt forme.",
  "advertise.sum.title": "Pregled narudžbe",
  "advertise.sum.type": "Tip",
  "advertise.sum.package": "Paket",
  "advertise.sum.payment": "Plaćanje",
  "advertise.sum.paymentValue": "Jednokratno · po fakturi",
  "advertise.sum.total": "Ukupno",
  "advertise.sum.from": "od {price}",
  "advertise.sum.change": "Promijeni paket",
  "advertise.s4.title": "Narudžba zaprimljena",
  "advertise.s4.text1":
    "Hvala, {name}! Upute za plaćanje šaljemo u roku od 24 sata na ",
  "advertise.s4.text2":
    " u roku od 24 sata. Period od 30 dana počinje nakon potvrde plaćanja i objave.",
  "advertise.stepper.profile": "Tvoj profil",
  "advertise.s3.continue": "Nastavi",
  "advertise.p.title": "Tvoj profil",
  "advertise.p.intro":
    "Ovo ide online onog dana kad uplata legne — bez dopisivanja mailovima, bez čekanja. Što ostaviš prazno, sami ćemo preuzeti s tvoje OnlyFans stranice.",
  "advertise.p.optional": "Neobavezno",
  "advertise.p.photos": "Fotografije",
  "advertise.p.photosHelp":
    "Postavi bilo koju sliku — ti je izrežeš ovdje, a format i veličinu rješavamo mi.",
  "advertise.p.photo": "Profilna fotografija",
  "advertise.p.cover": "Naslovna fotografija",
  "advertise.p.basics": "O tebi",
  "advertise.p.displayName": "Ime profila",
  "advertise.p.displayNamePh": "Ime koje stoji na tvom profilu",
  "advertise.p.age": "Godine",
  "advertise.p.city": "Grad",
  "advertise.p.cityPh": "Gdje živiš",
  "advertise.p.bio": "Kratak opis",
  "advertise.p.bioPh":
    "Nekoliko rečenica svojim riječima: šta objavljuješ, tvoj stil, šta dobija pretplatnik.",
  "advertise.p.languages": "Jezici koje govoriš",
  "advertise.p.categories": "Kategorije",
  "advertise.p.socials": "Tvoji ostali profili",
  "advertise.p.socialsHelp":
    "Povezujemo ih s tvog profila, da posjeta koju ti šaljemo i dalje radi za tebe.",
  "advertise.p.stats": "Tvoja OnlyFans stranica",
  "advertise.p.statsHelp":
    "Pravo s tvog profila. Preskoči ono što ti se ne da tražiti — dopunit ćemo sami.",
  "advertise.p.price": "Cijena pretplate (USD / mjesec)",
  "advertise.p.joined": "Na OnlyFansu od",
  "advertise.p.subscribers": "Pretplatnici",
  "advertise.p.likes": "Lajkovi",
  "advertise.p.posts": "Objave",
  "advertise.p.media": "Fotografije i video snimci",
  "advertise.p.freeTrial": "Nudim besplatan probni period",
  "advertise.p.errPhoto": "Dodaj profilnu fotografiju",
  "advertise.p.errCover": "Dodaj naslovnu fotografiju",
  "advertise.p.errName": "Upiši ime svog profila",
  "advertise.p.errAge": "Moraš imati 18 ili više godina",
  "advertise.p.errCity": "Upiši svoj grad",
  "advertise.p.errBio": "Napiši par rečenica o sebi",
  "advertise.p.back": "Nazad",
  "advertise.p.consent":
    "Slanjem narudžbe potvrđuješ da imaš 18 ili više godina, da su fotografije tvoje i da ih smijemo objaviti na našim stranicama.",
};
