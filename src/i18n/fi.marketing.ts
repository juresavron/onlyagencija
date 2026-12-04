import type { enMarketing } from "./en.marketing";

// Finnish catalog — MARKETING area. Identical keys to en.marketing (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
export const fiMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title": "OnlyFans {country} — {demonym} OnlyFans-mallit | {site}",
  "home.meta.description":
    "OnlyFans {country} — Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin. Hae profiileja nimen, kategorian tai kaupungin mukaan.",
  "home.meta.collectionName": "OnlyFans {country} — Profiilihakemisto",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Hakemisto",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Hae profiileja nimen, kategorian tai kaupungin mukaan. Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin.",
  "home.hero.searchPlaceholder": "Nimi, käyttäjänimi tai kategoria…",
  "home.hero.searchLabel": "Hae",
  "home.hero.searchSubmit": "Hae",
  "home.hero.quickPick": "Pikavalinnat:",
  "home.hero.allCities": "kaikki kaupungit →",
  "home.stats.creators": "Mallit",
  "home.stats.cities": "Kaupungit",
  "home.stats.verified": "Vahvistetut",
  "home.stats.trending": "Nousussa",

  // ----- Homepage: sections -----
  "home.viewAll": "Näytä kaikki",
  "home.trending.eyebrow": "Suositellut",
  "home.trending.title": "Suositellut",
  "home.trending.subtitle":
    "Suositeltuja profiileja, mukana myös mainostettuja sijoituksia.",
  "home.featured.eyebrow": "Hakemisto",
  "home.featured.title": "Sisällöntuottajien profiilit",
  "home.featured.subtitle":
    "Suositeltuja profiileja, mukana myös mainostettuja sijoituksia.",
  "home.featured.empty": "Profiileja ei ole vielä julkaistu.",
  "home.featured.openDirectory": "Avaa koko hakemisto",
  "home.cities.eyebrow": "Kaupungit",
  "home.cities.title": "Kaupungeittain",
  "home.cities.subtitle":
    "Hae profiileja nimen, kategorian tai kaupungin mukaan.",
  "home.cities.allCities": "Kaikki kaupungit",
  "home.cities.cityLabel": "Kaupunki",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Miksi {site}",
  "home.why.title": "Profiilihakemisto",
  "home.why.subtitle": "Hae profiileja nimen, kategorian tai kaupungin mukaan.",
  "home.why.card1.title": "{count}+ profiilia",
  "home.why.card1.text":
    "Tutustu saatavilla oleviin kuvauksiin, hintoihin ja linkkeihin.",
  "home.why.card1.titleEmpty": "Sisällöntuottajien profiilit",
  "home.why.card2.title": "Profiilien tiedot",
  "home.why.card2.text":
    "Tarkista ajantasaiset tiedot sisällöntuottajan viralliselta sivulta.",
  "home.why.card3.title": "Lisää profiilisi",
  "home.why.card3.text": "Ehdota profiilia tai korjausta.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Lisää profiilisi",
  "home.cta.text": "Ehdota profiilia tai korjausta.",
  "home.cta.submit": "Lähetä profiili",
  "home.cta.readFaq": "Lue UKK",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Tietoa hakemistosta",
  "home.intro.title": "OnlyFans {country} — Profiilihakemisto",
  "home.intro.citiesTitle": "Selaa kaupungeittain",

  // ----- FAQ page -----
  "faq.meta.title":
    "OnlyFans {country} — Usein kysytyt kysymykset (UKK) | {site}",
  "faq.meta.description":
    "OnlyFans {country} UKK — vastaukset yleisimpiin kysymyksiin: {demonym} OnlyFans-mallit, maksut ja {site}-hakemisto.",
  "faq.eyebrow": "UKK",
  "faq.title": "Usein kysytyt kysymykset",
  "faq.lead": "Kaikki oleellinen skenestä ja {site}-hakemistosta.",
  "faq.more.question": "Onko sinulla toinen kysymys?",
  "faq.more.contact": "Ota yhteyttä",

  // ----- Contact page -----
  "contact.meta.title": "Yhteystiedot — {site}",
  "contact.meta.description":
    "Lähetä meille viesti. Yhteistyö, profiilin lisäys tai kysymys — {site}-tiimi vastaa mahdollisimman pian.",
  "contact.title": "Ota yhteyttä",
  "contact.lead":
    "Kysymys, yhteistyö vai profiilin lisäys? Lähetä viesti, niin vastaamme mahdollisimman pian.",
  "contact.success.title": "Kiitos viestistäsi!",
  "contact.success.text": "Saimme viestisi ja vastaamme mahdollisimman pian.",
  "contact.success.again": "Lähetä uusi viesti",
  "contact.form.name": "Koko nimi",
  "contact.form.namePlaceholder": "Nimesi",
  "contact.form.email": "Sähköposti",
  "contact.form.emailPlaceholder": "sinä@esimerkki.com",
  "contact.form.messenger": "WhatsApp tai Telegram",
  "contact.form.messengerPlaceholder": "@käyttäjätunnus tai puhelinnumero",
  "contact.form.subject": "Aihe (valinnainen)",
  "contact.form.subjectPlaceholder": "Yhteistyö, profiilin lisäys, kysymys…",
  "contact.form.message": "Viesti",
  "contact.form.messagePlaceholder": "Viestisi…",
  "contact.form.sending": "Lähetetään...",
  "contact.form.send": "Lähetä viesti",
  "contact.form.consent":
    "Lähettämällä viestin hyväksyt, että voimme ottaa sinuun yhteyttä antamaasi sähköpostiosoitteeseen.",
  "contact.validation.nameMin": "Nimessä on oltava vähintään 2 merkkiä",
  "contact.validation.email": "Virheellinen sähköpostiosoite",
  "contact.validation.messenger":
    "Anna WhatsApp-numero tai Telegram-käyttäjätunnus",
  "contact.validation.messageMin": "Viestissä on oltava vähintään 10 merkkiä",
  "contact.error.send": "Lähetyksessä tapahtui virhe. Yritä uudelleen.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Lisää profiilisi | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Ehdota profiilia tai korjausta. {site}.",
  "addProfile.title": "Lisää profiilisi",
  "addProfile.lead": "Ehdota profiilia tai korjausta.",
  "addProfile.breadcrumb": "Lisää profiili",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Käyttöehdot — {site}",
  "terms.meta.description":
    "{site}-hakemiston käyttöehdot. Vain aikuisille (18+).",
  "terms.title": "Käyttöehdot",
  "terms.breadcrumb": "Ehdot",
  "terms.lastUpdated": "Viimeksi päivitetty: {year}.",
  "privacy.meta.title": "Tietosuojakäytäntö — {site}",
  "privacy.meta.description":
    "{site}-hakemiston tietosuojakäytäntö — mitä tietoja keräämme ja miten käytämme niitä (GDPR).",
  "privacy.title": "Tietosuojakäytäntö",
  "privacy.breadcrumb": "Tietosuoja",
  "privacy.lead": "GDPR:n ja sovellettavan tietosuojalainsäädännön mukaisesti.",
  "dmca.meta.title": "DMCA ja ilmoitukset — {site}",
  "dmca.meta.description":
    "Näin ilmoitat tekijänoikeusrikkomuksesta (DMCA) tai virheellisestä profiilista {site}-hakemistossa.",
  "dmca.title": "DMCA ja ilmoitukset",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: sivuston tiivistelmä, jonka tekoälyavustajat lukevat -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} on riippumaton OnlyFans-profiilien hakemisto. Selaaminen on ilmaista, vain täysi-ikäisille (18+), emmekä ole sidoksissa OnlyFansiin.",
  "llms.pricingNote":
    "Tilaushinnat näytetään Yhdysvaltain dollareina, koska OnlyFans laskuttaa kaikkialla maailmassa USD-valuutassa; pankkisi tekee valuuttamuunnoksen maksun yhteydessä.",
  "llms.sectionMain": "Pääsivut",
  "llms.sectionCities": "Mallit kaupungeittain",
  "llms.sectionLegal": "Lakiasiat",
  "llms.sectionMachine": "Koneluettava",
  "llms.linkCreators": "Sisällöntuottajien profiilit",
  "llms.linkCities": "selaa malleja kaupungeittain",
  "llms.linkBest":
    "Suositeltuja profiileja, mukana myös mainostettuja sijoituksia.",
  "llms.linkFree": "mallit, joilla on ilmainen kokeilu tai ilmainen tilaus",
  "llms.linkNew": "hakemiston uusimmat profiilit",
  "llms.linkAddProfile": "näin malli pääsee hakemistoon",
  "llms.linkFaq": "miten hakemisto toimii, hinnat ja laillisuus",
  "llms.linkContact": "ota yhteyttä tiimiin",
  "llms.linkSitemap":
    "kaikki indeksoitavat sivut ja niiden viimeisimmät muokkauspäivät",
  "llms.profileCount": "{count} profiilia {cities} kaupungissa",
  "llms.updated": "Viimeksi päivitetty: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Tallennetaan tähän välilehteen enintään 24 tunniksi. Vältä yhteiskäyttöisiä laitteita.",
  "advertise.newOrder": "Uusi tilaus",
  "advertise.meta.title": "Mainosta profiiliasi | {site}",
  "advertise.meta.description":
    "Nosta OnlyFans-profiilisi esiin maakohtaisten hakemistojemme verkostossa.",
  "advertise.stepper.aria": "Tilauksen eteneminen",
  "advertise.stepper.s1": "Valitse tyyppi",
  "advertise.stepper.s2": "Valitse paketti",
  "advertise.stepper.s3": "Omat tiedot",
  "advertise.stepper.s4": "Valmis",
  "advertise.s1.title": "Mainosta profiiliasi",
  "advertise.s1.intro":
    "Nouse esiin {count} maakohtaisen hakemiston verkostossamme. Kerro, kuka olet, niin näytämme sopivat paketit.",
  "advertise.s1.soloTitle": "Itsenäinen malli",
  "advertise.s1.soloText":
    "Haluan kasvattaa omaa profiiliani ja tilaajamäärääni.",
  "advertise.s1.soloCta": "Olen malli",
  "advertise.s1.agencyTitle": "Toimisto",
  "advertise.s1.agencyText":
    "Hallinnoin useita malleja ja haluan näkyvyyttä tiimilleni. Alkaen {price}.",
  "advertise.s1.agencyCta": "Olemme toimisto",
  "advertise.s1.freeLead":
    "Haluatko vain ilmaisen listauksen ilman mainostusta?",
  "advertise.s1.freeLink": "Lähetä profiilisi",
  "advertise.s2.title": "Valitse pakettisi",
  "advertise.s2.intro":
    "Jokainen paketti on näkyvyyttä, jota hallinnoimme itse: nostetut listaukset, live-ilmoituskortti, etusija rankingissa ja aidot kävijäraportit. Kertamaksu, 30 päivän jakso — jatka, jos se toimii sinulle.",
  "advertise.s2.popular": "Suosituin",
  "advertise.s2.choose": "Valitse {name}",
  "advertise.s2.honesty":
    "Myymme näkyvyyttä omassa verkostossamme — emme lupaa Google-sijoituksia tai tilaajamääriä, koska kukaan ei voi. Sen sijaan saat kampanjasi tuottamat todelliset luvut.",
  "advertise.pkg.starter.tagline": "1 maasivusto · 30 päivää",
  "advertise.pkg.starter.i1": "Nostettu listaus 1 valitsemallasi maasivustolla",
  "advertise.pkg.starter.i2": "Mainostus sivuston live-ilmoituskortissa",
  "advertise.pkg.starter.i3": "Etusija parhaiden rankingissa",
  "advertise.pkg.starter.i4":
    "Kävijäraportti: todelliset profiilikatselut ja OnlyFans-klikkaukset",
  "advertise.pkg.professional.tagline": "Jopa 5 maasivustoa · 30 päivää",
  "advertise.pkg.professional.i1": "Kaikki Starterista, jopa 5 sivustolla",
  "advertise.pkg.professional.i2":
    "Profiiliteksti kirjoitettuna maittain, paikallisella kielellä",
  "advertise.pkg.professional.i3":
    "Live-ilmoitusmainostus kaikilla 5 sivustolla",
  "advertise.pkg.professional.i4":
    "Kärkipaikka samankaltaisten mallien suosituksissa",
  "advertise.pkg.professional.i5": "Kävijäraportti sivustoittain",
  "advertise.pkg.elite.tagline": "Koko verkosto · 30 päivää",
  "advertise.pkg.elite.i1":
    "Nostettuna verkoston jokaisella aktiivisella maasivustolla",
  "advertise.pkg.elite.i2":
    "Täysi käsittely: trending, suositukset, ilmoitukset",
  "advertise.pkg.elite.i3":
    "Profiiliteksti jokaiselle maalle sen omalla kielellä",
  "advertise.pkg.elite.i4": "Viikoittaiset kävijäraportit",
  "advertise.pkg.elite.i5": "Suora yhteys ylläpitäjään",
  "advertise.s3.title": "Omat tiedot",
  "advertise.s3.introSolo":
    "Kerro, miten tavoitamme sinut ja mitä profiilia mainostamme.",
  "advertise.s3.introAgency":
    "Kerro tiimistäsi, niin kokoamme paketin mittatilaustyönä.",
  "advertise.form.name": "Nimi",
  "advertise.form.email": "Sähköposti",
  "advertise.form.messenger": "WhatsApp tai Telegram",
  "advertise.form.messengerPlaceholder": "@käyttäjätunnus tai puhelinnumero",
  "advertise.form.handleSolo": "OnlyFans-käyttäjätunnus tai profiilin URL",
  "advertise.form.handleAgency": "Mainostettavat OnlyFans-profiilit",
  "advertise.form.handlePlaceholder": "@omahandle",
  "advertise.form.notes": "Jotain, mitä meidän pitäisi tietää? (valinnainen)",
  "advertise.form.notesPhSolo": "Toivotut maasivustot, aloituspäivä…",
  "advertise.form.notesPhAgency": "Montako mallia, mitkä maat…",
  "advertise.form.errName": "Kirjoita nimesi",
  "advertise.form.errEmail": "Kirjoita kelvollinen sähköpostiosoite",
  "advertise.form.errMessenger":
    "Anna WhatsApp-numero tai Telegram-käyttäjätunnus",
  "advertise.form.errHandle":
    "Kirjoita mainostettava OnlyFans-tunnus tai profiilin URL",
  "advertise.form.submit": "Lähetä tilaus",
  "advertise.form.invoiceNote":
    "Ei maksua nyt. Maksuohjeet lähetetään sähköpostitse 24 tunnissa. 30 päivää alkaa maksun ja julkaisun vahvistamisen jälkeen.",
  "advertise.form.errRate":
    "Liikaa lähetyksiä juuri nyt — yritä uudelleen muutaman minuutin kuluttua.",
  "advertise.form.errGeneric":
    "Jokin meni pieleen. Yritä uudelleen tai käytä yhteydenottolomaketta.",
  "advertise.sum.title": "Tilauksen yhteenveto",
  "advertise.sum.type": "Tyyppi",
  "advertise.sum.package": "Paketti",
  "advertise.sum.payment": "Maksu",
  "advertise.sum.paymentValue": "Kertamaksu · laskulla",
  "advertise.sum.total": "Yhteensä",
  "advertise.sum.from": "alk. {price}",
  "advertise.sum.change": "Vaihda pakettia",
  "advertise.s4.title": "Tilaus vastaanotettu",
  "advertise.s4.text1":
    "Kiitos, {name}! Lähetämme maksuohjeet 24 tunnin kuluessa osoitteeseen ",
  "advertise.s4.text2":
    " 24 tunnin kuluessa. 30 päivää alkaa maksun ja julkaisun vahvistamisen jälkeen.",
  "advertise.stepper.profile": "Profiilisi",
  "advertise.s3.continue": "Jatka",
  "advertise.p.title": "Profiilisi",
  "advertise.p.intro":
    "Tämä menee julki sinä päivänä, kun maksu on kirjautunut — ei sähköpostien pallottelua, ei odottelua. Mitä jätät tyhjäksi, otamme itse OnlyFans-sivultasi.",
  "advertise.p.optional": "Valinnainen",
  "advertise.p.photos": "Kuvat",
  "advertise.p.photosHelp":
    "Lataa mikä tahansa kuva — rajaat sen tässä, ja me hoidamme muodon ja koon.",
  "advertise.p.photo": "Profiilikuva",
  "advertise.p.cover": "Kansikuva",
  "advertise.p.basics": "Sinusta",
  "advertise.p.displayName": "Profiilin nimi",
  "advertise.p.displayNamePh": "Nimi, joka näkyy profiilissasi",
  "advertise.p.age": "Ikä",
  "advertise.p.city": "Kaupunki",
  "advertise.p.cityPh": "Missä asut",
  "advertise.p.bio": "Lyhyt kuvaus",
  "advertise.p.bioPh":
    "Pari lausetta omin sanoin: mitä julkaiset, tyylisi, mitä tilaaja saa.",
  "advertise.p.languages": "Kielet, joita puhut",
  "advertise.p.categories": "Kategoriat",
  "advertise.p.socials": "Muut profiilisi",
  "advertise.p.socialsHelp":
    "Linkitämme ne profiilistasi, jotta lähettämämme kävijät jatkavat sinulle.",
  "advertise.p.stats": "OnlyFans-sivusi",
  "advertise.p.statsHelp":
    "Suoraan profiilistasi. Ohita se, mitä et jaksa etsiä — täydennämme itse.",
  "advertise.p.price": "Tilaushinta (USD / kk)",
  "advertise.p.joined": "OnlyFansissa alkaen",
  "advertise.p.subscribers": "Tilaajat",
  "advertise.p.likes": "Tykkäykset",
  "advertise.p.posts": "Julkaisut",
  "advertise.p.media": "Kuvat ja videot",
  "advertise.p.freeTrial": "Tarjoan ilmaisen kokeilujakson",
  "advertise.p.errPhoto": "Lisää profiilikuva",
  "advertise.p.errCover": "Lisää kansikuva",
  "advertise.p.errName": "Kirjoita profiilisi nimi",
  "advertise.p.errAge": "Sinun on oltava vähintään 18-vuotias",
  "advertise.p.errCity": "Kirjoita kaupunkisi",
  "advertise.p.errBio": "Kirjoita pari lausetta itsestäsi",
  "advertise.p.back": "Takaisin",
  "advertise.p.consent":
    "Tilauksen lähettämällä vahvistat, että olet vähintään 18-vuotias, että kuvat ovat sinun ja että saamme julkaista ne sivustoillamme.",
} as const;
