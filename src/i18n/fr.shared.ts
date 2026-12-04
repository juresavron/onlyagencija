import type { enShared } from "./en.shared";

// French catalog — SHARED area. Identical keys to en.shared (enforced by the
// Record type below). Country-neutral: country/city flavor lives in the tenant
// content pack, not here.
export const frShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — accueil",
  "shared.header.mainNav": "Navigation principale",
  "shared.header.mobileNav": "Navigation mobile",
  "shared.header.openMenu": "Ouvrir le menu",
  "shared.header.closeMenu": "Fermer le menu",
  "shared.addProfile": "Ajouter un profil",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans {country} — un annuaire des créatrices OnlyFans {demonym}, par ville et catégorie.",
  "shared.footer.colDirectory": "Annuaire",
  "shared.footer.linkAllCreators": "Toutes les créatrices",
  "shared.footer.linkByCity": "Créatrices par ville",
  "shared.footer.linkNew": "Nouvelles créatrices",
  "shared.footer.linkPopular": "Créatrices populaires",
  "shared.footer.colCities": "Créatrices par ville",
  "shared.footer.comingSoon": "Bientôt disponible",
  "shared.footer.colLegal": "Mentions légales",
  "shared.footer.linkTerms": "Conditions d'utilisation",
  "shared.footer.linkPrivacy": "Confidentialité",
  "shared.footer.linkDmca": "DMCA / Signalement",
  "shared.footer.copyright":
    "© {year} {site} — un annuaire indépendant. Nous ne sommes pas officiellement affiliés à la plateforme.",
  "shared.footer.backToTop": "Retour en haut",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Vérification de l'âge",
  "shared.ageGate.title": "Avez-vous 18 ans ou plus ?",
  "shared.ageGate.body1":
    "Le contenu que vous vous apprêtez à consulter est réservé à un public ",
  "shared.ageGate.bodyEmphasis": "strictement adulte",
  "shared.ageGate.body2":
    ". En continuant, vous confirmez avoir au moins 18 ans.",
  "shared.ageGate.confirm": "J'ai plus de 18 ans — continuer",
  "shared.ageGate.cancel": "Annuler",
  "shared.ageGate.remember":
    "Nous mémoriserons votre confirmation sur cet appareil.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "En direct",
  "shared.activity.openedOf": "Quelqu'un est allé sur le OnlyFans de {name}",
  "shared.activity.subscribedOne": "Quelqu'un s'est abonné à {name}",
  "shared.activity.subscribedMany":
    "{count} personnes se sont abonnées à {name}",
  "shared.activity.cta": "Abonnez-vous aussi",
  "shared.activity.eyebrowSubs": "Nouveaux abonnés",
  "shared.activity.eyebrowFeatured": "À la une",
  "shared.activity.featuredMsg": "Découvrez {name} sur OnlyFans",
  "shared.activity.ctaPrice": "S'abonner · {price}",
  "shared.activity.ctaTrial": "Essai gratuit",
  "shared.activity.ctaView": "Voir son OnlyFans",
  "shared.activity.verified": "Lien du profil vérifié",
  "shared.activity.pillAria": "Afficher la notification",
  "shared.activity.justNow": "Maintenant",
  "shared.activity.minAgo": "Dans la dernière heure",
  "shared.activity.hoursAgo": "Il y a quelques heures",
  "shared.activity.dismiss": "Masquer les notifications",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Nom / pseudonyme",
  "shared.submit.form.namePlaceholder": "Marie D.",
  "shared.submit.form.handle": "@ pseudo",
  "shared.submit.form.handlePlaceholder": "@marieonlyfans",
  "shared.submit.form.instagram": "Instagram (facultatif)",
  "shared.submit.form.instagramPlaceholder": "@marieinstagram",
  "shared.submit.form.tiktok": "TikTok (facultatif)",
  "shared.submit.form.tiktokPlaceholder": "@marietiktok",
  "shared.submit.form.email": "E-mail",
  "shared.submit.form.emailPlaceholder": "vous@email.com",
  "shared.submit.form.messenger": "WhatsApp ou Telegram",
  "shared.submit.form.messengerPlaceholder": "@pseudo ou numéro de téléphone",
  "shared.submit.form.city": "Ville",
  "shared.submit.form.cityPlaceholder": "Votre ville",
  "shared.submit.form.about": "À propos de vous / de vos contenus",
  "shared.submit.form.aboutPlaceholder":
    "Une brève description de votre profil et de vos contenus…",
  "shared.submit.validation.nameMin":
    "Le nom doit contenir au moins 2 caractères",
  "shared.submit.validation.handle": "Saisissez votre pseudo",
  "shared.submit.validation.email": "Adresse e-mail invalide",
  "shared.submit.validation.messenger":
    "Indiquez un numéro WhatsApp ou un identifiant Telegram",
  "shared.messenger.private":
    "Sert uniquement à te contacter — jamais affiché sur le site.",
  "shared.submit.validation.messageMin":
    "Le message doit contenir au moins 10 caractères",
  "shared.submit.subject": "Ajout de profil : @{handle}",
  "shared.submit.bodyHandle": "Pseudo de la créatrice",
  "shared.submit.bodyCity": "Ville",
  "shared.submit.error":
    "Une erreur s'est produite lors de l'envoi. Veuillez réessayer.",
  "shared.submit.success.title": "Merci pour votre profil !",
  "shared.submit.success.text":
    "Nous examinerons votre profil et vous recontacterons dès que possible.",
  "shared.submit.success.again": "Envoyer un autre profil",
  "shared.submit.sending": "Envoi en cours…",
  "shared.submit.send": "Envoyer le profil",
  "shared.submit.consent":
    "En envoyant ce formulaire, vous acceptez que nous vous contactions à l'adresse e-mail indiquée.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Nous vous répondrons à {email} ou sur le WhatsApp ou Telegram indiqué.",
  "shared.reply.spam":
    "Pensez à vérifier vos spams — notre réponse s'y glisse parfois.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Sélectionner…",
  "shared.multiSelect.searchPlaceholder": "Rechercher…",
  "shared.multiSelect.loading": "Chargement…",
  "shared.multiSelect.noOptions": "Aucune option.",
  "shared.multiSelect.noResults": "Aucun résultat.",
  "shared.multiSelect.removeAria": "Retirer {label}",
  "shared.multiSelect.emptyHint": "Aucune option saisie pour le moment.",
  "shared.multiSelect.manageList": "Gérer la liste",

  // ----- Image upload -----
  "shared.upload.notImage": "Le fichier doit être une image",
  "shared.upload.reloadFailed":
    "Impossible de recharger l'image pour le recadrage (CORS).",
  "shared.upload.notSignedIn":
    "Vous n'êtes pas connecté — connectez-vous en tant qu'administrateur.",
  "shared.upload.noPermission":
    "Vous n'avez pas l'autorisation d'envoyer un fichier. Vérifiez que votre compte est administrateur.",
  "shared.upload.genericError": "Échec de l'envoi",
  "shared.upload.removeImage": "Retirer l'image",
  "shared.upload.dropFile": "Déposez le fichier…",
  "shared.upload.dragOrUpload": "Glissez-déposez ou téléversez",
  "shared.upload.uploading": "Envoi en cours…",
  "shared.upload.replaceImage": "Remplacer l'image",
  "shared.upload.uploadImage": "Téléverser une image",
  "shared.upload.editCrop": "Modifier le recadrage",
  "shared.upload.hint":
    "Ouvre l'éditeur de recadrage — vous voyez exactement ce qui sera affiché. Enregistré au format WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Photo de profil (4:5)",
  "shared.cropper.presetCover": "Image de couverture (8:3)",
  "shared.cropper.loadError": "Impossible de charger l'image (CORS ?)",
  "shared.cropper.canvasError": "Canvas non disponible",
  "shared.cropper.encodeError": "Échec de l'encodage WebP",
  "shared.cropper.title": "Recadrer l'image",
  "shared.cropper.subtitle": "{preset} — sortie {w}×{h} WebP",
  "shared.cropper.close": "Fermer",
  "shared.dialog.close": "Fermer",
  "shared.skipToContent": "Aller au contenu",
  "shared.cropper.zoom": "Zoom",
  "shared.cropper.reset": "Réinitialiser",
  "shared.cropper.dragHint":
    "Faites glisser l'image pour la déplacer ; utilisez la molette ou le curseur pour zoomer.",
  "shared.cropper.preview": "Aperçu",
  "shared.cropper.previewCard": "Carte dans la liste",
  "shared.cropper.previewAvatar": "Avatar sur le profil",
  "shared.cropper.previewMobileHero": "Bannière mobile",
  "shared.cropper.previewDesktopHero": "Bannière bureau",
  "shared.cropper.cancel": "Annuler",
  "shared.cropper.saving": "Enregistrement…",
  "shared.cropper.save": "Enregistrer le recadrage",
  "shared.cropper.error": "Erreur",

  // ----- Root 404 -----
  "shared.notFound.title": "Page introuvable",
  "shared.notFound.text":
    "La page que vous recherchez n'existe pas ou a été déplacée. Cherchez dans l'annuaire ou continuez à explorer ci-dessous.",
  "shared.notFound.searchPlaceholder": "Rechercher des créatrices…",
  "shared.notFound.searchAria": "Rechercher des créatrices",
  "shared.notFound.search": "Rechercher",
  "shared.notFound.allCreators": "Toutes les créatrices",

  // ----- Root error screen -----
  "shared.error.title": "Échec du chargement de la page",
  "shared.error.text":
    "Une erreur s'est produite. Réessayez ou revenez à l'accueil.",
  "shared.error.retry": "Réessayer",
  "shared.error.backHome": "Retour à l'accueil",
} as const;
