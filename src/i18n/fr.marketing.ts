import type { enMarketing } from "./en.marketing";

// French catalog — MARKETING area. Identical keys to en.marketing (enforced
// by the Record type below). Country-neutral: country/city flavor lives in the
// tenant content pack, not here.
export const frMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans {country} — annuaire des créatrices {demonym} | {site}",
  "home.meta.description":
    "OnlyFans {country} — Consultez les descriptions, prix et liens disponibles. Recherchez des profils par nom, catégorie ou ville.",
  "home.meta.collectionName": "OnlyFans {country} — Annuaire de profils",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans {country} • Annuaire",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "{country}",
  "home.hero.subtitle":
    "Recherchez des profils par nom, catégorie ou ville. Consultez les descriptions, prix et liens disponibles.",
  "home.hero.searchPlaceholder": "Nom, pseudo ou catégorie…",
  "home.hero.searchLabel": "Rechercher",
  "home.hero.searchSubmit": "Rechercher",
  "home.hero.quickPick": "Suggestions :",
  "home.hero.allCities": "toutes les villes →",
  "home.stats.creators": "Créatrices",
  "home.stats.cities": "Villes",
  "home.stats.verified": "Vérifiées",
  "home.stats.trending": "Tendances",

  // ----- Homepage: sections -----
  "home.viewAll": "Voir tout",
  "home.trending.eyebrow": "Recommandés",
  "home.trending.title": "Recommandés",
  "home.trending.subtitle":
    "Profils recommandés, y compris des placements promotionnels.",
  "home.featured.eyebrow": "Annuaire",
  "home.featured.title": "Profils de créatrices",
  "home.featured.subtitle":
    "Profils recommandés, y compris des placements promotionnels.",
  "home.featured.empty": "Aucun profil publié pour le moment.",
  "home.featured.openDirectory": "Ouvrir l'annuaire complet",
  "home.cities.eyebrow": "Villes",
  "home.cities.title": "Par ville",
  "home.cities.subtitle": "Recherchez des profils par nom, catégorie ou ville.",
  "home.cities.allCities": "Toutes les villes",
  "home.cities.cityLabel": "Ville",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Pourquoi {site}",
  "home.why.title": "Annuaire de profils",
  "home.why.subtitle": "Recherchez des profils par nom, catégorie ou ville.",
  "home.why.card1.title": "{count}+ profils",
  "home.why.card1.text":
    "Consultez les descriptions, prix et liens disponibles.",
  "home.why.card1.titleEmpty": "Profils de créatrices",
  "home.why.card2.title": "Détails des profils",
  "home.why.card2.text":
    "Vérifiez les informations actuelles sur la page officielle de la créatrice.",
  "home.why.card3.title": "Ajoutez votre profil",
  "home.why.card3.text": "Suggérez un profil ou une correction.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Ajoutez votre profil",
  "home.cta.text": "Suggérez un profil ou une correction.",
  "home.cta.submit": "Envoyer le profil",
  "home.cta.readFaq": "Lire la FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "À propos de l'annuaire",
  "home.intro.title": "OnlyFans {country} — Annuaire de profils",
  "home.intro.citiesTitle": "Parcourir par ville",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans {country} — Questions fréquentes (FAQ) | {site}",
  "faq.meta.description":
    "FAQ OnlyFans {country} — réponses aux questions les plus fréquentes sur les créatrices OnlyFans {demonym}, les paiements et l'annuaire {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Questions fréquentes",
  "faq.lead": "Tout ce qu'il faut savoir sur la scène et l'annuaire {site}.",
  "faq.more.question": "Vous avez une autre question ?",
  "faq.more.contact": "Contactez-nous",

  // ----- Contact page -----
  "contact.meta.title": "Contact — {site}",
  "contact.meta.description":
    "Envoyez-nous un message. Collaboration, ajout de profil ou question — l'équipe {site} vous répond dès que possible.",
  "contact.title": "Contactez-nous",
  "contact.lead":
    "Une question, une collaboration ou l'ajout d'un profil ? Écrivez-nous et nous vous répondrons dès que possible.",
  "contact.success.title": "Merci pour votre message !",
  "contact.success.text":
    "Nous avons bien reçu votre message et vous répondrons dès que possible.",
  "contact.success.again": "Envoyer un autre message",
  "contact.form.name": "Nom complet",
  "contact.form.namePlaceholder": "Marie Dupont",
  "contact.form.email": "E-mail",
  "contact.form.emailPlaceholder": "vous@email.com",
  "contact.form.messenger": "WhatsApp ou Telegram",
  "contact.form.messengerPlaceholder": "@pseudo ou numéro de téléphone",
  "contact.form.subject": "Objet (facultatif)",
  "contact.form.subjectPlaceholder":
    "Collaboration, ajout de profil, question…",
  "contact.form.message": "Message",
  "contact.form.messagePlaceholder": "Votre message…",
  "contact.form.sending": "Envoi en cours...",
  "contact.form.send": "Envoyer le message",
  "contact.form.consent":
    "En envoyant ce message, vous acceptez que nous vous contactions à l'adresse e-mail indiquée.",
  "contact.validation.nameMin": "Le nom doit contenir au moins 2 caractères",
  "contact.validation.email": "Adresse e-mail invalide",
  "contact.validation.messenger":
    "Indiquez un numéro WhatsApp ou un identifiant Telegram",
  "contact.validation.messageMin":
    "Le message doit contenir au moins 10 caractères",
  "contact.error.send":
    "Une erreur s'est produite lors de l'envoi. Veuillez réessayer.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Ajoutez votre profil | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Suggérez un profil ou une correction. {site}.",
  "addProfile.title": "Ajoutez votre profil",
  "addProfile.lead": "Suggérez un profil ou une correction.",
  "addProfile.breadcrumb": "Ajouter un profil",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Conditions d'utilisation — {site}",
  "terms.meta.description":
    "Conditions d'utilisation de l'annuaire {site}. Réservé aux adultes (18+).",
  "terms.title": "Conditions d'utilisation",
  "terms.breadcrumb": "Conditions",
  "terms.lastUpdated": "Dernière mise à jour : {year}.",
  "privacy.meta.title": "Politique de confidentialité — {site}",
  "privacy.meta.description":
    "Politique de confidentialité de l'annuaire {site} — quelles données nous collectons et comment nous les utilisons (RGPD).",
  "privacy.title": "Politique de confidentialité",
  "privacy.breadcrumb": "Confidentialité",
  "privacy.lead":
    "Conformément au RGPD et à la législation applicable en matière de protection des données.",
  "dmca.meta.title": "DMCA et signalements — {site}",
  "dmca.meta.description":
    "Comment signaler une violation de droits d'auteur (DMCA) ou un profil erroné dans l'annuaire {site}.",
  "dmca.title": "DMCA et signalements",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt : le résumé du site que lisent les assistants IA -----
  "llms.title": "{site} — OnlyFans {country}",
  "llms.summary":
    "{site} est un annuaire indépendant de profils OnlyFans. Consultation gratuite, réservée aux adultes de 18 ans et plus, sans affiliation avec OnlyFans.",
  "llms.pricingNote":
    "Les prix des abonnements sont affichés en dollars américains parce qu'OnlyFans facture en USD dans le monde entier ; la conversion est effectuée par votre banque au moment du paiement.",
  "llms.sectionMain": "Pages principales",
  "llms.sectionCities": "Créatrices par ville",
  "llms.sectionLegal": "Mentions légales",
  "llms.sectionMachine": "Lisible par machine",
  "llms.linkCreators": "Profils de créatrices",
  "llms.linkCities": "parcourir les créatrices par ville",
  "llms.linkBest":
    "Profils recommandés, y compris des placements promotionnels.",
  "llms.linkFree": "les créatrices avec essai gratuit ou abonnement gratuit",
  "llms.linkNew": "les profils les plus récemment ajoutés à l'annuaire",
  "llms.linkAddProfile": "comment une créatrice est référencée",
  "llms.linkFaq": "le fonctionnement de l'annuaire, les prix et la légalité",
  "llms.linkContact": "contacter l'équipe",
  "llms.linkSitemap":
    "toutes les pages indexables avec leur date de dernière modification",
  "llms.profileCount": "{count} profils dans {cities} villes",
  "llms.updated": "Dernière mise à jour : {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Enregistré dans cet onglet pendant 24 heures maximum. Évitez les appareils partagés.",
  "advertise.newOrder": "Nouvelle commande",
  "advertise.meta.title": "Promouvoir votre profil | {site}",
  "advertise.meta.description":
    "Mettez votre profil OnlyFans en avant sur notre réseau d'annuaires par pays.",
  "advertise.stepper.aria": "Progression de la commande",
  "advertise.stepper.s1": "Choisir le type",
  "advertise.stepper.s2": "Choisir le pack",
  "advertise.stepper.s3": "Vos coordonnées",
  "advertise.stepper.s4": "Terminé",
  "advertise.s1.title": "Promouvez votre profil",
  "advertise.s1.intro":
    "Soyez mise en avant sur notre réseau de {count} annuaires par pays. Dites-nous qui vous êtes pour voir les packs adaptés.",
  "advertise.s1.soloTitle": "Créatrice indépendante",
  "advertise.s1.soloText":
    "Je veux développer mon propre profil et ma base d'abonnés.",
  "advertise.s1.soloCta": "Je suis créatrice",
  "advertise.s1.agencyTitle": "Agence",
  "advertise.s1.agencyText":
    "Je gère plusieurs créatrices et je veux de la visibilité pour mon roster. À partir de {price}.",
  "advertise.s1.agencyCta": "Je suis une agence",
  "advertise.s1.freeLead":
    "Vous voulez juste un référencement gratuit, sans promotion ?",
  "advertise.s1.freeLink": "Soumettez votre profil",
  "advertise.s2.title": "Choisissez votre pack",
  "advertise.s2.intro":
    "Chaque pack correspond à de la visibilité que nous gérons nous-mêmes : profils mis en avant, carte de notifications en direct, priorité dans le classement et rapports de trafic réels. Paiement unique, durée de 30 jours — renouvelez si ça fonctionne pour vous.",
  "advertise.s2.popular": "Le plus choisi",
  "advertise.s2.choose": "Choisir {name}",
  "advertise.s2.honesty":
    "Nous vendons de la visibilité sur notre propre réseau — nous ne promettons ni positions Google ni nombres d'abonnés, car personne ne le peut. Vous recevez en revanche les chiffres réels générés par votre campagne.",
  "advertise.pkg.starter.tagline": "1 site pays · 30 jours",
  "advertise.pkg.starter.i1":
    "Profil mis en avant sur 1 site pays de votre choix",
  "advertise.pkg.starter.i2":
    "Promotion dans la carte de notifications en direct du site",
  "advertise.pkg.starter.i3":
    "Placement prioritaire dans le classement des meilleures",
  "advertise.pkg.starter.i4":
    "Rapport de trafic : vues de profil et clics OnlyFans réels",
  "advertise.pkg.professional.tagline": "Jusqu'à 5 sites pays · 30 jours",
  "advertise.pkg.professional.i1": "Tout le pack Starter, sur jusqu'à 5 sites",
  "advertise.pkg.professional.i2":
    "Texte de profil rédigé par pays, dans la langue locale",
  "advertise.pkg.professional.i3":
    "Promotion dans les notifications en direct sur les 5 sites",
  "advertise.pkg.professional.i4":
    "En tête des suggestions de créatrices similaires",
  "advertise.pkg.professional.i5": "Rapport de trafic par site",
  "advertise.pkg.elite.tagline": "Tout le réseau · 30 jours",
  "advertise.pkg.elite.i1":
    "Mise en avant sur chaque site pays actif du réseau",
  "advertise.pkg.elite.i2":
    "Traitement complet : tendances, suggestions, notifications",
  "advertise.pkg.elite.i3": "Texte de profil pour chaque pays, dans sa langue",
  "advertise.pkg.elite.i4": "Rapports de trafic hebdomadaires",
  "advertise.pkg.elite.i5": "Ligne directe avec l'opérateur",
  "advertise.s3.title": "Vos coordonnées",
  "advertise.s3.introSolo":
    "Dites-nous comment vous joindre et quel profil promouvoir.",
  "advertise.s3.introAgency":
    "Parlez-nous de votre roster et nous composerons un pack sur mesure.",
  "advertise.form.name": "Nom",
  "advertise.form.email": "E-mail",
  "advertise.form.messenger": "WhatsApp ou Telegram",
  "advertise.form.messengerPlaceholder": "@pseudo ou numéro de téléphone",
  "advertise.form.handleSolo": "Handle OnlyFans ou URL du profil",
  "advertise.form.handleAgency": "Profils OnlyFans à promouvoir",
  "advertise.form.handlePlaceholder": "@votrehandle",
  "advertise.form.notes": "Quelque chose à nous signaler ? (facultatif)",
  "advertise.form.notesPhSolo": "Sites pays souhaités, date de début…",
  "advertise.form.notesPhAgency": "Combien de créatrices, quels pays…",
  "advertise.form.errName": "Saisissez votre nom",
  "advertise.form.errEmail": "Saisissez un e-mail valide",
  "advertise.form.errMessenger":
    "Indiquez un numéro WhatsApp ou un identifiant Telegram",
  "advertise.form.errHandle":
    "Indiquez le handle OnlyFans ou l'URL du profil à promouvoir",
  "advertise.form.submit": "Passer la commande",
  "advertise.form.invoiceNote":
    "Aucun paiement maintenant. Instructions de paiement par e-mail sous 24 heures. Les 30 jours commencent après confirmation du paiement et de la publication.",
  "advertise.form.errRate":
    "Trop de soumissions en ce moment — réessayez dans quelques minutes.",
  "advertise.form.errGeneric":
    "Une erreur s'est produite. Réessayez ou utilisez le formulaire de contact.",
  "advertise.sum.title": "Récapitulatif de commande",
  "advertise.sum.type": "Type",
  "advertise.sum.package": "Pack",
  "advertise.sum.payment": "Paiement",
  "advertise.sum.paymentValue": "Unique · sur facture",
  "advertise.sum.total": "Total",
  "advertise.sum.from": "à partir de {price}",
  "advertise.sum.change": "Changer de pack",
  "advertise.s4.title": "Commande reçue",
  "advertise.s4.text1":
    "Merci, {name} ! Nous enverrons les instructions de paiement sous 24 heures à ",
  "advertise.s4.text2":
    " sous 24 heures. Les 30 jours commencent après confirmation du paiement et de la publication.",
  "advertise.stepper.profile": "Votre profil",
  "advertise.s3.continue": "Continuer",
  "advertise.p.title": "Votre profil",
  "advertise.p.intro":
    "Voilà ce qui sera mis en ligne le jour où votre paiement est confirmé — sans échanges d'e-mails, sans attente. Ce que vous laissez vide, nous le reprenons nous-mêmes sur votre page OnlyFans.",
  "advertise.p.optional": "Facultatif",
  "advertise.p.photos": "Photos",
  "advertise.p.photosHelp":
    "Importez n'importe quelle image — vous la recadrez ici, nous nous occupons du format et de la taille.",
  "advertise.p.photo": "Photo de profil",
  "advertise.p.cover": "Photo de couverture",
  "advertise.p.basics": "À propos de vous",
  "advertise.p.displayName": "Nom du profil",
  "advertise.p.displayNamePh": "Le nom affiché sur votre profil",
  "advertise.p.age": "Âge",
  "advertise.p.city": "Ville",
  "advertise.p.cityPh": "Où vous vivez",
  "advertise.p.bio": "Courte description",
  "advertise.p.bioPh":
    "Quelques phrases avec vos mots : ce que vous publiez, votre style, ce qu'un abonné obtient.",
  "advertise.p.languages": "Langues que vous parlez",
  "advertise.p.categories": "Catégories",
  "advertise.p.socials": "Vos autres profils",
  "advertise.p.socialsHelp":
    "Liés depuis votre profil, pour que le trafic que nous envoyons continue de travailler pour vous.",
  "advertise.p.stats": "Votre page OnlyFans",
  "advertise.p.statsHelp":
    "Directement depuis votre profil. Laissez de côté ce que vous ne voulez pas chercher — nous compléterons.",
  "advertise.p.price": "Prix de l'abonnement (USD / mois)",
  "advertise.p.joined": "Sur OnlyFans depuis",
  "advertise.p.subscribers": "Abonnés",
  "advertise.p.likes": "J'aime",
  "advertise.p.posts": "Publications",
  "advertise.p.media": "Photos et vidéos",
  "advertise.p.freeTrial": "Je propose un essai gratuit",
  "advertise.p.errPhoto": "Ajoutez une photo de profil",
  "advertise.p.errCover": "Ajoutez une photo de couverture",
  "advertise.p.errName": "Indiquez le nom de votre profil",
  "advertise.p.errAge": "Vous devez avoir 18 ans ou plus",
  "advertise.p.errCity": "Indiquez votre ville",
  "advertise.p.errBio": "Écrivez quelques phrases à votre sujet",
  "advertise.p.back": "Retour",
  "advertise.p.consent":
    "En passant commande, vous confirmez avoir 18 ans ou plus, que les photos vous appartiennent et que nous pouvons les publier sur nos sites.",
} as const;
