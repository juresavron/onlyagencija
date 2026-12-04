import { cityRosterSummary, type CitySceneFacts } from "../city-facts";

/** Explain this actual listing, without unsupported claims about a city scene. */
export function cityShortSceneTitle(city: string): string {
  return `Προφίλ OnlyFans — ${city}`;
}

export function cityShortSceneBody(
  city: string,
  siteName: string,
  facts?: CitySceneFacts,
): string {
  return (
    cityRosterSummary(facts, [
      "Καταχωρισμένα προφίλ",
      "Καταχωρισμένες συνδρομές 0 δολαρίων",
    ]) +
    `Αυτά είναι τα προφίλ που έχουν καταχωριστεί με τοποθεσία ${city} στο ${siteName}. Σύγκρινε κατηγορίες και τιμές και έλεγξε τα τρέχοντα στοιχεία στον επίσημο λογαριασμό. Προφίλ χωρίς τοποθεσία δεν αποδίδονται σε αυτή την πόλη.`
  );
}
