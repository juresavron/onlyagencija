import type { enDirectory } from "./en.directory";

// Italian catalog — DIRECTORY area. Identical keys to en.directory (enforced
// by the Record type below). Machine-drafted; MUST be reviewed by a native
// speaker before launch (launch gate). Country-neutral: country/city flavor
// lives in the tenant content pack, not here.
export const itDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Nessun profilo ancora pubblicato.",
  "dir.empty.launchBody": "Suggerisci un profilo o una correzione.",
  "dir.creators.metaTitle":
    "OnlyFans {country} — Profili delle creatrici | {site}",
  "dir.creators.metaDesc":
    "Esplora l'intero elenco di {site}. Filtra i profili OnlyFans {country} per nome, città o categoria e confronta i prezzi disponibili.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Profili delle creatrici",
  "dir.creators.lead": "{count} risultati nella directory {site}.",
  "dir.search.placeholder": "Cerca per nome, handle o categoria…",
  "dir.search.label": "Cerca creatrici",
  "dir.search.clear": "Cancella la ricerca",
  "dir.sort.label": "Ordina",
  "dir.sort.popular": "Consigliati",
  "dir.sort.new": "Più recenti",
  "dir.sort.priceAsc": "Prezzo: dal più basso",
  "dir.sort.priceDesc": "Prezzo: dal più alto",
  "dir.sort.alpha": "Ordine alfabetico",
  "dir.filter.city": "Città",
  "dir.filter.category": "Categoria",
  "dir.filter.all": "Tutte",
  "dir.filter.searchTerm": "“{q}”",
  "dir.filter.clearAll": "Azzera tutto",
  "dir.results.one": "{count} risultato",
  "dir.results.many": "{count} risultati",
  "dir.empty.title": "Nessun risultato",
  "dir.empty.body":
    "Prova con un altro termine, un'altra città o categoria — oppure azzera tutti i filtri.",
  "dir.empty.reset": "Azzera i filtri",
  "dir.backHome": "Torna alla home",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Creatrici per città | {site}",
  "dir.cities.metaDesc":
    "Cerca profili per nome, categoria o città. Consulta descrizioni, prezzi e link disponibili.",
  "dir.cities.h1": "Creatrici per città",
  "dir.cities.lead": "Sfoglia le creatrici in base alla località.",
  "dir.cities.empty": "Nessun profilo ancora pubblicato.",
  "dir.cities.profiles": "profili",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profili elencati per {city} su {site}. Consulta descrizioni, prezzi e link disponibili.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profili elencati per {city} su {site}. Consulta descrizioni, prezzi e link disponibili. Verifica i dettagli attuali sulla pagina ufficiale della creatrice.",
  "dir.city.sectionTitle": "Profili delle creatrici",
  "dir.city.notFound": "Città non trovata",
  "dir.city.emptyTitle": "Nessun profilo ancora pubblicato.",
  "dir.city.emptyBody":
    "Nessun profilo ancora pubblicato. Suggerisci un profilo o una correzione.",
  "dir.city.addProfile": "Aggiungi il tuo profilo",
  "dir.city.allCities": "Vedi tutte le città",
  "dir.city.meanwhileTitle": "Nel frattempo, scopri queste creatrici",
  "dir.city.allCreators": "Tutte le creatrici",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Consulta descrizioni, prezzi e link disponibili. {site}.",
  "dir.category.h1": "{category} — Profili delle creatrici",
  "dir.category.lead": "{count} profili {category} nella directory {site}.",
  "dir.category.empty": "Nessun profilo ancora pubblicato.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratis | {site}",
  "dir.free.metaDesc":
    "Gratis — Consulta descrizioni, prezzi e link disponibili. Verifica i dettagli attuali sulla pagina ufficiale della creatrice.",
  "dir.free.h1": "Gratis — Profili delle creatrici",
  "dir.free.lead": "{count} creatrici con prova gratuita o abbonamento gratis.",
  "dir.free.empty": "Nessun profilo gratuito attualmente elencato.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Ultime aggiunte alla directory | {site}",
  "dir.new.metaDesc":
    "Ultime aggiunte alla directory — {site}. Consulta descrizioni, prezzi e link disponibili.",
  "dir.new.h1": "Ultime aggiunte alla directory",
  "dir.new.lead": "Le ultime aggiunte alla directory {site}.",
  "dir.new.addedOn": "Aggiunta il {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: come scegliere i migliori profili | {site}",
  "dir.best.metaDesc":
    "Confronta prezzi, link ufficiali e criteri per scegliere i profili. La selezione comprende anche posizionamenti promossi.",
  "dir.best.h1": "OnlyFans {country}: come scegliere i migliori profili",
  "dir.best.lead": "La nostra selezione di {count} profili su {site}.",
  "dir.best.methodology":
    "I consigli combinano selezione editoriale, posizionamenti a pagamento e statistiche pubbliche dei profili.",
  "dir.best.criterion":
    "I consigli combinano selezione editoriale, posizionamenti a pagamento e statistiche pubbliche dei profili.",
  "dir.best.rank": "Posizione {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profili nella directory {site}.",

  // ----- Creator card -----
  "dir.card.trending": "In evidenza",
  "dir.card.free": "Gratis",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Link del profilo verificato",
  "dir.card.viewProfile": "Vedi profilo",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: profilo, informazioni sull’abbonamento e link su {site}.",
  "profile.metaDesc.noCity":
    "{name}: profilo, informazioni sull’abbonamento e link su {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profilo non trovato",
  "profile.loading": "Caricamento…",
  "profile.breadcrumbAria": "Percorso di navigazione",
  "profile.free": "Gratis",
  "profile.perMonth": "/mese",
  "profile.cta": "Contenuti esclusivi",
  "profile.cta.free": "Contenuti esclusivi · Gratis",
  "profile.cta.withPrice": "Contenuti esclusivi · {price}",
  "profile.trialLabel": "Prova gratuita",
  "profile.price.recordedNotice":
    "Prezzo indicato; conferma il prezzo attuale e le condizioni di prova sull’account ufficiale.",
  "profile.fact.checkedOn": "Controllato il {date}.",
  "profile.fact.source": "Fonte",
  "profile.subscriptionLabel": "Abbonamento mensile",
  "profile.stats.subscribers": "Abbonati",
  "profile.stats.likes": "Mi piace",
  "profile.stats.posts": "Post",
  "profile.stats.media": "Media",
  "profile.stats.response": "Risposta",
  "profile.stats.languages": "Lingue",
  "profile.stats.activeSince": "Attiva dal",
  "profile.stats.undisclosed": "Non indicato",
  "profile.linkSoon": "Link disponibile a breve",
  "profile.external": "Si apre su una piattaforma esterna",
  "profile.share": "Condividi",
  "profile.shareProfile": "Condividi il profilo",
  "profile.copied": "Copiato",
  "profile.linkCopied": "Link copiato",
  "profile.about": "Chi è la creatrice",
  "profile.bio.fallback":
    "{name}: profilo, informazioni sull’abbonamento e link su {site}.",
  "profile.bio.speaks": ", parla {languages}",
  "profile.report": "Segnala profilo",
  "profile.report.subject": "Segnalazione profilo: {name}",
  "profile.report.message": "Profilo: {url}",
  "profile.removal": "Richiedi rimozione",
  "profile.removal.subject": "Richiesta di rimozione del profilo: {name}",
  "profile.removal.confirm":
    "Sono la persona ritratta o la sua rappresentante autorizzata.",
  "profile.removal.intro":
    "Conferma la tua identità e verificheremo e rimuoveremo questo profilo. Le richieste verificate vengono gestite entro 48 ore.",
  "profile.removal.message":
    "Richiedo la rimozione di questo profilo: {url}. Confermo di essere la persona ritratta o la sua rappresentante autorizzata.",
  "profile.similar.discover": "Scopri",
  "profile.similar.moreFrom": "Altre da {city}",
  "profile.similar.popular": "Consigliati",
  "profile.similar.title": "Creatrici simili",
  "profile.similar.seeAll": "Vedi tutte",
  "profile.verifiedPage": "Link del profilo verificato",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "dal {year}",
  "profile.age": "{age} anni",
} as const;
