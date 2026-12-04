import type { Messages } from "./index";
import { elMarketing } from "./el.marketing";
import { elDirectory } from "./el.directory";
import { elShared } from "./el.shared";

// Greek catalog — pilot locale. Machine-drafted entries are permitted as a
// starting point but MUST be reviewed by a native speaker before the site
// goes live (launch gate).
export const el: Messages = {
  "nav.home": "Αρχική",
  "nav.creators": "Δημιουργοί",
  "nav.cities": "Πόλεις",
  "nav.free": "Δωρεάν",
  "nav.new": "Νέες",
  "nav.best": "Κορυφαίες",
  "nav.faq": "FAQ",
  "nav.contact": "Επικοινωνία",
  ...elMarketing,
  ...elDirectory,
  ...elShared,
};
