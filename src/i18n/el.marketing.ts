import type { enMarketing } from "./en.marketing";

// Greek translations for the MARKETING area — identical keys to en.marketing
// (enforced by the Record type below). Machine-drafted; MUST be reviewed by a
// native speaker before launch (launch gate).
export const elMarketing: Record<keyof typeof enMarketing, string> = {
  // ----- Homepage: meta -----
  "home.meta.title":
    "OnlyFans Ελλάδα — Κατάλογος Ελληνίδων δημιουργών | {site}",
  "home.meta.description":
    "OnlyFans {country} — Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους. Αναζήτησε προφίλ με όνομα, κατηγορία ή πόλη.",
  "home.meta.collectionName": "OnlyFans {country} — Κατάλογος προφίλ",

  // ----- Homepage: hero -----
  "home.hero.badge": "OnlyFans Ελλάδα • Κατάλογος",
  "home.hero.titlePrefix": "OnlyFans",
  "home.hero.titleAccent": "Ελλάδα",
  "home.hero.subtitle":
    "Αναζήτησε προφίλ με όνομα, κατηγορία ή πόλη. Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους.",
  "home.hero.searchPlaceholder": "Όνομα, handle ή κατηγορία…",
  "home.hero.searchLabel": "Αναζήτηση",
  "home.hero.searchSubmit": "Αναζήτηση",
  "home.hero.quickPick": "Γρήγορη επιλογή:",
  "home.hero.allCities": "όλες οι πόλεις →",
  "home.stats.creators": "Δημιουργοί",
  "home.stats.cities": "Πόλεις",
  "home.stats.verified": "Επαληθευμένα",
  "home.stats.trending": "Δημοφιλή",

  // ----- Homepage: sections -----
  "home.viewAll": "Δες όλα",
  "home.trending.eyebrow": "Προτεινόμενα",
  "home.trending.title": "Προτεινόμενα",
  "home.trending.subtitle":
    "Προτεινόμενα προφίλ, συμπεριλαμβανομένων προωθημένων θέσεων.",
  "home.featured.eyebrow": "Κατάλογος",
  "home.featured.title": "Προφίλ δημιουργών",
  "home.featured.subtitle":
    "Προτεινόμενα προφίλ, συμπεριλαμβανομένων προωθημένων θέσεων.",
  "home.featured.empty": "Δεν έχουν καταχωριστεί ακόμη προφίλ.",
  "home.featured.openDirectory": "Άνοιξε ολόκληρο τον κατάλογο",
  "home.cities.eyebrow": "Πόλεις",
  "home.cities.title": "Ανά πόλη",
  "home.cities.subtitle": "Αναζήτησε προφίλ με όνομα, κατηγορία ή πόλη.",
  "home.cities.allCities": "Όλες οι πόλεις",
  "home.cities.cityLabel": "Πόλη",

  // ----- Homepage: why -----
  "home.why.eyebrow": "Γιατί {site}",
  "home.why.title": "Κατάλογος προφίλ",
  "home.why.subtitle": "Αναζήτησε προφίλ με όνομα, κατηγορία ή πόλη.",
  "home.why.card1.title": "{count}+ προφίλ",
  "home.why.card1.text": "Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους.",
  "home.why.card1.titleEmpty": "Προφίλ δημιουργών",
  "home.why.card2.title": "Στοιχεία προφίλ",
  "home.why.card2.text":
    "Έλεγξε τα τρέχοντα στοιχεία στην επίσημη σελίδα της δημιουργού.",
  "home.why.card3.title": "Πρόσθεσε το προφίλ σου",
  "home.why.card3.text": "Πρότεινε ένα προφίλ ή μια διόρθωση.",

  // ----- Homepage: CTA -----
  "home.cta.title": "Πρόσθεσε το προφίλ σου",
  "home.cta.text": "Πρότεινε ένα προφίλ ή μια διόρθωση.",
  "home.cta.submit": "Υποβολή προφίλ",
  "home.cta.readFaq": "Διάβασε το FAQ",

  // ----- Homepage: long-form intro chrome -----
  "home.intro.eyebrow": "Σχετικά με τον κατάλογο",
  "home.intro.title": "OnlyFans {country} — Κατάλογος προφίλ",
  "home.intro.citiesTitle": "Αναζήτηση ανά πόλη",

  // ----- FAQ page -----
  "faq.meta.title": "OnlyFans Ελλάδα — Συχνές ερωτήσεις (FAQ) | {site}",
  "faq.meta.description":
    "OnlyFans Ελλάδα FAQ — απαντήσεις στις πιο συχνές ερωτήσεις για τις Ελληνίδες δημιουργούς OnlyFans, τις πληρωμές και τον κατάλογο {site}.",
  "faq.eyebrow": "FAQ",
  "faq.title": "Συχνές ερωτήσεις",
  "faq.lead": "Όλα όσα θέλεις να ξέρεις για τη σκηνή και τον κατάλογο {site}.",
  "faq.more.question": "Έχεις κάποια άλλη ερώτηση;",
  "faq.more.contact": "Επικοινώνησε μαζί μας",

  // ----- Contact page -----
  "contact.meta.title": "Επικοινωνία — {site}",
  "contact.meta.description":
    "Στείλε μας μήνυμα. Συνεργασία, υποβολή προφίλ ή ερωτήσεις — η ομάδα του {site} απαντά το συντομότερο δυνατό.",
  "contact.title": "Επικοινώνησε μαζί μας",
  "contact.lead":
    "Ερωτήσεις, συνεργασία ή υποβολή προφίλ; Στείλε μήνυμα και θα σου απαντήσουμε το συντομότερο δυνατό.",
  "contact.success.title": "Ευχαριστούμε για το μήνυμά σου!",
  "contact.success.text":
    "Λάβαμε το μήνυμά σου και θα απαντήσουμε το συντομότερο δυνατό.",
  "contact.success.again": "Στείλε άλλο ένα",
  "contact.form.name": "Ονοματεπώνυμο",
  "contact.form.namePlaceholder": "Μαρία Παπαδοπούλου",
  "contact.form.email": "Email",
  "contact.form.emailPlaceholder": "onoma@email.com",
  "contact.form.messenger": "WhatsApp ή Telegram",
  "contact.form.messengerPlaceholder": "@όνομα_χρήστη ή αριθμός τηλεφώνου",
  "contact.form.subject": "Θέμα (προαιρετικό)",
  "contact.form.subjectPlaceholder": "Συνεργασία, υποβολή, ερώτηση…",
  "contact.form.message": "Μήνυμα",
  "contact.form.messagePlaceholder": "Το μήνυμά σου…",
  "contact.form.sending": "Αποστολή...",
  "contact.form.send": "Αποστολή μηνύματος",
  "contact.form.consent":
    "Με την αποστολή του μηνύματος αποδέχεσαι να επικοινωνήσουμε μαζί σου στο email που δήλωσες.",
  "contact.validation.nameMin":
    "Το όνομα πρέπει να έχει τουλάχιστον 2 χαρακτήρες",
  "contact.validation.email": "Μη έγκυρη διεύθυνση email",
  "contact.validation.messenger":
    "Συμπληρώστε έναν αριθμό WhatsApp ή ένα όνομα χρήστη Telegram",
  "contact.validation.messageMin":
    "Το μήνυμα πρέπει να έχει τουλάχιστον 10 χαρακτήρες",
  "contact.error.send": "Σφάλμα κατά την αποστολή. Δοκίμασε ξανά.",

  // ----- Add-profile page -----
  "addProfile.meta.title": "Πρόσθεσε το προφίλ σου | {site}",
  "addProfile.meta.description":
    "OnlyFans {country} — Πρότεινε ένα προφίλ ή μια διόρθωση. {site}.",
  "addProfile.title": "Πρόσθεσε το προφίλ σου",
  "addProfile.lead": "Πρότεινε ένα προφίλ ή μια διόρθωση.",
  "addProfile.breadcrumb": "Προσθήκη προφίλ",

  // ----- Legal pages: chrome -----
  "terms.meta.title": "Όροι χρήσης — {site}",
  "terms.meta.description":
    "Όροι χρήσης του καταλόγου {site}. Ιστότοπος αποκλειστικά για ενήλικες 18+.",
  "terms.title": "Όροι χρήσης",
  "terms.breadcrumb": "Όροι",
  "terms.lastUpdated": "Τελευταία ενημέρωση: {year}.",
  "privacy.meta.title": "Πολιτική απορρήτου — {site}",
  "privacy.meta.description":
    "Πολιτική απορρήτου του καταλόγου {site} — ποια δεδομένα συλλέγουμε και πώς τα χρησιμοποιούμε (GDPR).",
  "privacy.title": "Πολιτική απορρήτου",
  "privacy.breadcrumb": "Απόρρητο",
  "privacy.lead": "Σύμφωνα με τον GDPR και την ελληνική νομοθεσία.",
  "dmca.meta.title": "DMCA και αναφορά περιεχομένου — {site}",
  "dmca.meta.description":
    "Διαδικασία αναφοράς παραβίασης πνευματικών δικαιωμάτων (DMCA) ή λανθασμένου προφίλ στον κατάλογο {site}.",
  "dmca.title": "DMCA και αναφορές",
  "dmca.breadcrumb": "DMCA",

  // ----- llms.txt: η περίληψη του ιστότοπου που διαβάζουν τα AI -----
  "llms.title": "{site} — OnlyFans Ελλάδα",
  "llms.summary":
    "Το {site} είναι ανεξάρτητος κατάλογος προφίλ OnlyFans. Η περιήγηση είναι δωρεάν, μόνο για ενήλικες 18+, και δεν συνδεόμαστε με το OnlyFans.",
  "llms.pricingNote":
    "Οι τιμές συνδρομής εμφανίζονται σε δολάρια ΗΠΑ, επειδή το OnlyFans χρεώνει παγκοσμίως σε USD· η μετατροπή γίνεται από την τράπεζά σου κατά την πληρωμή.",
  "llms.sectionMain": "Κύριες σελίδες",
  "llms.sectionCities": "Δημιουργοί ανά πόλη",
  "llms.sectionLegal": "Νομικά",
  "llms.sectionMachine": "Αναγνώσιμα από μηχανές",
  "llms.linkCreators": "Προφίλ δημιουργών",
  "llms.linkCities": "δες δημιουργούς ανά πόλη",
  "llms.linkBest":
    "Προτεινόμενα προφίλ, συμπεριλαμβανομένων προωθημένων θέσεων.",
  "llms.linkFree": "δημιουργοί με δωρεάν δοκιμή ή δωρεάν συνδρομή",
  "llms.linkNew": "τα νεότερα προφίλ που προστέθηκαν στον κατάλογο",
  "llms.linkAddProfile": "πώς καταχωρίζεται μια δημιουργός",
  "llms.linkFaq": "πώς λειτουργεί ο κατάλογος, τιμές και νομιμότητα",
  "llms.linkContact": "επικοινώνησε με την ομάδα",
  "llms.linkSitemap":
    "κάθε σελίδα προς ευρετηρίαση, με ημερομηνία τελευταίας τροποποίησης",
  "llms.profileCount": "{count} προφίλ σε {cities} πόλεις",
  "llms.updated": "Τελευταία ενημέρωση: {date}",

  // ----- /advertise promotion funnel -----
  "advertise.draftNotice":
    "Αποθηκεύεται σε αυτή την καρτέλα για έως 24 ώρες. Αποφύγετε κοινόχρηστες συσκευές.",
  "advertise.newOrder": "Νέα παραγγελία",
  "advertise.meta.title": "Προώθησε το προφίλ σου | {site}",
  "advertise.meta.description":
    "Ανάδειξε το OnlyFans προφίλ σου στο δίκτυο καταλόγων μας ανά χώρα.",
  "advertise.stepper.aria": "Πρόοδος παραγγελίας",
  "advertise.stepper.s1": "Επιλογή τύπου",
  "advertise.stepper.s2": "Επιλογή πακέτου",
  "advertise.stepper.s3": "Τα στοιχεία σου",
  "advertise.stepper.s4": "Έτοιμο",
  "advertise.s1.title": "Προώθησε το προφίλ σου",
  "advertise.s1.intro":
    "Αναδείξου στο δίκτυό μας με {count} καταλόγους ανά χώρα. Πες μας ποια είσαι για να σου δείξουμε τα σωστά πακέτα.",
  "advertise.s1.soloTitle": "Ανεξάρτητη δημιουργός",
  "advertise.s1.soloText":
    "Θέλω να μεγαλώσω το προφίλ μου και τους συνδρομητές μου.",
  "advertise.s1.soloCta": "Είμαι δημιουργός",
  "advertise.s1.agencyTitle": "Πρακτορείο",
  "advertise.s1.agencyText":
    "Διαχειρίζομαι πολλές δημιουργούς και θέλω προβολή για την ομάδα μου. Από {price}.",
  "advertise.s1.agencyCta": "Είμαι πρακτορείο",
  "advertise.s1.freeLead": "Θέλεις απλώς δωρεάν καταχώριση χωρίς προώθηση;",
  "advertise.s1.freeLink": "Υπέβαλε το προφίλ σου",
  "advertise.s2.title": "Διάλεξε το πακέτο σου",
  "advertise.s2.intro":
    "Κάθε πακέτο είναι προβολή που τρέχουμε εμείς οι ίδιοι: featured καταχωρίσεις, η ζωντανή κάρτα ειδοποιήσεων, προτεραιότητα στην κατάταξη και πραγματικές αναφορές επισκεψιμότητας. Εφάπαξ πληρωμή, διάρκεια 30 ημερών — ανανεώνεις αν σου αποδίδει.",
  "advertise.s2.popular": "Πιο δημοφιλές",
  "advertise.s2.choose": "Επίλεξε {name}",
  "advertise.s2.honesty":
    "Πουλάμε προβολή στο δικό μας δίκτυο — δεν υποσχόμαστε θέσεις στην Google ούτε αριθμούς συνδρομητών, γιατί κανείς δεν μπορεί. Παίρνεις όμως τα πραγματικά νούμερα που έφερε η προβολή σου.",
  "advertise.pkg.starter.tagline": "1 site χώρας · 30 ημέρες",
  "advertise.pkg.starter.i1":
    "Featured καταχώριση σε 1 site χώρας της επιλογής σου",
  "advertise.pkg.starter.i2": "Προβολή στη ζωντανή κάρτα ειδοποιήσεων του site",
  "advertise.pkg.starter.i3": "Προτεραιότητα στην κατάταξη των κορυφαίων",
  "advertise.pkg.starter.i4":
    "Αναφορά επισκεψιμότητας: πραγματικές προβολές προφίλ και κλικ προς OnlyFans",
  "advertise.pkg.professional.tagline": "Έως 5 sites χωρών · 30 ημέρες",
  "advertise.pkg.professional.i1": "Όλα του Starter, σε έως 5 sites",
  "advertise.pkg.professional.i2":
    "Κείμενο προφίλ γραμμένο ανά χώρα, στην τοπική γλώσσα",
  "advertise.pkg.professional.i3":
    "Προβολή στις ζωντανές ειδοποιήσεις και στα 5 sites",
  "advertise.pkg.professional.i4":
    "Πρώτη θέση στις προτάσεις παρόμοιων δημιουργών",
  "advertise.pkg.professional.i5": "Αναφορά επισκεψιμότητας ανά site",
  "advertise.pkg.elite.tagline": "Όλο το δίκτυο · 30 ημέρες",
  "advertise.pkg.elite.i1": "Featured σε κάθε ενεργό site χώρας του δικτύου",
  "advertise.pkg.elite.i2":
    "Πλήρες πρόγραμμα προβολής: trending, προτάσεις, ειδοποιήσεις",
  "advertise.pkg.elite.i3": "Κείμενο προφίλ για κάθε χώρα στη γλώσσα της",
  "advertise.pkg.elite.i4": "Εβδομαδιαίες αναφορές επισκεψιμότητας",
  "advertise.pkg.elite.i5": "Άμεση γραμμή με τον διαχειριστή",
  "advertise.s3.title": "Τα στοιχεία σου",
  "advertise.s3.introSolo":
    "Πες μας πώς να σε βρούμε και ποιο προφίλ να προωθήσουμε.",
  "advertise.s3.introAgency":
    "Πες μας για την ομάδα σου και θα φτιάξουμε πακέτο στα μέτρα σου.",
  "advertise.form.name": "Όνομα",
  "advertise.form.email": "Email",
  "advertise.form.messenger": "WhatsApp ή Telegram",
  "advertise.form.messengerPlaceholder": "@όνομα_χρήστη ή αριθμός τηλεφώνου",
  "advertise.form.handleSolo": "OnlyFans handle ή URL προφίλ",
  "advertise.form.handleAgency": "OnlyFans προφίλ προς προώθηση",
  "advertise.form.handlePlaceholder": "@handle",
  "advertise.form.notes": "Κάτι που πρέπει να ξέρουμε; (προαιρετικό)",
  "advertise.form.notesPhSolo": "Προτιμώμενα sites χωρών, ημερομηνία έναρξης…",
  "advertise.form.notesPhAgency": "Πόσες δημιουργοί, ποιες χώρες…",
  "advertise.form.errName": "Γράψε το όνομά σου",
  "advertise.form.errEmail": "Γράψε ένα έγκυρο email",
  "advertise.form.errMessenger":
    "Συμπληρώστε έναν αριθμό WhatsApp ή ένα όνομα χρήστη Telegram",
  "advertise.form.errHandle":
    "Γράψε το OnlyFans handle ή το URL του προφίλ για προώθηση",
  "advertise.form.submit": "Υποβολή παραγγελίας",
  "advertise.form.invoiceNote":
    "Χωρίς πληρωμή τώρα. Στέλνουμε οδηγίες πληρωμής μέσω email εντός 24 ωρών. Οι 30 ημέρες αρχίζουν μετά την επιβεβαίωση πληρωμής και δημοσίευσης.",
  "advertise.form.errRate":
    "Πολλές υποβολές αυτή τη στιγμή — δοκίμασε ξανά σε λίγα λεπτά.",
  "advertise.form.errGeneric":
    "Κάτι πήγε στραβά. Δοκίμασε ξανά ή χρησιμοποίησε τη φόρμα επικοινωνίας.",
  "advertise.sum.title": "Σύνοψη παραγγελίας",
  "advertise.sum.type": "Τύπος",
  "advertise.sum.package": "Πακέτο",
  "advertise.sum.payment": "Πληρωμή",
  "advertise.sum.paymentValue": "Εφάπαξ · με τιμολόγιο",
  "advertise.sum.total": "Σύνολο",
  "advertise.sum.from": "από {price}",
  "advertise.sum.change": "Αλλαγή πακέτου",
  "advertise.s4.title": "Η παραγγελία ελήφθη",
  "advertise.s4.text1":
    "Ευχαριστούμε, {name}! Θα στείλουμε οδηγίες πληρωμής εντός 24 ωρών στο ",
  "advertise.s4.text2":
    " εντός 24 ωρών. Οι 30 ημέρες αρχίζουν μετά την επιβεβαίωση πληρωμής και δημοσίευσης.",
  "advertise.stepper.profile": "Το προφίλ σου",
  "advertise.s3.continue": "Συνέχεια",
  "advertise.p.title": "Το προφίλ σου",
  "advertise.p.intro":
    "Αυτά ανεβαίνουν την ημέρα που επιβεβαιώνεται η πληρωμή σου — χωρίς email πέρα-δώθε, χωρίς αναμονή. Ό,τι αφήσεις κενό, θα το πάρουμε εμείς από τη σελίδα σου στο OnlyFans.",
  "advertise.p.optional": "Προαιρετικό",
  "advertise.p.photos": "Φωτογραφίες",
  "advertise.p.photosHelp":
    "Ανέβασε όποια εικόνα θες — εσύ την κόβεις εδώ, τη μορφή και το μέγεθος τα αναλαμβάνουμε εμείς.",
  "advertise.p.photo": "Φωτογραφία προφίλ",
  "advertise.p.cover": "Φωτογραφία εξωφύλλου",
  "advertise.p.basics": "Για σένα",
  "advertise.p.displayName": "Όνομα προφίλ",
  "advertise.p.displayNamePh": "Το όνομα που φαίνεται στο προφίλ σου",
  "advertise.p.age": "Ηλικία",
  "advertise.p.city": "Πόλη",
  "advertise.p.cityPh": "Πού μένεις",
  "advertise.p.bio": "Σύντομη περιγραφή",
  "advertise.p.bioPh":
    "Λίγες προτάσεις με δικά σου λόγια: τι ανεβάζεις, το στιλ σου, τι παίρνει ο συνδρομητής.",
  "advertise.p.languages": "Γλώσσες που μιλάς",
  "advertise.p.categories": "Κατηγορίες",
  "advertise.p.socials": "Τα άλλα σου προφίλ",
  "advertise.p.socialsHelp":
    "Συνδέονται από το προφίλ σου, ώστε η επισκεψιμότητα που σου στέλνουμε να συνεχίζει να δουλεύει για σένα.",
  "advertise.p.stats": "Η σελίδα σου στο OnlyFans",
  "advertise.p.statsHelp":
    "Κατευθείαν από το προφίλ σου. Προσπέρασε ό,τι δεν θες να ψάξεις — το συμπληρώνουμε εμείς.",
  "advertise.p.price": "Τιμή συνδρομής (USD / μήνα)",
  "advertise.p.joined": "Στο OnlyFans από",
  "advertise.p.subscribers": "Συνδρομητές",
  "advertise.p.likes": "Likes",
  "advertise.p.posts": "Αναρτήσεις",
  "advertise.p.media": "Φωτογραφίες και βίντεο",
  "advertise.p.freeTrial": "Προσφέρω δωρεάν δοκιμή",
  "advertise.p.errPhoto": "Πρόσθεσε φωτογραφία προφίλ",
  "advertise.p.errCover": "Πρόσθεσε φωτογραφία εξωφύλλου",
  "advertise.p.errName": "Γράψε το όνομα του προφίλ σου",
  "advertise.p.errAge": "Πρέπει να είσαι 18 ετών ή μεγαλύτερη",
  "advertise.p.errCity": "Γράψε την πόλη σου",
  "advertise.p.errBio": "Γράψε δυο προτάσεις για σένα",
  "advertise.p.back": "Πίσω",
  "advertise.p.consent":
    "Με την παραγγελία επιβεβαιώνεις ότι είσαι 18 ετών ή μεγαλύτερη, ότι οι φωτογραφίες είναι δικές σου και ότι μπορούμε να τις δημοσιεύσουμε στις σελίδες μας.",
};
