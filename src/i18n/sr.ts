import type { Messages } from "./index";
import { srMarketing } from "./sr.marketing";
import { srDirectory } from "./sr.directory";
import { srShared } from "./sr.shared";

// Serbian (Latin) catalog — ekavian, informal "ti" register. Machine-drafted
// entries are permitted as a starting point but MUST be reviewed by a native
// speaker before the site goes live (launch gate).
export const sr: Messages = {
  "nav.home": "Početna",
  "nav.creators": "Kreatorke",
  "nav.cities": "Gradovi",
  "nav.free": "Besplatno",
  "nav.new": "Nove",
  "nav.best": "Najbolje",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...srMarketing,
  ...srDirectory,
  ...srShared,
};
