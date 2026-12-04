import type { enMarketing } from "./en.marketing";

// Czech catalog — MARKETING area. Identical keys to en.marketing (enforced by
// the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here. Tenant-injected {country} (nominative) appears
// ONLY in the frozen apposition "OnlyFans {country}"; {demonym} is a preposed
// feminine plural adjective (e.g. "české") used before "modelky" ONLY in
// nominative/accusative plural slots — never sentence-initial and never in a
// genitive/locative slot needing another form; it is dropped in singular
// per-creator slots where it cannot agree with "modelka".
export const csMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title": "OnlyFans {country} — {demonym} modelky OnlyFans | {site}",
  "home.meta.description":
    "OnlyFans {country} — Prohlédněte si dostupné popisy, ceny a odkazy. Hledejte profily podle jména, kategorie nebo města.",
  "home.meta.collectionName": "OnlyFans {country} — Katalog profilů",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Katalog",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Hledejte profily podle jména, kategorie nebo města. Prohlédněte si dostupné popisy, ceny a odkazy.",
  "home.hero.searchPlaceholder": "Jméno, přezdívka nebo kategorie…",
  "home.hero.searchLabel": "Hledat",
  "home.hero.searchSubmit": "Hledat",
  "home.hero.quickPick": "Rychlý výběr:",
  "home.hero.allCities": "všechna města →",
  "home.stats.creators": "Modelky",
  "home.stats.cities": "Města",
  "home.stats.verified": "Ověřené",
  "home.stats.trending": "Trendy",

  // ----- Homepage: sections -----
  "home.viewAll": "Zobrazit vše",
  "home.trending.eyebrow": "Doporučené",
  "home.trending.title": "Doporučené",
  "home.trending.subtitle": "Doporučené profily včetně propagovaných pozic.",
  "home.featured.eyebrow": "Katalog",
  "home.featured.title": "Profily tvůrkyň",
  "home.featured.subtitle": "Doporučené profily včetně propagovaných pozic.",
  "home.featured.empty": "Zatím nebyly zveřejněny žádné profily.",
  "home.featured.openDirectory": "Otevřít celý katalog",
  "home.cities.eyebrow": "Města",
  "home.cities.title": "Podle města",
  "home.cities.subtitle": "Hledejte profily podle jména, kategorie nebo města.",
  "home.cities.allCities": "Všechna města",
  "home.cities.cityLabel": "Město",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Proč {site}",
  "home.why.title": "Katalog profilů",
  "home.why.subtitle": "Hledejte profily podle jména, kategorie nebo města.",
  "home.why.card1.title": "{count}+ profilů",
  "home.why.card1.text": "Prohlédněte si dostupné popisy, ceny a odkazy.",
  "home.why.card1.titleEmpty": "Profily tvůrkyň",
  "home.why.card2.title": "Informace o profilech",
  "home.why.card2.text": "Aktuální údaje ověřte na oficiální stránce tvůrkyně.",
  "home.why.card3.title": "Přidejte svůj profil",
  "home.why.card3.text": "Navrhněte profil nebo opravu.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Přidejte svůj profil",
  "home.cta.text": "Navrhněte profil nebo opravu.",
  "home.cta.submit": "Odeslat profil",
  "home.cta.readFaq": "Přečíst FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "O katalogu",
  "home.intro.title": "OnlyFans {country} — Katalog profilů",
  "home.intro.citiesTitle": "Procházet podle města",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Časté dotazy (FAQ) | {site}",
  "faq.meta.description":
    "FAQ OnlyFans {country} — odpovědi na nejčastější otázky o modelkách OnlyFans, platbách a katalogu {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Časté dotazy",
  "faq.lead": "Vše o scéně a katalogu {site}.",
  "faq.more.question": "Máte další otázku?",
  "faq.more.contact": "Kontaktujte nás",

  // ----- Contact page -----
  "contact.meta.title": "Kontakt — {site}",
  "contact.meta.description":
    "Napište nám. Spolupráce, přidání profilu nebo dotazy — tým {site} odpoví co nejdříve.",
  "contact.title": "Kontaktujte nás",
  "contact.lead":
    "Máte dotaz, nabídku spolupráce nebo chcete přidat profil? Napište nám a my se ozveme co nejdříve.",
  "contact.success.title": "Děkujeme za vaši zprávu!",
  "contact.success.text": "Vaši zprávu jsme obdrželi a odpovíme co nejdříve.",
  "contact.success.again": "Odeslat další zprávu",
  "contact.form.name": "Celé jméno",
  "contact.form.namePlaceholder": "Vaše jméno",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "vy@email.com",
  "contact.form.messenger": "WhatsApp nebo Telegram",
  "contact.form.messengerPlaceholder": "@uzivatel nebo telefonní číslo",
  "contact.form.subject": "Předmět (nepovinné)",
  "contact.form.subjectPlaceholder": "Spolupráce, přidání profilu, dotaz…",
  "contact.form.message": "Zpráva",
  "contact.form.messagePlaceholder": "Vaše zpráva…",
  "contact.form.sending": "Odesílání...",
  "contact.form.send": "Odeslat zprávu",
  "contact.form.consent":
    "Odesláním zprávy souhlasíte s tím, že vás můžeme kontaktovat na uvedené e-mailové adrese.",
  "contact.validation.nameMin": "Jméno musí mít alespoň 2 znaky",
  "contact.validation.email": "Neplatná e-mailová adresa",
  "contact.validation.messenger":
    "Zadejte číslo na WhatsApp nebo uživatelské jméno na Telegramu",
  "contact.validation.messageMin": "Zpráva musí mít alespoň 10 znaků",
  "contact.error.send": "Při odesílání došlo k chybě. Zkuste to prosím znovu.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Přidejte svůj profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Navrhněte profil nebo opravu. {site}.",
  "addProfile.title": "Přidejte svůj profil",
  "addProfile.lead": "Navrhněte profil nebo opravu.",
  "addProfile.breadcrumb": "Přidat profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Podmínky používání — {site}",
  "terms.meta.description":
    "Podmínky používání katalogu {site}. Pouze pro dospělé (18+).",
  "terms.title": "Podmínky používání",
  "terms.breadcrumb": "Podmínky",
  "terms.lastUpdated": "Naposledy aktualizováno: {year}.",
  "privacy.meta.title": "Zásady ochrany osobních údajů — {site}",
  "privacy.meta.description":
    "Zásady ochrany osobních údajů katalogu {site} — jaké údaje shromažďujeme a jak je používáme (GDPR).",
  "privacy.title": "Zásady ochrany osobních údajů",
  "privacy.breadcrumb": "Soukromí",
  "privacy.lead":
    "V souladu s GDPR a platnými předpisy o ochraně osobních údajů.",
  "dmca.meta.title": "DMCA a hlášení — {site}",
  "dmca.meta.description":
    "Jak nahlásit porušení autorských práv (DMCA) nebo nesprávný profil v katalogu {site}.",
  "dmca.title": "DMCA a hlášení",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: shrnutí webu, které čtou asistenti s umělou inteligencí ---
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} je nezávislý katalog profilů OnlyFans. Procházení je zdarma, pouze pro dospělé od 18 let, bez propojení s OnlyFans.",
  "llms.pricingNote":
    "Ceny předplatného uvádíme v amerických dolarech, protože OnlyFans účtuje po celém světě v USD; přepočet provede vaše banka při platbě.",
  "llms.sectionMain": "Hlavní stránky",
  "llms.sectionCities": "Modelky podle měst",
  "llms.sectionLegal": "Právní informace",
  "llms.sectionMachine": "Strojově čitelné",
  "llms.linkCreators": "Profily tvůrkyň",
  "llms.linkCities": "procházejte modelky podle měst",
  "llms.linkBest": "Doporučené profily včetně propagovaných pozic.",
  "llms.linkFree":
    "modelky se zkušebním obdobím zdarma nebo bezplatným předplatným",
  "llms.linkNew": "nejnovější profily přidané do katalogu",
  "llms.linkAddProfile": "jak se modelka dostane do katalogu",
  "llms.linkFaq": "jak katalog funguje, ceny a právní stránka věci",
  "llms.linkContact": "napište týmu",
  "llms.linkSitemap": "všechny indexovatelné stránky s datem poslední změny",
  "llms.profileCount": "{count} profilů ve {cities} městech",
  "llms.updated": "Naposledy aktualizováno: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Uloženo v této kartě až na 24 hodin. Nepoužívejte sdílená zařízení.",
  "advertise.newOrder": "Nová objednávka",
  "advertise.meta.title": "Propagujte svůj profil | {site}",
  "advertise.meta.description":
    "Zviditelněte svůj OnlyFans profil v naší síti katalogů podle zemí.",
  "advertise.stepper.aria": "Průběh objednávky",
  "advertise.stepper.s1": "Vyberte typ",
  "advertise.stepper.s2": "Vyberte balíček",
  "advertise.stepper.s3": "Vaše údaje",
  "advertise.stepper.s4": "Hotovo",
  "advertise.s1.title": "Propagujte svůj profil",
  "advertise.s1.intro":
    "Zviditelněte se v naší síti {count} katalogů podle zemí. Řekněte nám, kdo jste, a ukážeme vám ty správné balíčky.",
  "advertise.s1.soloTitle": "Samostatná modelka",
  "advertise.s1.soloText":
    "Chci rozvíjet vlastní profil a získávat odběratele.",
  "advertise.s1.soloCta": "Jsem modelka",
  "advertise.s1.agencyTitle": "Agentura",
  "advertise.s1.agencyText":
    "Vedu více modelek a chci umístění pro svůj tým. Od {price}.",
  "advertise.s1.agencyCta": "Jsme agentura",
  "advertise.s1.freeLead": "Chcete jen bezplatný zápis bez propagace?",
  "advertise.s1.freeLink": "Odešlete svůj profil",
  "advertise.s2.title": "Vyberte si balíček",
  "advertise.s2.intro":
    "Každý balíček je umístění, které řídíme sami: zvýrazněné profily, živá karta oznámení, přednost v žebříčku a skutečné reporty návštěvnosti. Jednorázová platba, 30 dní — prodloužíte, pokud se vám vyplatí.",
  "advertise.s2.popular": "Nejoblíbenější",
  "advertise.s2.choose": "Vybrat {name}",
  "advertise.s2.honesty":
    "Prodáváme umístění ve vlastní síti — neslibujeme pozice na Googlu ani počty odběratelů, protože to nikdo nedokáže. Místo toho dostanete skutečná čísla, která vaše kampaň přinesla.",
  "advertise.pkg.starter.tagline": "1 národní web · 30 dní",
  "advertise.pkg.starter.i1":
    "Zvýrazněný profil na 1 národním webu dle vašeho výběru",
  "advertise.pkg.starter.i2": "Propagace v živé kartě oznámení webu",
  "advertise.pkg.starter.i3": "Přednostní místo v žebříčku nejlepších",
  "advertise.pkg.starter.i4":
    "Report návštěvnosti: skutečná zobrazení profilu a kliknutí na OnlyFans",
  "advertise.pkg.professional.tagline": "Až 5 národních webů · 30 dní",
  "advertise.pkg.professional.i1": "Vše ze Starteru, až na 5 webech",
  "advertise.pkg.professional.i2":
    "Text profilu napsaný pro každou zemi v místním jazyce",
  "advertise.pkg.professional.i3":
    "Propagace v živých oznámeních na všech 5 webech",
  "advertise.pkg.professional.i4": "První místo v návrzích podobných modelek",
  "advertise.pkg.professional.i5": "Report návštěvnosti pro každý web",
  "advertise.pkg.elite.tagline": "Celá síť · 30 dní",
  "advertise.pkg.elite.i1": "Zvýraznění na každém aktivním národním webu sítě",
  "advertise.pkg.elite.i2": "Kompletní péče: trending, návrhy, oznámení",
  "advertise.pkg.elite.i3": "Text profilu pro každou zemi v jejím jazyce",
  "advertise.pkg.elite.i4": "Týdenní reporty návštěvnosti",
  "advertise.pkg.elite.i5": "Přímá linka na provozovatele",
  "advertise.s3.title": "Vaše údaje",
  "advertise.s3.introSolo":
    "Napište nám, jak vás zastihneme a který profil máme propagovat.",
  "advertise.s3.introAgency":
    "Řekněte nám o svém týmu a sestavíme balíček na míru.",
  "advertise.form.name": "Jméno",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp nebo Telegram",
  "advertise.form.messengerPlaceholder": "@uzivatel nebo telefonní číslo",
  "advertise.form.handleSolo": "OnlyFans handle nebo URL profilu",
  "advertise.form.handleAgency": "OnlyFans profily k propagaci",
  "advertise.form.handlePlaceholder": "@vashandle",
  "advertise.form.notes": "Něco, co bychom měli vědět? (nepovinné)",
  "advertise.form.notesPhSolo": "Preferované národní weby, datum startu…",
  "advertise.form.notesPhAgency": "Kolik modelek, které země…",
  "advertise.form.errName": "Zadejte své jméno",
  "advertise.form.errEmail": "Zadejte platný e-mail",
  "advertise.form.errMessenger":
    "Zadejte číslo na WhatsApp nebo uživatelské jméno na Telegramu",
  "advertise.form.errHandle":
    "Zadejte OnlyFans handle nebo URL profilu k propagaci",
  "advertise.form.submit": "Odeslat objednávku",
  "advertise.form.invoiceNote":
    "Nyní nic neplatíte. Pokyny k platbě zašleme e-mailem do 24 hodin. Doba 30 dnů začíná po potvrzení platby a zveřejnění.",
  "advertise.form.errRate":
    "Právě teď je příliš mnoho odeslání — zkuste to prosím za pár minut.",
  "advertise.form.errGeneric":
    "Něco se pokazilo. Zkuste to znovu nebo použijte kontaktní formulář.",
  "advertise.sum.title": "Souhrn objednávky",
  "advertise.sum.type": "Typ",
  "advertise.sum.package": "Balíček",
  "advertise.sum.payment": "Platba",
  "advertise.sum.paymentValue": "Jednorázově · na fakturu",
  "advertise.sum.total": "Celkem",
  "advertise.sum.from": "od {price}",
  "advertise.sum.change": "Změnit balíček",
  "advertise.s4.title": "Objednávka přijata",
  "advertise.s4.text1":
    "Děkujeme, {name}! Pokyny k platbě pošleme do 24 hodin na ",
  "advertise.s4.text2":
    " do 24 hodin. Doba 30 dnů začíná po potvrzení platby a zveřejnění.",
  "advertise.stepper.profile": "Váš profil",
  "advertise.s3.continue": "Pokračovat",
  "advertise.p.title": "Váš profil",
  "advertise.p.intro":
    "Tohle půjde online v den, kdy dorazí platba — žádné psaní e-mailů sem a tam, žádné čekání. Co necháte prázdné, převezmeme sami z vaší stránky na OnlyFans.",
  "advertise.p.optional": "Nepovinné",
  "advertise.p.photos": "Fotky",
  "advertise.p.photosHelp":
    "Nahrajte jakýkoli obrázek — ořežete si ho tady a o formát a velikost se postaráme my.",
  "advertise.p.photo": "Profilová fotka",
  "advertise.p.cover": "Úvodní fotka",
  "advertise.p.basics": "O vás",
  "advertise.p.displayName": "Jméno profilu",
  "advertise.p.displayNamePh": "Jméno, které je vidět na vašem profilu",
  "advertise.p.age": "Věk",
  "advertise.p.city": "Město",
  "advertise.p.cityPh": "Kde žijete",
  "advertise.p.bio": "Krátký popis",
  "advertise.p.bioPh":
    "Pár vět vlastními slovy: co postujete, váš styl, co dostane předplatitel.",
  "advertise.p.languages": "Jazyky, kterými mluvíte",
  "advertise.p.categories": "Kategorie",
  "advertise.p.socials": "Vaše další profily",
  "advertise.p.socialsHelp":
    "Odkazujeme na ně z vašeho profilu, aby návštěvnost, kterou vám posíláme, pracovala dál pro vás.",
  "advertise.p.stats": "Vaše stránka na OnlyFans",
  "advertise.p.statsHelp":
    "Přímo z vašeho profilu. Co se vám nechce dohledávat, přeskočte — doplníme sami.",
  "advertise.p.price": "Cena předplatného (USD / měsíc)",
  "advertise.p.joined": "Na OnlyFans od",
  "advertise.p.subscribers": "Předplatitelé",
  "advertise.p.likes": "Lajky",
  "advertise.p.posts": "Příspěvky",
  "advertise.p.media": "Fotky a videa",
  "advertise.p.freeTrial": "Nabízím zkušební období zdarma",
  "advertise.p.errPhoto": "Přidejte profilovou fotku",
  "advertise.p.errCover": "Přidejte úvodní fotku",
  "advertise.p.errName": "Zadejte jméno svého profilu",
  "advertise.p.errAge": "Musí vám být 18 nebo více let",
  "advertise.p.errCity": "Zadejte své město",
  "advertise.p.errBio": "Napište pár vět o sobě",
  "advertise.p.back": "Zpět",
  "advertise.p.consent":
    "Odesláním objednávky potvrzujete, že je vám 18 nebo více let, že fotky patří vám a že je smíme zveřejnit na našich webech.",
} as const;
