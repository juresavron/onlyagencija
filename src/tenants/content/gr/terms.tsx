// TODO(legal): Machine-drafted Greek adaptation — native-speaker AND legal
// review required before launch. Not legal advice in its current form.
import { Link } from "@tanstack/react-router";
import { ProseSection } from "@/components/ProseSection";

/** Greece — terms-of-use body (Greek). */
export function TermsBodyGr() {
  return (
    <div className="space-y-5">
      <ProseSection title="1. Σχετικά με τον ιστότοπο">
        Το GreeceFans είναι ένας ανεξάρτητος ελληνικός κατάλογος που
        συγκεντρώνει δημόσια διαθέσιμα προφίλ δημιουργών από την πλατφόρμα. Δεν
        συνδεόμαστε επίσημα με την πλατφόρμα και δεν φιλοξενούμε κανενός είδους
        περιεχόμενο για ενήλικες.
      </ProseSection>
      <ProseSection title="2. Ηλικία (18+)">
        Η πρόσβαση στον ιστότοπο επιτρέπεται αποκλειστικά σε ενήλικες (18+). Με
        την είσοδό σου επιβεβαιώνεις ότι είσαι τουλάχιστον 18 ετών.
      </ProseSection>
      <ProseSection title="3. Χρήση περιεχομένου">
        Όλο το περιεχόμενο στο GreeceFans (περιγραφές, εικόνες, στοιχεία προφίλ)
        παρέχεται αποκλειστικά για ενημερωτικούς σκοπούς. Πατώντας σε
        εξωτερικούς συνδέσμους αποχωρείς από τον ιστότοπό μας και υπόκεισαι
        στους όρους της εκάστοτε πλατφόρμας.
      </ProseSection>
      <ProseSection title="4. Υποβολή προφίλ">
        Με την υποβολή αιτήματος μέσω της φόρμας «Προσθήκη προφίλ» εγγυάσαι ότι
        έχεις δικαίωμα χρήσης των στοιχείων που δηλώνεις και ότι είσαι ο κάτοχος
        του προφίλ.
      </ProseSection>
      <ProseSection title="5. Ευθύνη">
        Το GreeceFans δεν φέρει ευθύνη για το περιεχόμενο εξωτερικών πλατφορμών.
        Δεν εγγυόμαστε τη διαθεσιμότητα ή την ακρίβεια των πληροφοριών σε κάθε
        δεδομένη στιγμή.
      </ProseSection>
      <ProseSection title="6. Επικοινωνία">
        Για ερωτήσεις σχετικά με τους όρους, χρησιμοποίησε τη σελίδα{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Επικοινωνία
        </Link>
        .
      </ProseSection>
    </div>
  );
}
