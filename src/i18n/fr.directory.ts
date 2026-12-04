import type { enDirectory } from "./en.directory";

// French catalog — DIRECTORY area. Identical keys to en.directory (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
export const frDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Aucun profil publié pour le moment.",
  "dir.empty.launchBody": "Suggérez un profil ou une correction.",
  "dir.creators.metaTitle":
    "OnlyFans {country} — Profils de créatrices | {site}",
  "dir.creators.metaDesc":
    "Le répertoire complet de {site} : filtrez les profils OnlyFans {country} par nom, ville ou catégorie et comparez les tarifs disponibles.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Profils de créatrices",
  "dir.creators.lead": "{count} résultats dans l'annuaire {site}.",
  "dir.search.placeholder": "Rechercher par nom, pseudo ou catégorie…",
  "dir.search.label": "Rechercher des créatrices",
  "dir.search.clear": "Effacer la recherche",
  "dir.sort.label": "Trier",
  "dir.sort.popular": "Recommandés",
  "dir.sort.new": "Les plus récentes",
  "dir.sort.priceAsc": "Prix : du moins cher",
  "dir.sort.priceDesc": "Prix : du plus cher",
  "dir.sort.alpha": "Ordre alphabétique",
  "dir.filter.city": "Ville",
  "dir.filter.category": "Catégorie",
  "dir.filter.all": "Toutes",
  "dir.filter.searchTerm": "« {q} »",
  "dir.filter.clearAll": "Tout effacer",
  "dir.results.one": "{count} résultat",
  "dir.results.many": "{count} résultats",
  "dir.empty.title": "Aucun résultat",
  "dir.empty.body":
    "Essayez un autre terme, une autre ville ou catégorie — ou effacez tous les filtres.",
  "dir.empty.reset": "Réinitialiser les filtres",
  "dir.backHome": "Retour à l'accueil",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Créatrices par ville | {site}",
  "dir.cities.metaDesc":
    "Recherchez des profils par nom, catégorie ou ville. Consultez les descriptions, prix et liens disponibles.",
  "dir.cities.h1": "Créatrices par ville",
  "dir.cities.lead": "Parcourez les créatrices par localisation.",
  "dir.cities.empty": "Aucun profil publié pour le moment.",
  "dir.cities.profiles": "profils",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} profils répertoriés pour {city} sur {site}. Consultez les descriptions, prix et liens disponibles.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} profils répertoriés pour {city} sur {site}. Consultez les descriptions, prix et liens disponibles. Vérifiez les informations actuelles sur la page officielle de la créatrice.",
  "dir.city.sectionTitle": "Profils de créatrices",
  "dir.city.notFound": "Ville introuvable",
  "dir.city.emptyTitle": "Aucun profil publié pour le moment.",
  "dir.city.emptyBody":
    "Aucun profil publié pour le moment. Suggérez un profil ou une correction.",
  "dir.city.addProfile": "Ajoutez votre profil",
  "dir.city.allCities": "Voir toutes les villes",
  "dir.city.meanwhileTitle": "En attendant, découvrez ces créatrices",
  "dir.city.allCreators": "Toutes les créatrices",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Consultez les descriptions, prix et liens disponibles. {site}.",
  "dir.category.h1": "{category} — Profils de créatrices",
  "dir.category.lead": "{count} profils {category} dans l'annuaire {site}.",
  "dir.category.empty": "Aucun profil publié pour le moment.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Gratuit | {site}",
  "dir.free.metaDesc":
    "Gratuit — Consultez les descriptions, prix et liens disponibles. Vérifiez les informations actuelles sur la page officielle de la créatrice.",
  "dir.free.h1": "Gratuit — Profils de créatrices",
  "dir.free.lead":
    "{count} créatrices avec essai gratuit ou abonnement gratuit.",
  "dir.free.empty": "Aucun profil gratuit actuellement répertorié.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Derniers ajouts à l’annuaire | {site}",
  "dir.new.metaDesc":
    "Derniers ajouts à l’annuaire — {site}. Consultez les descriptions, prix et liens disponibles.",
  "dir.new.h1": "Derniers ajouts à l’annuaire",
  "dir.new.lead": "Les derniers ajouts à l'annuaire {site}.",
  "dir.new.addedOn": "Ajoutée le {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country} : comment choisir les meilleurs profils | {site}",
  "dir.best.metaDesc":
    "Comparez prix, liens officiels et critères pour choisir vos profils. La sélection inclut des placements promotionnels.",
  "dir.best.h1": "OnlyFans {country} : comment choisir les meilleurs profils",
  "dir.best.lead": "Notre sélection de {count} profils sur {site}.",
  "dir.best.methodology":
    "Les recommandations combinent sélection éditoriale, placements payants et statistiques publiques des profils.",
  "dir.best.criterion":
    "Les recommandations combinent sélection éditoriale, placements payants et statistiques publiques des profils.",
  "dir.best.rank": "Rang {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} profils dans l’annuaire {site}.",

  // ----- Creator card -----
  "dir.card.trending": "À la une",
  "dir.card.free": "Gratuit",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Lien du profil vérifié",
  "dir.card.viewProfile": "Voir le profil",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name} : profil, informations d’abonnement et liens sur {site}.",
  "profile.metaDesc.noCity":
    "{name} : profil, informations d’abonnement et liens sur {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Profil introuvable",
  "profile.loading": "Chargement…",
  "profile.breadcrumbAria": "Fil d'Ariane",
  "profile.free": "Gratuit",
  "profile.perMonth": "/mois",
  "profile.cta": "Contenu exclusif",
  "profile.cta.free": "Contenu exclusif · Gratuit",
  "profile.cta.withPrice": "Contenu exclusif · {price}",
  "profile.trialLabel": "Essai gratuit",
  "profile.price.recordedNotice":
    "Prix indiqué ; confirmez le prix actuel et les conditions d’essai sur le compte officiel.",
  "profile.fact.checkedOn": "Vérifié le {date}.",
  "profile.fact.source": "Source",
  "profile.subscriptionLabel": "Abonnement mensuel",
  "profile.stats.subscribers": "Abonnés",
  "profile.stats.likes": "J'aime",
  "profile.stats.posts": "Publications",
  "profile.stats.media": "Médias",
  "profile.stats.response": "Réponse",
  "profile.stats.languages": "Langues",
  "profile.stats.activeSince": "Active depuis",
  "profile.stats.undisclosed": "Non communiqué",
  "profile.linkSoon": "Lien disponible bientôt",
  "profile.external": "S'ouvre sur une plateforme externe",
  "profile.share": "Partager",
  "profile.shareProfile": "Partager le profil",
  "profile.copied": "Copié",
  "profile.linkCopied": "Lien copié",
  "profile.about": "À propos de la créatrice",
  "profile.bio.fallback":
    "{name} : profil, informations d’abonnement et liens sur {site}.",
  "profile.bio.speaks": ", parle {languages}",
  "profile.report": "Signaler le profil",
  "profile.report.subject": "Signalement de profil : {name}",
  "profile.report.message": "Profil : {url}",
  "profile.removal": "Demander le retrait",
  "profile.removal.subject": "Demande de retrait de profil : {name}",
  "profile.removal.confirm":
    "Je suis la personne représentée ou son représentant autorisé.",
  "profile.removal.intro":
    "Confirmez votre identité et nous examinerons puis retirerons cette fiche. Les demandes vérifiées sont traitées sous 48 heures.",
  "profile.removal.message":
    "Je demande le retrait de ce profil : {url}. Je confirme être la personne représentée ou son représentant autorisé.",
  "profile.similar.discover": "Découvrir",
  "profile.similar.moreFrom": "Plus de {city}",
  "profile.similar.popular": "Recommandés",
  "profile.similar.title": "Créatrices similaires",
  "profile.similar.seeAll": "Voir tout",
  "profile.verifiedPage": "Lien du profil vérifié",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "depuis {year}",
  "profile.age": "{age} ans",
} as const;
