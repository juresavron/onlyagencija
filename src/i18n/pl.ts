import type { Messages } from "./index";
import { plMarketing } from "./pl.marketing";
import { plDirectory } from "./pl.directory";
import { plShared } from "./pl.shared";

// Polish catalog. Machine-drafted entries are permitted as a starting point
// but MUST be reviewed by a native speaker before the site goes live (launch
// gate).
export const pl: Messages = {
  "nav.home": "Strona główna",
  "nav.creators": "Modelki",
  "nav.cities": "Miasta",
  "nav.free": "Darmowe",
  "nav.new": "Nowe",
  "nav.best": "Najlepsze",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...plMarketing,
  ...plDirectory,
  ...plShared,
};
