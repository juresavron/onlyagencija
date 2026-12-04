import type { enDirectory } from "./en.directory";

// Dutch catalog — DIRECTORY area. Identical keys to en.directory (enforced by
// the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
//
// {demonym} is the INFLECTED adjective form ("Nederlandse"), so it may occupy
// only slots that require the -e ending: any plural ("{demonym} modellen"), or
// a singular introduced by a definite article ("het {demonym} model", "de
// {demonym} directory"). It must NEVER stand before a bare/indefinite singular
// het-word — "een {demonym} model" would need the uninflected "Nederlands",
// which this single shared token cannot supply. {city} interpolates unchanged.
export const nlDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Er zijn nog geen profielen gepubliceerd.",
  "dir.empty.launchBody": "Stel een profiel of correctie voor.",
  "dir.creators.metaTitle": "OnlyFans {country} — Creatorprofielen | {site}",
  "dir.creators.metaDesc":
    "De volledige {site}-gids: filter OnlyFans {country}-profielen op naam, stad of categorie en vergelijk beschikbare abonnementsprijzen.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Creatorprofielen",
  "dir.creators.lead": "{count} resultaten in de directory van {site}.",
  "dir.search.placeholder": "Zoek op naam, handle of categorie…",
  "dir.search.label": "Zoek modellen",
  "dir.search.clear": "Zoekopdracht wissen",
  "dir.sort.label": "Sorteren",
  "dir.sort.popular": "Aanbevolen",
  "dir.sort.new": "Nieuwste",
  "dir.sort.priceAsc": "Prijs: laagste eerst",
  "dir.sort.priceDesc": "Prijs: hoogste eerst",
  "dir.sort.alpha": "Alfabetisch",
  "dir.filter.city": "Stad",
  "dir.filter.category": "Categorie",
  "dir.filter.all": "Alle",
  "dir.filter.searchTerm": "“{q}”",
  "dir.filter.clearAll": "Alles wissen",
  "dir.results.one": "{count} resultaat",
  "dir.results.many": "{count} resultaten",
  "dir.empty.title": "Geen resultaten",
  "dir.empty.body":
    "Probeer een andere term, stad of categorie — of wis alle filters.",
  "dir.empty.reset": "Filters resetten",
  "dir.backHome": "Terug naar home",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Modellen per stad | {site}",
  "dir.cities.metaDesc":
    "Zoek profielen op naam, categorie of stad. Bekijk beschikbare beschrijvingen, prijzen en links.",
  "dir.cities.h1": "Modellen per stad",
  "dir.cities.lead": "Blader door modellen op locatie.",
  "dir.cities.empty": "Er zijn nog geen profielen gepubliceerd.",
  "dir.cities.profiles": "profielen",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profielen vermeld voor {city} op {site}. Bekijk beschikbare beschrijvingen, prijzen en links.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profielen vermeld voor {city} op {site}. Bekijk beschikbare beschrijvingen, prijzen en links. Controleer actuele gegevens op de officiële pagina van de creator.",
  "dir.city.sectionTitle": "Creatorprofielen",
  "dir.city.notFound": "Stad niet gevonden",
  "dir.city.emptyTitle": "Er zijn nog geen profielen gepubliceerd.",
  "dir.city.emptyBody":
    "Er zijn nog geen profielen gepubliceerd. Stel een profiel of correctie voor.",
  "dir.city.addProfile": "Voeg je profiel toe",
  "dir.city.allCities": "Bekijk alle steden",
  "dir.city.meanwhileTitle": "Ontdek ondertussen deze modellen",
  "dir.city.allCreators": "Alle modellen",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Bekijk beschikbare beschrijvingen, prijzen en links. {site}.",
  "dir.category.h1": "{category} — Creatorprofielen",
  "dir.category.lead":
    "{count} {category}-profielen in de directory van {site}.",
  "dir.category.empty": "Er zijn nog geen profielen gepubliceerd.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Bekijk beschikbare beschrijvingen, prijzen en links. Controleer actuele gegevens op de officiële pagina van de creator.",
  "dir.free.h1": "Gratis — Creatorprofielen",
  "dir.free.lead":
    "{count} modellen met een gratis proefperiode of gratis abonnement.",
  "dir.free.empty": "Er staan momenteel geen gratis profielen vermeld.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Nieuwste toevoegingen aan de gids | {site}",
  "dir.new.metaDesc":
    "Nieuwste toevoegingen aan de gids — {site}. Bekijk beschikbare beschrijvingen, prijzen en links.",
  "dir.new.h1": "Nieuwste toevoegingen aan de gids",
  "dir.new.lead": "De nieuwste toevoegingen aan de directory van {site}.",
  "dir.new.addedOn": "Toegevoegd op {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: zo kies je de beste profielen | {site}",
  "dir.best.metaDesc":
    "Vergelijk prijzen, officiële links en selectiecriteria om profielen te kiezen. De aanbevelingen bevatten ook betaalde plaatsingen.",
  "dir.best.h1": "OnlyFans {country}: zo kies je de beste profielen",
  "dir.best.lead": "Onze selectie van {count} profielen op {site}.",
  "dir.best.methodology":
    "Aanbevelingen combineren redactionele selectie, betaalde plaatsingen en openbare profielstatistieken.",
  "dir.best.criterion":
    "Aanbevelingen combineren redactionele selectie, betaalde plaatsingen en openbare profielstatistieken.",
  "dir.best.rank": "Plaats {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profielen in de {site}-gids.",

  // ----- Creator card -----
  "dir.card.trending": "Uitgelicht",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Profiellink gecontroleerd",
  "dir.card.viewProfile": "Bekijk profiel",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profiel, abonnementsinformatie en links op {site}.",
  "profile.metaDesc.noCity":
    "{name}: profiel, abonnementsinformatie en links op {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profiel niet gevonden",
  "profile.loading": "Laden…",
  "profile.breadcrumbAria": "Broodkruimelpad",
  "profile.free": "Gratis",
  "profile.perMonth": "/mnd",
  "profile.cta": "Exclusieve content",
  "profile.cta.free": "Exclusieve content · Gratis",
  "profile.cta.withPrice": "Exclusieve content · {price}",
  "profile.trialLabel": "Gratis proefperiode",
  "profile.price.recordedNotice":
    "Vermelde prijs; bevestig de actuele prijs en eventuele proefvoorwaarden op het officiële account.",
  "profile.fact.checkedOn": "Gecontroleerd op {date}.",
  "profile.fact.source": "Bron",
  "profile.subscriptionLabel": "Maandabonnement",
  "profile.stats.subscribers": "Abonnees",
  "profile.stats.likes": "Likes",
  "profile.stats.posts": "Posts",
  "profile.stats.media": "Media",
  "profile.stats.response": "Reactietijd",
  "profile.stats.languages": "Talen",
  "profile.stats.activeSince": "Actief sinds",
  "profile.stats.undisclosed": "Niet vermeld",
  "profile.linkSoon": "Link binnenkort beschikbaar",
  "profile.external": "Opent op een extern platform",
  "profile.share": "Delen",
  "profile.shareProfile": "Profiel delen",
  "profile.copied": "Gekopieerd",
  "profile.linkCopied": "Link gekopieerd",
  "profile.about": "Over het model",
  "profile.bio.fallback":
    "{name}: profiel, abonnementsinformatie en links op {site}.",
  "profile.bio.speaks": ", spreekt {languages}",
  "profile.report": "Profiel melden",
  "profile.report.subject": "Profiel melden: {name}",
  "profile.report.message": "Profiel: {url}",
  "profile.removal": "Verwijdering aanvragen",
  "profile.removal.subject": "Verzoek tot verwijdering van profiel: {name}",
  "profile.removal.confirm":
    "Ik ben de afgebeelde persoon of diens gemachtigde vertegenwoordiger.",
  "profile.removal.intro":
    "Bevestig je identiteit, dan beoordelen we deze vermelding en verwijderen we hem. Geverifieerde verzoeken worden binnen 48 uur afgehandeld.",
  "profile.removal.message":
    "Ik verzoek om verwijdering van dit profiel: {url}. Ik bevestig dat ik de afgebeelde persoon ben of diens gemachtigde vertegenwoordiger.",
  "profile.similar.discover": "Ontdekken",
  "profile.similar.moreFrom": "Meer uit {city}",
  "profile.similar.popular": "Aanbevolen",
  "profile.similar.title": "Vergelijkbare modellen",
  "profile.similar.seeAll": "Bekijk alle",
  "profile.verifiedPage": "Profiellink gecontroleerd",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "sinds {year}",
  "profile.age": "{age} jaar",
} as const;
