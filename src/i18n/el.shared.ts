import type { enShared } from "./en.shared";

// Greek catalog for the SHARED area — identical keys to en.shared.ts
// (enforced by the Record type below). Machine-drafted, natural-tone Greek in
// the informal second person used across the site; MUST be reviewed by a
// native speaker before launch (launch gate).
export const elShared: Record<keyof typeof enShared, string> = {
  // ----- Header -----
  "shared.header.homeAria": "{site} — αρχική",
  "shared.header.mainNav": "Κύρια πλοήγηση",
  "shared.header.mobileNav": "Πλοήγηση κινητού",
  "shared.header.openMenu": "Άνοιγμα μενού",
  "shared.header.closeMenu": "Κλείσιμο μενού",
  "shared.addProfile": "Προσθήκη προφίλ",

  // ----- Footer -----
  "shared.footer.tagline":
    "OnlyFans Ελλάδα — κατάλογος Ελληνίδων δημιουργών OnlyFans ανά πόλη και κατηγορία.",
  "shared.footer.colDirectory": "Κατάλογος",
  "shared.footer.linkAllCreators": "Όλες οι δημιουργοί",
  "shared.footer.linkByCity": "Δημιουργοί ανά πόλη",
  "shared.footer.linkNew": "Νέες δημιουργοί",
  "shared.footer.linkPopular": "Δημοφιλείς δημιουργοί",
  "shared.footer.colCities": "Δημιουργοί ανά πόλη",
  "shared.footer.comingSoon": "Σύντομα",
  "shared.footer.colLegal": "Νομικά",
  "shared.footer.linkTerms": "Όροι χρήσης",
  "shared.footer.linkPrivacy": "Απόρρητο",
  "shared.footer.linkDmca": "DMCA / Αναφορά",
  "shared.footer.copyright":
    "© {year} {site} — ανεξάρτητος κατάλογος. Δεν συνδεόμαστε επίσημα με την πλατφόρμα.",
  "shared.footer.backToTop": "Πίσω στην κορυφή",

  // ----- Age gate -----
  "shared.ageGate.eyebrow": "Επαλήθευση ηλικίας",
  "shared.ageGate.title": "Είσαι 18 ετών ή άνω;",
  "shared.ageGate.body1": "Το περιεχόμενο που πρόκειται να δεις απευθύνεται ",
  "shared.ageGate.bodyEmphasis": "αποκλειστικά σε ενήλικες",
  "shared.ageGate.body2":
    ". Συνεχίζοντας επιβεβαιώνεις ότι είσαι τουλάχιστον 18 ετών.",
  "shared.ageGate.confirm": "Είμαι 18+ — συνέχεια",
  "shared.ageGate.cancel": "Άκυρο",
  "shared.ageGate.remember":
    "Θα θυμόμαστε την επιβεβαίωσή σου σε αυτή τη συσκευή.",

  // ----- Live activity toasts -----
  "shared.activity.eyebrow": "Ζωντανά",
  "shared.activity.openedOf": "Κάποιος πήγε στο OnlyFans της {name}",
  "shared.activity.subscribedOne": "Κάποιος έκανε συνδρομή στη {name}",
  "shared.activity.subscribedMany": "{count} άτομα έκαναν συνδρομή στη {name}",
  "shared.activity.cta": "Κάνε συνδρομή κι εσύ",
  "shared.activity.eyebrowSubs": "Νέες συνδρομές",
  "shared.activity.eyebrowFeatured": "Προτεινόμενη",
  "shared.activity.featuredMsg": "Ανακάλυψε την {name} στο OnlyFans",
  "shared.activity.ctaPrice": "Συνδρομή · {price}",
  "shared.activity.ctaTrial": "Δωρεάν δοκιμή",
  "shared.activity.ctaView": "Δες το OnlyFans της",
  "shared.activity.verified": "Ο σύνδεσμος προφίλ ελέγχθηκε",
  "shared.activity.pillAria": "Εμφάνιση ειδοποίησης",
  "shared.activity.justNow": "Τώρα",
  "shared.activity.minAgo": "Την τελευταία ώρα",
  "shared.activity.hoursAgo": "Πριν από λίγες ώρες",
  "shared.activity.dismiss": "Απόκρυψη ειδοποιήσεων",

  // ----- Profile submission form -----
  "shared.submit.form.name": "Όνομα / ψευδώνυμο",
  "shared.submit.form.namePlaceholder": "Μαρία Κ.",
  "shared.submit.form.handle": "Όνομα χρήστη (@handle)",
  "shared.submit.form.handlePlaceholder": "@mariaonlyfans",
  "shared.submit.form.instagram": "Instagram (προαιρετικό)",
  "shared.submit.form.instagramPlaceholder": "@mariainstagram",
  "shared.submit.form.tiktok": "TikTok (προαιρετικό)",
  "shared.submit.form.tiktokPlaceholder": "@mariatiktok",
  "shared.submit.form.email": "Email",
  "shared.submit.form.emailPlaceholder": "onoma@email.com",
  "shared.submit.form.messenger": "WhatsApp ή Telegram",
  "shared.submit.form.messengerPlaceholder":
    "@όνομα_χρήστη ή αριθμός τηλεφώνου",
  "shared.submit.form.city": "Πόλη",
  "shared.submit.form.cityPlaceholder": "Αθήνα",
  "shared.submit.form.about": "Σχετικά με εσένα / το περιεχόμενό σου",
  "shared.submit.form.aboutPlaceholder":
    "Σύντομη περιγραφή του προφίλ και του περιεχομένου σου…",
  "shared.submit.validation.nameMin":
    "Το όνομα πρέπει να έχει τουλάχιστον 2 χαρακτήρες",
  "shared.submit.validation.handle": "Συμπλήρωσε το handle σου",
  "shared.submit.validation.email": "Μη έγκυρη διεύθυνση email",
  "shared.submit.validation.messenger":
    "Συμπληρώστε έναν αριθμό WhatsApp ή ένα όνομα χρήστη Telegram",
  "shared.messenger.private":
    "Το χρησιμοποιούμε μόνο για να επικοινωνήσουμε μαζί σου — δεν εμφανίζεται ποτέ στον ιστότοπο.",
  "shared.submit.validation.messageMin":
    "Το μήνυμα πρέπει να έχει τουλάχιστον 10 χαρακτήρες",
  "shared.submit.subject": "Υποβολή προφίλ: @{handle}",
  "shared.submit.bodyHandle": "Handle δημιουργού",
  "shared.submit.bodyCity": "Πόλη",
  "shared.submit.error": "Σφάλμα κατά την αποστολή. Δοκίμασε ξανά.",
  "shared.submit.success.title": "Ευχαριστούμε για την υποβολή!",
  "shared.submit.success.text":
    "Θα ελέγξουμε το προφίλ σου και θα επικοινωνήσουμε μαζί σου το συντομότερο δυνατό.",
  "shared.submit.success.again": "Στείλε άλλη μία υποβολή",
  "shared.submit.sending": "Αποστολή…",
  "shared.submit.send": "Αποστολή υποβολής",
  "shared.submit.consent":
    "Με την υποβολή αποδέχεσαι να επικοινωνήσουμε μαζί σου στο email που δήλωσες.",

  // ----- After a public form is sent -----
  // <ReplyNotice /> renders both lines on the contact and profile-submission
  // success screens; the /advertise order step, which prints the address
  // itself, closes with the spam line alone. Every form that shows these
  // collects BOTH an e-mail and a WhatsApp/Telegram, so naming two channels
  // is a statement of fact, not a hedge.
  "shared.reply.channel":
    "Θα σου απαντήσουμε στο {email} ή στο WhatsApp ή Telegram που μας έδωσες.",
  "shared.reply.spam":
    "Δες και τον φάκελο ανεπιθύμητων (spam) — εκεί καταλήγει μερικές φορές η απάντησή μας.",

  // ----- MultiSelect control -----
  "shared.multiSelect.placeholder": "Επίλεξε…",
  "shared.multiSelect.searchPlaceholder": "Αναζήτηση…",
  "shared.multiSelect.loading": "Φόρτωση…",
  "shared.multiSelect.noOptions": "Δεν υπάρχουν επιλογές.",
  "shared.multiSelect.noResults": "Κανένα αποτέλεσμα.",
  "shared.multiSelect.removeAria": "Αφαίρεση {label}",
  "shared.multiSelect.emptyHint": "Δεν έχουν καταχωρηθεί επιλογές.",
  "shared.multiSelect.manageList": "Διαχείριση λίστας",

  // ----- Image upload -----
  "shared.upload.notImage": "Το αρχείο πρέπει να είναι εικόνα",
  "shared.upload.reloadFailed":
    "Η εικόνα δεν μπόρεσε να ξαναφορτωθεί για περικοπή (CORS).",
  "shared.upload.notSignedIn": "Δεν έχεις συνδεθεί — συνδέσου ως διαχειριστής.",
  "shared.upload.noPermission":
    "Δεν έχεις δικαίωμα μεταφόρτωσης. Βεβαιώσου ότι ο λογαριασμός σου είναι διαχειριστής.",
  "shared.upload.genericError": "Σφάλμα κατά τη μεταφόρτωση",
  "shared.upload.removeImage": "Αφαίρεση εικόνας",
  "shared.upload.dropFile": "Άφησε το αρχείο…",
  "shared.upload.dragOrUpload": "Σύρε ή μεταφόρτωσε",
  "shared.upload.uploading": "Μεταφόρτωση…",
  "shared.upload.replaceImage": "Αντικατάσταση εικόνας",
  "shared.upload.uploadImage": "Μεταφόρτωση εικόνας",
  "shared.upload.editCrop": "Επεξεργασία περικοπής",
  "shared.upload.hint":
    "Ανοίγει τον επεξεργαστή περικοπής — βλέπεις ακριβώς τι θα εμφανίζεται. Αποθηκεύεται ως WebP.",

  // ----- Image cropper -----
  "shared.cropper.presetProfile": "Φωτογραφία προφίλ (4:5)",
  "shared.cropper.presetCover": "Εικόνα εξωφύλλου (8:3)",
  "shared.cropper.loadError": "Η εικόνα δεν μπορεί να φορτωθεί (CORS;)",
  "shared.cropper.canvasError": "Το canvas δεν είναι διαθέσιμο",
  "shared.cropper.encodeError": "Η κωδικοποίηση WebP απέτυχε",
  "shared.cropper.title": "Περικοπή εικόνας",
  "shared.cropper.subtitle": "{preset} — έξοδος {w}×{h} WebP",
  "shared.cropper.close": "Κλείσιμο",
  "shared.dialog.close": "Κλείσιμο",
  "shared.skipToContent": "Μετάβαση στο περιεχόμενο",
  "shared.cropper.zoom": "Ζουμ",
  "shared.cropper.reset": "Επαναφορά",
  "shared.cropper.dragHint":
    "Σύρε την εικόνα για μετακίνηση, κάνε κύλιση ή χρησιμοποίησε το ρυθμιστικό για ζουμ.",
  "shared.cropper.preview": "Προεπισκόπηση",
  "shared.cropper.previewCard": "Κάρτα στη λίστα",
  "shared.cropper.previewAvatar": "Άβαταρ στο προφίλ",
  "shared.cropper.previewMobileHero": "Hero σε κινητό",
  "shared.cropper.previewDesktopHero": "Hero σε υπολογιστή",
  "shared.cropper.cancel": "Άκυρο",
  "shared.cropper.saving": "Αποθήκευση…",
  "shared.cropper.save": "Αποθήκευση περικοπής",
  "shared.cropper.error": "Σφάλμα",

  // ----- Root 404 -----
  "shared.notFound.title": "Η σελίδα δεν βρέθηκε",
  "shared.notFound.text":
    "Η σελίδα που ψάχνεις δεν υπάρχει ή έχει μετακινηθεί. Αναζήτησε στον κατάλογο ή συνέχισε την εξερεύνηση παρακάτω.",
  "shared.notFound.searchPlaceholder": "Αναζήτηση δημιουργών…",
  "shared.notFound.searchAria": "Αναζήτηση δημιουργών",
  "shared.notFound.search": "Αναζήτηση",
  "shared.notFound.allCreators": "Όλες οι δημιουργοί",

  // ----- Root error screen -----
  "shared.error.title": "Η σελίδα δεν φορτώθηκε",
  "shared.error.text":
    "Παρουσιάστηκε σφάλμα. Δοκίμασε ξανά ή γύρνα στην αρχική σελίδα.",
  "shared.error.retry": "Δοκίμασε ξανά",
  "shared.error.backHome": "Πίσω στην αρχική",
};
