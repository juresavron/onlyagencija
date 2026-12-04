// TODO(legal): Machine-drafted Greek adaptation — native-speaker AND legal
// review (GDPR / Greek law 4624/2019) required before launch.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Greece — privacy-policy body (Greek). */
export function PrivacyBodyGr() {
  return (
    <div className="space-y-5">
      <ProseSection title="Ποια δεδομένα συλλέγουμε">
        Μέσω των φορμών μάς δίνετε τα δεδομένα που μας στέλνεις οικειοθελώς μέσω
        της φόρμας «
        <Link to="/contact" className="text-primary hover:underline">
          Επικοινωνία
        </Link>
        » ή «Προσθήκη προφίλ» — όνομα, email και το περιεχόμενο του μηνύματός
        σου.
      </ProseSection>
      {/* ANALYTICS-DISCLOSURE — mirrors src/lib/tracking.ts. Every pack
          described the contact/submission forms only, so the page-view log
          (a persistent visitor id, user agent, referrer, CDN country, UTMs)
          went undisclosed on all 25 sites. */}
      <ProseSection title="Δεδομένα που συλλέγουμε αυτόματα">
        Η περιήγηση στον ιστότοπο καταγράφει και μια προβολή σελίδας. Η εγγραφή
        περιλαμβάνει ένα τυχαίο αναγνωριστικό επισκέπτη αποθηκευμένο στον τοπικό
        χώρο του προγράμματος περιήγησης (δεν είναι cookie), τη διεύθυνση της
        σελίδας, τον ιστότοπο που σας παρέπεμψε, το user-agent του προγράμματος
        περιήγησης, τυχόν παραμέτρους καμπάνιας στον σύνδεσμο και τη χώρα που το
        CDN μας συνάγει από τη διεύθυνση IP σας. Τα χρησιμοποιούμε μόνο για να
        βλέπουμε ποιες σελίδες και ποια προφίλ είναι χρήσιμα. Δεν πωλούνται και
        δεν χρησιμοποιούνται για διαφημιστικά προφίλ.
      </ProseSection>
      <ProseSection title="Σκοπός και νομική βάση επεξεργασίας">
        Επεξεργαζόμαστε τα δεδομένα σου αποκλειστικά για να απαντήσουμε στο
        αίτημά σου και για τη διαχείριση του καταλόγου, σύμφωνα με τον Γενικό
        Κανονισμό για την Προστασία Δεδομένων (GDPR). Δεν πουλάμε, δεν
        ενοικιάζουμε και δεν μοιραζόμαστε τα δεδομένα σου με τρίτους για
        διαφημιστικούς σκοπούς.
      </ProseSection>
      <ProseSection title="Cookies">
        Χρησιμοποιούμε απαραίτητα cookies (π.χ. για την επιβεβαίωση ηλικίας 18+)
        και βασικά στατιστικά επισκεψιμότητας. Μπορείς να τα διαγράψεις από τις
        ρυθμίσεις του προγράμματος περιήγησής σου.
      </ProseSection>
      <ProseSection title="Πόσο καιρό διατηρούμε τα δεδομένα">
        Τα μηνύματα που στέλνεις μέσω των φορμών τα διατηρούμε για όσο διάστημα
        χρειάζεται για τη διεκπεραίωση του αιτήματός σου, και το πολύ για δώδεκα
        μήνες, μετά τους οποίους τα διαγράφουμε.
      </ProseSection>
      <ProseSection title="Τα δικαιώματά σου">
        Σύμφωνα με τον GDPR έχεις δικαίωμα πρόσβασης, διόρθωσης, διαγραφής και
        φορητότητας των δεδομένων σου, καθώς και δικαίωμα εναντίωσης στην
        επεξεργασία. Στείλε το αίτημά σου μέσω της σελίδας{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Επικοινωνία
        </Link>
        . Αν θεωρείς ότι επεξεργαζόμαστε τα δεδομένα σου παράνομα, μπορείς να
        υποβάλεις καταγγελία στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα
        (ΑΠΔΠΧ).
      </ProseSection>
      <ProseSection title="Υπεύθυνος επεξεργασίας">
        GreeceFans. Επικοινωνία μέσω της{" "}
        <Link to="/contact" className="text-primary hover:underline">
          φόρμας του ιστότοπου
        </Link>
        .
      </ProseSection>
    </div>
  );
}
