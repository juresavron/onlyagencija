import type { enDirectory } from "./en.directory";

// Czech catalog — DIRECTORY area. Identical keys to en.directory (enforced by
// the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here. Tenant-injected {country} (nominative) appears
// ONLY in the frozen apposition "OnlyFans {country}". {demonym} is a preposed
// feminine plural adjective (e.g. "české") used before "modelky" ONLY in
// nominative/accusative plural slots. City names interpolate in the nominative,
// so phrases needing a preposition use the case-safe "z města {city}" construct.
// In singular per-creator slots (card alt, profile meta) the demonym cannot
// agree with the singular "modelka", so it is dropped there.
//
// NUMBERS: Czech has a PAUCAL form for counts of 2–4 ("2 výsledky") that a
// binary one/many split cannot express, and the catalog cannot pluralize at
// runtime. The results counter therefore keeps the number OUT of a
// counted-noun phrase and uses a label construction ("Počet výsledků:
// {count}"), where the noun is fixed by the label rather than by the number
// and so reads correctly for every value. The remaining {count} slots
// (dir.creators.lead, dir.category.lead, dir.free.lead, dir.best.lead,
// dir.updatedLine, dir.city.metaDesc) still front a genitive-plural counted
// noun and are exact only for counts of 5+; move them to the same label shape
// when revised.
export const csDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Zatím nebyly zveřejněny žádné profily.",
  "dir.empty.launchBody": "Navrhněte profil nebo opravu.",
  "dir.creators.metaTitle": "OnlyFans {country} — Profily tvůrkyň | {site}",
  "dir.creators.metaDesc":
    "Celý katalog {site}: filtrujte profily OnlyFans {country} podle jména, města nebo kategorie a porovnejte dostupné ceny předplatného.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Profily tvůrkyň",
  "dir.creators.lead": "{count} výsledků v katalogu {site}.",
  "dir.search.placeholder": "Hledat podle jména, přezdívky nebo kategorie…",
  "dir.search.label": "Hledat modelky",
  "dir.search.clear": "Vymazat hledání",
  "dir.sort.label": "Řadit",
  "dir.sort.popular": "Doporučené",
  "dir.sort.new": "Nejnovější",
  "dir.sort.priceAsc": "Cena: od nejnižší",
  "dir.sort.priceDesc": "Cena: od nejvyšší",
  "dir.sort.alpha": "Abecedně",
  "dir.filter.city": "Město",
  "dir.filter.category": "Kategorie",
  "dir.filter.all": "Vše",
  "dir.filter.searchTerm": "„{q}“",
  "dir.filter.clearAll": "Vymazat vše",
  "dir.results.one": "Počet výsledků: {count}",
  "dir.results.many": "Počet výsledků: {count}",
  "dir.empty.title": "Žádné výsledky",
  "dir.empty.body":
    "Zkuste jiný výraz, město nebo kategorii — nebo vymažte všechny filtry.",
  "dir.empty.reset": "Obnovit filtry",
  "dir.backHome": "Zpět na úvod",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Modelky podle měst | {site}",
  "dir.cities.metaDesc":
    "Hledejte profily podle jména, kategorie nebo města. Prohlédněte si dostupné popisy, ceny a odkazy.",
  "dir.cities.h1": "Modelky podle měst",
  "dir.cities.lead": "Procházejte modelky podle lokality.",
  "dir.cities.empty": "Zatím nebyly zveřejněny žádné profily.",
  "dir.cities.profiles": "profilů",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profilů pro město {city} na {site}. Prohlédněte si dostupné popisy, ceny a odkazy.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profilů pro město {city} na {site}. Prohlédněte si dostupné popisy, ceny a odkazy. Aktuální údaje ověřte na oficiální stránce tvůrkyně.",
  "dir.city.sectionTitle": "Profily tvůrkyň",
  "dir.city.notFound": "Město nenalezeno",
  "dir.city.emptyTitle": "Zatím nebyly zveřejněny žádné profily.",
  "dir.city.emptyBody":
    "Zatím nebyly zveřejněny žádné profily. Navrhněte profil nebo opravu.",
  "dir.city.addProfile": "Přidejte svůj profil",
  "dir.city.allCities": "Zobrazit všechna města",
  "dir.city.meanwhileTitle": "Mezitím objevte tyto modelky",
  "dir.city.allCreators": "Všechny modelky",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Prohlédněte si dostupné popisy, ceny a odkazy. {site}.",
  "dir.category.h1": "{category} — Profily tvůrkyň",
  "dir.category.lead":
    "{count} profilů v kategorii {category} v katalogu {site}.",
  "dir.category.empty": "Zatím nebyly zveřejněny žádné profily.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Zdarma | {site}",
  "dir.free.metaDesc":
    "Zdarma — Prohlédněte si dostupné popisy, ceny a odkazy. Aktuální údaje ověřte na oficiální stránce tvůrkyně.",
  "dir.free.h1": "Zdarma — Profily tvůrkyň",
  "dir.free.lead":
    "{count} modelek se zkušebním obdobím zdarma nebo bezplatným předplatným.",
  "dir.free.empty": "Aktuálně nejsou uvedeny žádné bezplatné profily.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Nejnovější přírůstky v katalogu | {site}",
  "dir.new.metaDesc":
    "Nejnovější přírůstky v katalogu — {site}. Prohlédněte si dostupné popisy, ceny a odkazy.",
  "dir.new.h1": "Nejnovější přírůstky v katalogu",
  "dir.new.lead": "Nejnovější přírůstky v katalogu {site}.",
  "dir.new.addedOn": "Přidáno {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: jak vybrat nejlepší profily | {site}",
  "dir.best.metaDesc":
    "Porovnej ceny, oficiální odkazy a kritéria výběru profilů. Doporučení zahrnují také propagované pozice.",
  "dir.best.h1": "OnlyFans {country}: jak vybrat nejlepší profily",
  "dir.best.lead": "Náš výběr {count} profilů na {site}.",
  "dir.best.methodology":
    "Doporučení kombinují redakční výběr, placené pozice a veřejné statistiky profilů.",
  "dir.best.criterion":
    "Doporučení kombinují redakční výběr, placené pozice a veřejné statistiky profilů.",
  "dir.best.rank": "Pořadí {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profilů v katalogu {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Vybrané",
  "dir.card.free": "Zdarma",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Odkaz na profil zkontrolován",
  "dir.card.viewProfile": "Zobrazit profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profil, informace o předplatném a odkazy na {site}.",
  "profile.metaDesc.noCity":
    "{name}: profil, informace o předplatném a odkazy na {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profil nenalezen",
  "profile.loading": "Načítání…",
  "profile.breadcrumbAria": "Drobečková navigace",
  "profile.free": "Zdarma",
  "profile.perMonth": "/měs.",
  "profile.cta": "Exkluzivní obsah",
  "profile.cta.free": "Exkluzivní obsah · Zdarma",
  "profile.cta.withPrice": "Exkluzivní obsah · {price}",
  "profile.trialLabel": "Zkušební období zdarma",
  "profile.price.recordedNotice":
    "Uvedená cena; ověřte aktuální cenu a podmínky zkušebního období na oficiálním účtu.",
  "profile.fact.checkedOn": "Zkontrolováno {date}.",
  "profile.fact.source": "Zdroj",
  "profile.subscriptionLabel": "Měsíční předplatné",
  "profile.stats.subscribers": "Odběratelé",
  "profile.stats.likes": "To se mi líbí",
  "profile.stats.posts": "Příspěvky",
  "profile.stats.media": "Média",
  "profile.stats.response": "Odpověď",
  "profile.stats.languages": "Jazyky",
  "profile.stats.activeSince": "Aktivní od",
  "profile.stats.undisclosed": "Neuvedeno",
  "profile.linkSoon": "Odkaz bude brzy dostupný",
  "profile.external": "Otevře se na externí platformě",
  "profile.share": "Sdílet",
  "profile.shareProfile": "Sdílet profil",
  "profile.copied": "Zkopírováno",
  "profile.linkCopied": "Odkaz zkopírován",
  "profile.about": "O modelce",
  "profile.bio.fallback":
    "{name}: profil, informace o předplatném a odkazy na {site}.",
  "profile.bio.speaks": ", mluví {languages}",
  "profile.report": "Nahlásit profil",
  "profile.report.subject": "Nahlášení profilu: {name}",
  "profile.report.message": "Profil: {url}",
  "profile.removal": "Požádat o odstranění",
  "profile.removal.subject": "Žádost o odstranění profilu: {name}",
  "profile.removal.confirm":
    "Jsem osoba zobrazená na profilu nebo její oprávněný zástupce.",
  "profile.removal.intro":
    "Potvrďte svou totožnost a my záznam prověříme a odstraníme. Ověřené žádosti vyřizujeme do 48 hodin.",
  "profile.removal.message":
    "Žádám o odstranění tohoto profilu: {url}. Potvrzuji, že jsem osoba zobrazená na profilu nebo její oprávněný zástupce.",
  "profile.similar.discover": "Objevit",
  "profile.similar.moreFrom": "Více z města {city}",
  "profile.similar.popular": "Doporučené",
  "profile.similar.title": "Podobné modelky",
  "profile.similar.seeAll": "Zobrazit vše",
  "profile.verifiedPage": "Odkaz na profil zkontrolován",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "od {year}",
  "profile.age": "{age} let",
} as const;
