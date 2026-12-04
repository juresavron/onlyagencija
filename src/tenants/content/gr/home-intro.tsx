import { Link } from "@tanstack/react-router";

/** Factual directory guidance. Inventory and locations are rendered by the roster. */
export function HomeIntroGr() {
  return (
    <>
      <p>
        {
          "OnlyFans Ελλάδα στο GreeceFans: ένας ανεξάρτητος κατάλογος με επιλογή δημόσιων προφίλ. Σύγκρινε λογαριασμούς ανά κατηγορία, δηλωμένη πόλη και τιμή, και δες την τρέχουσα προσφορά στο επίσημο προφίλ."
        }
      </p>
      <p>
        {
          "Οι σελίδες πόλεων ομαδοποιούν προφίλ με βάση την καταχωρισμένη τοποθεσία. Όταν δεν δηλώνεται, παραμένει απροσδιόριστη. Μπορούν επίσης να εμφανίζονται προτεινόμενα διεθνή προφίλ· η καταχώριση δεν πιστοποιεί υπηκοότητα ή κατοικία."
        }
      </p>
      <p>
        {
          "Οι τιμές είναι ενδεικτικές και σε δολάρια ΗΠΑ (USD). Έλεγξε τον επίσημο λογαριασμό πριν εγγραφείς, καθώς τιμές και προσφορές αλλάζουν. Μια προσωρινή δωρεάν δοκιμή διαφέρει από μια διαρκώς δωρεάν συνδρομή· τα πρόσθετα μπορεί να χρεώνονται."
        }
      </p>
      <p>
        {
          "Η περιήγηση είναι δωρεάν και προορίζεται για άτομα τουλάχιστον 18 ετών. Συνδρομές και πληρωμές γίνονται στην εξωτερική πλατφόρμα."
        }
      </p>
      <p className="flex flex-wrap gap-x-5 gap-y-2">
        <Link
          to="/add-profile"
          className="font-medium text-primary hover:underline"
        >
          {"Πρότεινε προφίλ"}
        </Link>
        <Link to="/faq" className="font-medium text-primary hover:underline">
          {"Πώς λειτουργεί ο κατάλογος"}
        </Link>
        <Link to="/terms" className="font-medium text-primary hover:underline">
          {"Όροι χρήσης"}
        </Link>
      </p>
    </>
  );
}
