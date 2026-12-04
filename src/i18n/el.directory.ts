import type { enDirectory } from "./en.directory";

// Greek catalog for the DIRECTORY area — identical keys to en.directory.ts.
// Machine-drafted, natural-tone Greek; MUST be reviewed by a native speaker
// before launch. City names interpolate in nominative, so phrases use the
// case-safe "από την πόλη {city}" construct where a preposition is needed.
export const elDirectory: Record<keyof typeof enDirectory, string> = {
  // ----- Creators listing: meta -----
  "dir.empty.launchTitle": "Δεν έχουν καταχωριστεί ακόμη προφίλ.",
  "dir.empty.launchBody": "Πρότεινε ένα προφίλ ή μια διόρθωση.",
  "dir.creators.metaTitle": "OnlyFans {country} — Προφίλ δημιουργών | {site}",
  "dir.creators.metaDesc":
    "Όλος ο κατάλογος του {site}. Βρες προφίλ OnlyFans {country} με φίλτρα ονόματος, πόλης ή κατηγορίας και σύγκρινε διαθέσιμες τιμές συνδρομής.",

  // ----- Creators listing: page -----
  "dir.creators.h1": "Προφίλ δημιουργών",
  "dir.creators.lead": "{count} αποτελέσματα στον κατάλογο {site}.",
  "dir.search.placeholder": "Αναζήτηση με όνομα, handle ή κατηγορία…",
  "dir.search.label": "Αναζήτηση δημιουργών",
  "dir.search.clear": "Καθαρισμός αναζήτησης",
  "dir.sort.label": "Ταξινόμηση",
  "dir.sort.popular": "Προτεινόμενα",
  "dir.sort.new": "Νεότερες",
  "dir.sort.priceAsc": "Τιμή: αύξουσα",
  "dir.sort.priceDesc": "Τιμή: φθίνουσα",
  "dir.sort.alpha": "Αλφαβητικά",
  "dir.filter.city": "Πόλη",
  "dir.filter.category": "Κατηγορία",
  "dir.filter.all": "Όλες",
  "dir.filter.searchTerm": "«{q}»",
  "dir.filter.clearAll": "Καθαρισμός όλων",
  "dir.results.one": "{count} αποτέλεσμα",
  "dir.results.many": "{count} αποτελέσματα",
  "dir.empty.title": "Κανένα αποτέλεσμα",
  "dir.empty.body":
    "Δοκίμασε άλλον όρο αναζήτησης, άλλη πόλη ή κατηγορία — ή καθάρισε όλα τα φίλτρα.",
  "dir.empty.reset": "Επαναφορά φίλτρων",
  "dir.backHome": "Επιστροφή στην αρχική",

  // ----- Cities index -----
  "dir.cities.metaTitle": "OnlyFans {country} — Δημιουργοί ανά πόλη | {site}",
  "dir.cities.metaDesc":
    "Αναζήτησε προφίλ με όνομα, κατηγορία ή πόλη. Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους.",
  "dir.cities.h1": "Δημιουργοί ανά πόλη",
  "dir.cities.lead": "Αναζήτησε δημιουργούς ανά τοποθεσία.",
  "dir.cities.empty": "Δεν έχουν καταχωριστεί ακόμη προφίλ.",
  "dir.cities.profiles": "προφίλ",

  // ----- City page -----
  "dir.city.metaTitle": "OnlyFans {city} | {site}",
  "dir.city.metaDesc":
    "{count} προφίλ καταχωρισμένα για {city} στο {site}. Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους.",
  "dir.city.crumb": "OnlyFans {city}",
  "dir.city.h1": "OnlyFans — {city}",
  "dir.city.lead":
    "{count} προφίλ καταχωρισμένα για {city} στο {site}. Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους. Έλεγξε τα τρέχοντα στοιχεία στην επίσημη σελίδα της δημιουργού.",
  "dir.city.sectionTitle": "Προφίλ δημιουργών",
  "dir.city.notFound": "Η πόλη δεν βρέθηκε",
  "dir.city.emptyTitle": "Δεν έχουν καταχωριστεί ακόμη προφίλ.",
  "dir.city.emptyBody":
    "Δεν έχουν καταχωριστεί ακόμη προφίλ. Πρότεινε ένα προφίλ ή μια διόρθωση.",
  "dir.city.addProfile": "Πρόσθεσε το προφίλ σου",
  "dir.city.allCities": "Δες όλες τις πόλεις",
  "dir.city.meanwhileTitle": "Στο μεταξύ, ανακάλυψε αυτές τις δημιουργούς",
  "dir.city.allCreators": "Όλες οι δημιουργοί",

  // ----- Category landing page -----
  "dir.category.metaTitle": "{category} OnlyFans {country} | {site}",
  "dir.category.metaDesc":
    "{category} — Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους. {site}.",
  "dir.category.h1": "{category} — Προφίλ δημιουργών",
  "dir.category.lead":
    "{count} προφίλ στην κατηγορία {category} στον κατάλογο {site}.",
  "dir.category.empty": "Δεν έχουν καταχωριστεί ακόμη προφίλ.",

  // ----- Free landing page -----
  "dir.free.metaTitle": "OnlyFans {country} — Δωρεάν | {site}",
  "dir.free.metaDesc":
    "Δωρεάν — Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους. Έλεγξε τα τρέχοντα στοιχεία στην επίσημη σελίδα της δημιουργού.",
  "dir.free.h1": "Δωρεάν — Προφίλ δημιουργών",
  "dir.free.lead": "{count} δημιουργοί με δωρεάν δοκιμή ή δωρεάν συνδρομή.",
  "dir.free.empty": "Δεν υπάρχουν καταχωρισμένα δωρεάν προφίλ αυτή τη στιγμή.",

  // ----- New-creators landing page -----
  "dir.new.metaTitle":
    "OnlyFans {country} — Νεότερες προσθήκες στον κατάλογο | {site}",
  "dir.new.metaDesc":
    "Νεότερες προσθήκες στον κατάλογο — {site}. Δες διαθέσιμες περιγραφές, τιμές και συνδέσμους.",
  "dir.new.h1": "Νεότερες προσθήκες στον κατάλογο",
  "dir.new.lead": "Οι πιο πρόσφατες προσθήκες στον κατάλογο {site}.",
  "dir.new.addedOn": "Προστέθηκε στις {date}",

  // ----- Best-creators landing page -----
  "dir.best.metaTitle":
    "OnlyFans {country}: πώς να επιλέξεις τα καλύτερα προφίλ | {site}",
  "dir.best.metaDesc":
    "Σύγκρινε τιμές, επίσημους συνδέσμους και κριτήρια επιλογής προφίλ. Οι προτάσεις περιλαμβάνουν και πληρωμένες τοποθετήσεις.",
  "dir.best.h1": "OnlyFans {country}: πώς να επιλέξεις τα καλύτερα προφίλ",
  "dir.best.lead": "Η επιλογή μας με {count} προφίλ στο {site}.",
  "dir.best.methodology":
    "Οι προτάσεις συνδυάζουν συντακτική επιλογή, πληρωμένες τοποθετήσεις και δημόσια στατιστικά προφίλ.",
  "dir.best.criterion":
    "Οι προτάσεις συνδυάζουν συντακτική επιλογή, πληρωμένες τοποθετήσεις και δημόσια στατιστικά προφίλ.",
  "dir.best.rank": "Θέση {rank}",

  // ----- On-page freshness -----
  "dir.updatedLine": "{count} προφίλ στον κατάλογο {site}.",

  // ----- Creator card -----
  "dir.card.trending": "Προτεινόμενο",
  "dir.card.free": "Δωρεάν",
  "dir.card.imageAlt": "{name} — OnlyFans",
  "dir.card.imageAlt.noCity": "{name} — OnlyFans",
  "dir.card.verified": "Ο σύνδεσμος προφίλ ελέγχθηκε",
  "dir.card.viewProfile": "Δες το προφίλ",

  // ----- Creator profile: meta -----
  "profile.metaTitle.withCity": "{name} OnlyFans | {site}",
  "profile.metaTitle.noCity": "{name} OnlyFans | {site}",
  "profile.metaDesc.withCity":
    "{name}: προφίλ, πληροφορίες συνδρομής και σύνδεσμοι στο {site}.",
  "profile.metaDesc.noCity":
    "{name}: προφίλ, πληροφορίες συνδρομής και σύνδεσμοι στο {site}.",

  // ----- Creator profile: page -----
  "profile.notFound": "Το προφίλ δεν βρέθηκε",
  "profile.loading": "Φόρτωση…",
  "profile.breadcrumbAria": "Διαδρομή",
  "profile.free": "Δωρεάν",
  "profile.perMonth": "/μήνα",
  "profile.cta": "Αποκλειστικό περιεχόμενο",
  "profile.cta.free": "Αποκλειστικό περιεχόμενο · Δωρεάν",
  "profile.cta.withPrice": "Αποκλειστικό περιεχόμενο · {price}",
  "profile.trialLabel": "Δωρεάν δοκιμή",
  "profile.price.recordedNotice":
    "Αναγραφόμενη τιμή· επιβεβαίωσε την τρέχουσα τιμή και τους όρους δοκιμής στον επίσημο λογαριασμό.",
  "profile.fact.checkedOn": "Ελέγχθηκε στις {date}.",
  "profile.fact.source": "Πηγή",
  "profile.subscriptionLabel": "Μηνιαία συνδρομή",
  "profile.stats.subscribers": "Συνδρομητές",
  "profile.stats.likes": "Λάικ",
  "profile.stats.posts": "Αναρτήσεις",
  "profile.stats.media": "Πολυμέσα",
  "profile.stats.response": "Απόκριση",
  "profile.stats.languages": "Γλώσσες",
  "profile.stats.activeSince": "Ενεργή από",
  "profile.stats.undisclosed": "Δεν αναφέρεται",
  "profile.linkSoon": "Ο σύνδεσμος έρχεται σύντομα",
  "profile.external": "Ανοίγει σε εξωτερική πλατφόρμα",
  "profile.share": "Κοινοποίηση",
  "profile.shareProfile": "Κοινοποίηση προφίλ",
  "profile.copied": "Αντιγράφηκε",
  "profile.linkCopied": "Ο σύνδεσμος αντιγράφηκε",
  "profile.about": "Σχετικά με τη δημιουργό",
  "profile.bio.fallback":
    "{name}: προφίλ, πληροφορίες συνδρομής και σύνδεσμοι στο {site}.",
  "profile.bio.speaks": ", μιλά {languages}",
  "profile.report": "Αναφορά προφίλ",
  "profile.report.subject": "Αναφορά προφίλ: {name}",
  "profile.report.message": "Προφίλ: {url}",
  "profile.removal": "Αίτημα αφαίρεσης",
  "profile.removal.subject": "Αίτημα αφαίρεσης προφίλ: {name}",
  "profile.removal.confirm":
    "Είμαι το πρόσωπο που απεικονίζεται ή η εξουσιοδοτημένη εκπρόσωπός του.",
  "profile.removal.intro":
    "Επιβεβαίωσε την ταυτότητά σου και θα εξετάσουμε και θα αφαιρέσουμε την καταχώριση. Τα επιβεβαιωμένα αιτήματα διεκπεραιώνονται εντός 48 ωρών.",
  "profile.removal.message":
    "Ζητώ την αφαίρεση αυτού του προφίλ: {url}. Επιβεβαιώνω ότι είμαι το πρόσωπο που απεικονίζεται ή η εξουσιοδοτημένη εκπρόσωπός του.",
  "profile.similar.discover": "Ανακάλυψε",
  "profile.similar.moreFrom": "Περισσότερες από την πόλη {city}",
  "profile.similar.popular": "Προτεινόμενα",
  "profile.similar.title": "Παρόμοιες δημιουργοί",
  "profile.similar.seeAll": "Δες όλες",
  "profile.verifiedPage": "Ο σύνδεσμος προφίλ ελέγχθηκε",
  "profile.avatarAlt": "{name} — OnlyFans",
  "profile.avatarAlt.noCity": "{name} — OnlyFans",
  "profile.since": "από {year}",
  "profile.age": "{age} ετών",
};
