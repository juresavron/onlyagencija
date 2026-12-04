// TODO(legal): Machine-drafted Greek adaptation — native-speaker AND legal
// review required before launch (DMCA / EU copyright takedown wording).
import { Link } from "@tanstack/react-router";

/** Greece — DMCA / content-report body (Greek). */
export function DmcaBodyGr() {
  return (
    <>
      <p className="text-muted-foreground">
        Το GreeceFans είναι κατάλογος και δεν φιλοξενεί περιεχόμενο για
        ενήλικες. Όλες οι φωτογραφίες και οι περιγραφές παραπέμπουν σε δημόσια
        διαθέσιμα στοιχεία. Αν θέλεις να αφαιρεθεί το προφίλ σου ή να αναφέρεις
        παραβίαση πνευματικών δικαιωμάτων, χρησιμοποίησε τη φόρμα στη σελίδα{" "}
        <Link to="/contact" className="text-primary hover:underline">
          Επικοινωνία
        </Link>{" "}
        και ανάφερε στο μήνυμά σου:
      </p>
      <ul className="mt-6 space-y-2 text-muted-foreground">
        <li>Το URL του προφίλ στο GreeceFans</li>
        <li>Τον λόγο (κάτοχος προφίλ, πνευματικά δικαιώματα, άλλο)</li>
        <li>Αποδεικτικό κυριότητας ή ταυτότητας (εφόσον εφαρμόζεται)</li>
        <li>Το email επικοινωνίας σου</li>
      </ul>
      <p className="mt-6 text-muted-foreground">
        Τα προφίλ αφαιρούνται εντός 48 ωρών από την επιβεβαίωση του αιτήματος.
      </p>
    </>
  );
}
