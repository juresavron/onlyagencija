import type { enDirectory } from "./en.directory";

// Finnish catalog — DIRECTORY area. Identical keys to en.directory (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// {demonym} is a nominative-plural adjective ("suomalaiset") that agrees with
// "mallit", so it may sit ONLY in a nominative/accusative plural noun phrase —
// never in a case-inflected slot. {city} interpolates in the NOMINATIVE, so
// every city phrase uses the case-safe appositive construct ("kaupungissa
// {city}", "kaupungista {city}") instead of inflecting the name itself. Any
// relative clause built around these tokens must carry its own verb ("…,
// joka kokoaa {demonym} mallit"), never a verbless "…, jossa {demonym} mallit".
export const fiDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Profiileja ei ole vielä julkaistu.",
  "dir.empty.launchBody": "Ehdota profiilia tai korjausta.",
  "dir.creators.metaTitle":
    "OnlyFans {country} — Sisällöntuottajien profiilit | {site}",
  "dir.creators.metaDesc":
    "Tutustu koko {site}-hakemistoon. Suodata OnlyFans {country} -profiileja nimen, kaupungin tai kategorian mukaan ja vertaa saatavilla olevia tilaushintoja.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Sisällöntuottajien profiilit",
  "dir.creators.lead": "{count} tulosta {site}-hakemistossa.",
  "dir.search.placeholder": "Hae nimellä, käyttäjänimellä tai kategorialla…",
  "dir.search.label": "Hae malleja",
  "dir.search.clear": "Tyhjennä haku",
  "dir.sort.label": "Järjestä",
  "dir.sort.popular": "Suositellut",
  "dir.sort.new": "Uusimmat",
  "dir.sort.priceAsc": "Hinta: halvimmat ensin",
  "dir.sort.priceDesc": "Hinta: kalleimmat ensin",
  "dir.sort.alpha": "Aakkosjärjestys",
  "dir.filter.city": "Kaupunki",
  "dir.filter.category": "Kategoria",
  "dir.filter.all": "Kaikki",
  "dir.filter.searchTerm": "”{q}”",
  "dir.filter.clearAll": "Tyhjennä kaikki",
  "dir.results.one": "{count} tulos",
  "dir.results.many": "{count} tulosta",
  "dir.empty.title": "Ei tuloksia",
  "dir.empty.body":
    "Kokeile toista hakusanaa, kaupunkia tai kategoriaa — tai tyhjennä kaikki suodattimet.",
  "dir.empty.reset": "Nollaa suodattimet",
  "dir.backHome": "Takaisin etusivulle",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Mallit kaupungeittain | {site}",
  "dir.cities.metaDesc":
    "Hae profiileja nimen, kategorian tai kaupungin mukaan. Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin.",
  "dir.cities.h1": "Mallit kaupungeittain",
  "dir.cities.lead": "Selaa malleja sijainnin mukaan.",
  "dir.cities.empty": "Profiileja ei ole vielä julkaistu.",
  "dir.cities.profiles": "profiilia",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profiilia kaupungille {city} palvelussa {site}. Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profiilia kaupungille {city} palvelussa {site}. Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin. Tarkista ajantasaiset tiedot sisällöntuottajan viralliselta sivulta.",
  "dir.city.sectionTitle": "Sisällöntuottajien profiilit",
  "dir.city.notFound": "Kaupunkia ei löytynyt",
  "dir.city.emptyTitle": "Profiileja ei ole vielä julkaistu.",
  "dir.city.emptyBody":
    "Profiileja ei ole vielä julkaistu. Ehdota profiilia tai korjausta.",
  "dir.city.addProfile": "Lisää profiilisi",
  "dir.city.allCities": "Katso kaikki kaupungit",
  "dir.city.meanwhileTitle": "Tutustu sillä välin näihin malleihin",
  "dir.city.allCreators": "Kaikki mallit",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin. {site}.",
  "dir.category.h1": "{category} — Sisällöntuottajien profiilit",
  "dir.category.lead": "{count} {category}-profiilia {site}-hakemistossa.",
  "dir.category.empty": "Profiileja ei ole vielä julkaistu.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Ilmainen | {site}",
  "dir.free.metaDesc":
    "Ilmainen — Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin. Tarkista ajantasaiset tiedot sisällöntuottajan viralliselta sivulta.",
  "dir.free.h1": "Ilmainen — Sisällöntuottajien profiilit",
  "dir.free.lead":
    "{count} mallia, joilla on ilmainen kokeilu tai ilmainen tilaus.",
  "dir.free.empty": "Ilmaisia profiileja ei ole tällä hetkellä listattu.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Hakemiston uusimmat lisäykset | {site}",
  "dir.new.metaDesc":
    "Hakemiston uusimmat lisäykset — {site}. Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin.",
  "dir.new.h1": "Hakemiston uusimmat lisäykset",
  "dir.new.lead": "Uusimmat lisäykset {site}-hakemistoon.",
  "dir.new.addedOn": "Lisätty {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: miten valita parhaat profiilit | {site}",
  "dir.best.metaDesc":
    "Vertaa hintoja, virallisia linkkejä ja valintaperusteita. Suositukset sisältävät myös maksettuja sijoitteluja.",
  "dir.best.h1": "OnlyFans {country}: miten valita parhaat profiilit",
  "dir.best.lead": "Valitsemamme {count} profiilia sivustolla {site}.",
  "dir.best.methodology":
    "Suositukset yhdistävät toimitukselliset valinnat, maksetut sijoitukset ja julkiset profiilitilastot.",
  "dir.best.criterion":
    "Suositukset yhdistävät toimitukselliset valinnat, maksetut sijoitukset ja julkiset profiilitilastot.",
  "dir.best.rank": "Sija {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profiilia {site}-hakemistossa.",

  // ----- Creator card -----
  "dir.card.trending": "Nostettu",
  "dir.card.free": "Ilmainen",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profiililinkki tarkistettu",
  "dir.card.viewProfile": "Katso profiili",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profiili, tilaustiedot ja linkit palvelussa {site}.",
  "profile.metaDesc.noCity":
    "{name}: profiili, tilaustiedot ja linkit palvelussa {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profiilia ei löytynyt",
  "profile.loading": "Ladataan…",
  "profile.breadcrumbAria": "Murupolku",
  "profile.free": "Ilmainen",
  "profile.perMonth": "/kk",
  "profile.cta": "Eksklusiivista sisältöä",
  "profile.cta.free": "Eksklusiivista sisältöä · Ilmainen",
  "profile.cta.withPrice": "Eksklusiivista sisältöä · {price}",
  "profile.trialLabel": "Ilmainen kokeilu",
  "profile.price.recordedNotice":
    "Ilmoitettu hinta; tarkista ajantasainen hinta ja kokeiluehdot viralliselta tililtä.",
  "profile.fact.checkedOn": "Tarkistettu {date}.",
  "profile.fact.source": "Lähde",
  "profile.subscriptionLabel": "Kuukausitilaus",
  "profile.stats.subscribers": "Tilaajat",
  "profile.stats.likes": "Tykkäykset",
  "profile.stats.posts": "Julkaisut",
  "profile.stats.media": "Media",
  "profile.stats.response": "Vastaus",
  "profile.stats.languages": "Kielet",
  "profile.stats.activeSince": "Aktiivinen alkaen",
  "profile.stats.undisclosed": "Ei ilmoitettu",
  "profile.linkSoon": "Linkki saatavilla pian",
  "profile.external": "Avautuu ulkoisella alustalla",
  "profile.share": "Jaa",
  "profile.shareProfile": "Jaa profiili",
  "profile.copied": "Kopioitu",
  "profile.linkCopied": "Linkki kopioitu",
  "profile.about": "Tietoa mallista",
  "profile.bio.fallback":
    "{name}: profiili, tilaustiedot ja linkit palvelussa {site}.",
  "profile.bio.speaks": ", puhuu {languages}",
  "profile.report": "Ilmoita profiilista",
  "profile.report.subject": "Ilmoitus profiilista: {name}",
  "profile.report.message": "Profiili: {url}",
  "profile.removal": "Pyydä poistoa",
  "profile.removal.subject": "Profiilin poistopyyntö: {name}",
  "profile.removal.confirm":
    "Olen kuvassa esiintyvä henkilö tai hänen valtuuttamansa edustaja.",
  "profile.removal.intro":
    "Vahvista henkilöllisyytesi, niin tarkistamme ja poistamme tämän listauksen. Vahvistetut pyynnöt käsitellään 48 tunnin kuluessa.",
  "profile.removal.message":
    "Pyydän tämän profiilin poistoa: {url}. Vahvistan olevani kuvassa esiintyvä henkilö tai hänen valtuuttamansa edustaja.",
  "profile.similar.discover": "Löydä",
  "profile.similar.moreFrom": "Lisää kaupungista {city}",
  "profile.similar.popular": "Suositellut",
  "profile.similar.title": "Samankaltaiset mallit",
  "profile.similar.seeAll": "Katso kaikki",
  "profile.verifiedPage": "Profiililinkki tarkistettu",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "vuodesta {year}",
  "profile.age": "{age} v",
} as const;
