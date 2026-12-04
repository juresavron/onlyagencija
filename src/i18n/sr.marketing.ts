import type { enMarketing } from "./en.marketing";

// Serbian (Latin) translations for the MARKETING area — identical keys to
// en.marketing (enforced by the Record type below). Machine-drafted; MUST be
// reviewed by a native speaker before launch (launch gate). Country flavor is
// tenant-injected: {country} arrives in NOMINATIVE and may appear ONLY in the
// frozen apposition "OnlyFans {country}" (never after a preposition or in an
// oblique-case slot); {demonym} is a preposed feminine plural adjective
// ("{demonym} kreatorke"), usable only in nom./acc. fem. pl. slots or the
// form-identical gen. sg. fem. ("{demonym} scene"), and never sentence-initial.
export const srMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — {demonym} kreatorke u imeniku | {site}",
  "home.meta.description":
    "OnlyFans {country} — Pregledaj dostupne opise, cene i linkove. Pretraži profile po imenu, kategoriji ili gradu.",
  "home.meta.collectionName": "OnlyFans {country} — Imenik profila",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Imenik",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Pretraži profile po imenu, kategoriji ili gradu. Pregledaj dostupne opise, cene i linkove.",
  "home.hero.searchPlaceholder": "Ime, handle ili kategorija…",
  "home.hero.searchLabel": "Pretraga",
  "home.hero.searchSubmit": "Traži",
  "home.hero.quickPick": "Brzi izbor:",
  "home.hero.allCities": "svi gradovi →",
  "home.stats.creators": "Kreatorke",
  "home.stats.cities": "Gradovi",
  "home.stats.verified": "Verifikovano",
  "home.stats.trending": "U trendu",

  // ----- Homepage: sections -----
  "home.viewAll": "Pogledaj sve",
  "home.trending.eyebrow": "Preporučeno",
  "home.trending.title": "Preporučeno",
  "home.trending.subtitle":
    "Preporučeni profili, uključujući promovisane pozicije.",
  "home.featured.eyebrow": "Imenik",
  "home.featured.title": "Profili kreatorki",
  "home.featured.subtitle":
    "Preporučeni profili, uključujući promovisane pozicije.",
  "home.featured.empty": "Još nema objavljenih profila.",
  "home.featured.openDirectory": "Otvori ceo imenik",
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
  "home.why.card1.text": "Pregledaj dostupne opise, cene i linkove.",
  "home.why.card1.titleEmpty": "Profili kreatorki",
  "home.why.card2.title": "Podaci o profilima",
  "home.why.card2.text":
    "Aktuelne podatke proveri na zvaničnoj stranici kreatorke.",
  "home.why.card3.title": "Dodaj svoj profil",
  "home.why.card3.text": "Predloži profil ili ispravku.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Dodaj svoj profil",
  "home.cta.text": "Predloži profil ili ispravku.",
  "home.cta.submit": "Pošalji profil",
  "home.cta.readFaq": "Pročitaj FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "O imeniku",
  "home.intro.title": "OnlyFans {country} — Imenik profila",
  "home.intro.citiesTitle": "Pretraži po gradu",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — česta pitanja (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans {country} FAQ — odgovori na najčešća pitanja: {demonym} OnlyFans kreatorke, plaćanja i imenik {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Česta pitanja",
  "faq.lead": "Sve o sceni i imeniku {site}.",
  "faq.more.question": "Imaš još neko pitanje?",
  "faq.more.contact": "Kontaktiraj nas",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Pošalji nam poruku. Saradnja, prijava profila ili pitanja — tim {site} odgovara u najkraćem roku.",
  "contact.title": "Kontaktiraj nas",
  "contact.lead":
    "Pitanja, saradnja ili prijava profila? Pošalji poruku i javićemo ti se što pre.",
  "contact.success.title": "Hvala na poruci!",
  "contact.success.text": "Primili smo tvoju poruku i odgovorićemo što pre.",
  "contact.success.again": "Pošalji novu poruku",
  "contact.form.name": "Ime i prezime",
  "contact.form.namePlaceholder": "Milica Petrović",
  "contact.form.email": "Email",
  "contact.form.emailPlaceholder": "ti@email.com",
  "contact.form.messenger": "WhatsApp ili Telegram",
  "contact.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "contact.form.subject": "Tema (opciono)",
  "contact.form.subjectPlaceholder": "Saradnja, prijava, pitanje…",
  "contact.form.message": "Poruka",
  "contact.form.messagePlaceholder": "Tvoja poruka…",
  "contact.form.sending": "Slanje...",
  "contact.form.send": "Pošalji poruku",
  "contact.form.consent":
    "Slanjem poruke prihvataš da te kontaktiramo na navedenu email adresu.",
  "contact.validation.nameMin": "Ime mora imati najmanje 2 karaktera",
  "contact.validation.email": "Neispravna email adresa",
  "contact.validation.messenger":
    "Unesite WhatsApp broj ili Telegram korisničko ime",
  "contact.validation.messageMin": "Poruka mora imati najmanje 10 karaktera",
  "contact.error.send":
    "Nešto je pošlo po zlu prilikom slanja. Pokušaj ponovo.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Dodaj svoj profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Predloži profil ili ispravku. {site}.",
  "addProfile.title": "Dodaj svoj profil",
  "addProfile.lead": "Predloži profil ili ispravku.",
  "addProfile.breadcrumb": "Dodaj profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Uslovi korišćenja — {site}",
  "terms.meta.description":
    "Uslovi korišćenja imenika {site}. Samo za punoletne (18+).",
  "terms.title": "Uslovi korišćenja",
  "terms.breadcrumb": "Uslovi",
  "terms.lastUpdated": "Poslednje ažuriranje: {year}.",
  "privacy.meta.title": "Politika privatnosti — {site}",
  "privacy.meta.description":
    "Politika privatnosti imenika {site} — koje podatke prikupljamo i kako ih koristimo (GDPR).",
  "privacy.title": "Politika privatnosti",
  "privacy.breadcrumb": "Privatnost",
  "privacy.lead": "U skladu sa važećim propisima o zaštiti podataka.",
  "dmca.meta.title": "DMCA i prijave sadržaja — {site}",
  "dmca.meta.description":
    "Kako da prijaviš kršenje autorskih prava (DMCA) ili netačan profil u imeniku {site}.",
  "dmca.title": "DMCA i prijave",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: sažetak sajta koji čitaju AI asistenti -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} je nezavisan imenik OnlyFans profila. Pregledanje je besplatno, isključivo za punoletne (18+), i nismo povezani sa OnlyFansom.",
  "llms.pricingNote":
    "Cene pretplate prikazane su u američkim dolarima jer OnlyFans širom sveta naplaćuje u USD; preračun radi tvoja banka prilikom plaćanja.",
  "llms.sectionMain": "Glavno",
  "llms.sectionCities": "Kreatorke po gradovima",
  "llms.sectionLegal": "Pravno",
  "llms.sectionMachine": "Mašinski čitljivo",
  "llms.linkCreators": "Profili kreatorki",
  "llms.linkCities": "pregled kreatorki po gradovima",
  "llms.linkBest": "Preporučeni profili, uključujući promovisane pozicije.",
  "llms.linkFree": "kreatorke sa besplatnom probom ili besplatnom pretplatom",
  "llms.linkNew": "najnoviji profili dodati u imenik",
  "llms.linkAddProfile": "kako kreatorka dospeva u imenik",
  "llms.linkFaq": "kako imenik radi, cene i zakonitost",
  "llms.linkContact": "javi se timu",
  "llms.linkSitemap":
    "sve stranice za indeksiranje sa datumom poslednje izmene",
  "llms.profileCount": "{count} profila u {cities} gradova",
  "llms.updated": "Poslednje ažuriranje: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Sačuvano u ovoj kartici do 24 sata. Izbegavajte zajedničke uređaje.",
  "advertise.newOrder": "Nova porudžbina",
  "advertise.meta.title": "Promoviši svoj profil | {site}",
  "advertise.meta.description":
    "Istakni svoj OnlyFans profil u našoj mreži imenika po državama.",
  "advertise.stepper.aria": "Tok porudžbine",
  "advertise.stepper.s1": "Izaberi tip",
  "advertise.stepper.s2": "Izaberi paket",
  "advertise.stepper.s3": "Tvoji podaci",
  "advertise.stepper.s4": "Gotovo",
  "advertise.s1.title": "Promoviši svoj profil",
  "advertise.s1.intro":
    "Istakni se u našoj mreži od {count} imenika po državama. Reci nam ko si da ti pokažemo prave pakete.",
  "advertise.s1.soloTitle": "Samostalna kreatorka",
  "advertise.s1.soloText": "Želim da povećam svoj profil i broj pretplatnika.",
  "advertise.s1.soloCta": "Ja sam kreatorka",
  "advertise.s1.agencyTitle": "Agencija",
  "advertise.s1.agencyText":
    "Vodim više kreatorki i želim plasman za svoj tim. Od {price}.",
  "advertise.s1.agencyCta": "Ja sam agencija",
  "advertise.s1.freeLead": "Želiš samo besplatan unos bez promocije?",
  "advertise.s1.freeLink": "Pošalji svoj profil",
  "advertise.s2.title": "Izaberi svoj paket",
  "advertise.s2.intro":
    "Svaki paket je plasman koji sami vodimo: istaknuti profili, kartica obaveštenja uživo, prednost u rangiranju i stvarni izveštaji o poseti. Jednokratno plaćanje, 30 dana trajanja — produži ako ti se isplati.",
  "advertise.s2.popular": "Najpopularniji",
  "advertise.s2.choose": "Izaberi {name}",
  "advertise.s2.honesty":
    "Prodajemo plasman u sopstvenoj mreži — ne obećavamo pozicije na Google-u ni broj pretplatnika, jer to niko ne može. Umesto toga dobijaš stvarne brojke koje je tvoja kampanja ostvarila.",
  "advertise.pkg.starter.tagline": "Jedan nacionalni sajt · 30 dana",
  "advertise.pkg.starter.i1":
    "Istaknut profil na 1 nacionalnom sajtu po tvom izboru",
  "advertise.pkg.starter.i2": "Promocija u kartici obaveštenja uživo na sajtu",
  "advertise.pkg.starter.i3": "Prednost u rangiranju najboljih",
  "advertise.pkg.starter.i4":
    "Izveštaj o poseti: stvarni pregledi profila i klikovi na OnlyFans",
  "advertise.pkg.professional.tagline": "Do 5 nacionalnih sajtova · 30 dana",
  "advertise.pkg.professional.i1": "Sve iz Startera, na do 5 sajtova",
  "advertise.pkg.professional.i2":
    "Tekst profila napisan za svaku državu, na lokalnom jeziku",
  "advertise.pkg.professional.i3":
    "Promocija u obaveštenjima uživo na svih 5 sajtova",
  "advertise.pkg.professional.i4": "Prvo mesto u predlozima sličnih kreatorki",
  "advertise.pkg.professional.i5": "Izveštaj o poseti za svaki sajt",
  "advertise.pkg.elite.tagline": "Cela mreža · 30 dana",
  "advertise.pkg.elite.i1":
    "Istaknuta na svakom aktivnom nacionalnom sajtu u mreži",
  "advertise.pkg.elite.i2": "Pun tretman: trending, predlozi, obaveštenja",
  "advertise.pkg.elite.i3": "Tekst profila za svaku državu na njenom jeziku",
  "advertise.pkg.elite.i4": "Nedeljni izveštaji o poseti",
  "advertise.pkg.elite.i5": "Direktna linija do operatera",
  "advertise.s3.title": "Tvoji podaci",
  "advertise.s3.introSolo":
    "Reci nam kako da te kontaktiramo i koji profil promovišemo.",
  "advertise.s3.introAgency":
    "Reci nam nešto o svom timu i složićemo paket po meri.",
  "advertise.form.name": "Ime",
  "advertise.form.email": "Email",
  "advertise.form.messenger": "WhatsApp ili Telegram",
  "advertise.form.messengerPlaceholder": "@korisnik ili broj telefona",
  "advertise.form.handleSolo": "OnlyFans handle ili URL profila",
  "advertise.form.handleAgency": "OnlyFans profili za promociju",
  "advertise.form.handlePlaceholder": "@tvojhandle",
  "advertise.form.notes": "Nešto što treba da znamo? (opciono)",
  "advertise.form.notesPhSolo": "Željeni nacionalni sajtovi, datum početka…",
  "advertise.form.notesPhAgency": "Koliko kreatorki, koje države…",
  "advertise.form.errName": "Upiši svoje ime",
  "advertise.form.errEmail": "Upiši ispravan email",
  "advertise.form.errMessenger":
    "Unesite WhatsApp broj ili Telegram korisničko ime",
  "advertise.form.errHandle":
    "Upiši OnlyFans handle ili URL profila za promociju",
  "advertise.form.submit": "Pošalji porudžbinu",
  "advertise.form.invoiceNote":
    "Sada nema plaćanja. Uputstva za plaćanje šaljemo e-poštom u roku od 24 sata. Period od 30 dana počinje nakon potvrde plaćanja i objave.",
  "advertise.form.errRate":
    "Trenutno ima previše prijava — pokušaj ponovo za nekoliko minuta.",
  "advertise.form.errGeneric":
    "Nešto je pošlo naopako. Pokušaj ponovo ili nam se javi preko kontakt forme.",
  "advertise.sum.title": "Pregled porudžbine",
  "advertise.sum.type": "Tip",
  "advertise.sum.package": "Paket",
  "advertise.sum.payment": "Plaćanje",
  "advertise.sum.paymentValue": "Jednokratno · po fakturi",
  "advertise.sum.total": "Ukupno",
  "advertise.sum.from": "od {price}",
  "advertise.sum.change": "Promeni paket",
  "advertise.s4.title": "Porudžbina primljena",
  "advertise.s4.text1":
    "Hvala, {name}! Uputstva za plaćanje šaljemo u roku od 24 sata na ",
  "advertise.s4.text2":
    " u roku od 24 sata. Period od 30 dana počinje nakon potvrde plaćanja i objave.",
  "advertise.stepper.profile": "Tvoj profil",
  "advertise.s3.continue": "Nastavi",
  "advertise.p.title": "Tvoj profil",
  "advertise.p.intro":
    "Ovo ide online onog dana kad uplata legne — bez dopisivanja mejlovima, bez čekanja. Što ostaviš prazno, sami ćemo preuzeti sa tvoje OnlyFans stranice.",
  "advertise.p.optional": "Neobavezno",
  "advertise.p.photos": "Fotografije",
  "advertise.p.photosHelp":
    "Otpremi bilo koju sliku — ti je isečeš ovde, a format i veličinu rešavamo mi.",
  "advertise.p.photo": "Profilna fotografija",
  "advertise.p.cover": "Naslovna fotografija",
  "advertise.p.basics": "O tebi",
  "advertise.p.displayName": "Ime profila",
  "advertise.p.displayNamePh": "Ime koje stoji na tvom profilu",
  "advertise.p.age": "Godine",
  "advertise.p.city": "Grad",
  "advertise.p.cityPh": "Gde živiš",
  "advertise.p.bio": "Kratak opis",
  "advertise.p.bioPh":
    "Nekoliko rečenica svojim rečima: šta objavljuješ, tvoj stil, šta dobija pretplatnik.",
  "advertise.p.languages": "Jezici koje govoriš",
  "advertise.p.categories": "Kategorije",
  "advertise.p.socials": "Tvoji ostali profili",
  "advertise.p.socialsHelp":
    "Povezujemo ih sa tvog profila, da poseta koju ti šaljemo i dalje radi za tebe.",
  "advertise.p.stats": "Tvoja OnlyFans stranica",
  "advertise.p.statsHelp":
    "Pravo sa tvog profila. Preskoči ono što ti se ne traži — dopunićemo sami.",
  "advertise.p.price": "Cena pretplate (USD / mesec)",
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
    "Slanjem porudžbine potvrđuješ da imaš 18 ili više godina, da su fotografije tvoje i da smemo da ih objavimo na našim sajtovima.",
};
