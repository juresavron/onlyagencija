import type { Messages } from "./index";
import { bsMarketing } from "./bs.marketing";
import { bsDirectory } from "./bs.directory";
import { bsShared } from "./bs.shared";

// Bosnian catalog. Machine-drafted entries are permitted as a starting point
// but MUST be reviewed by a native speaker before the site goes live (launch
// gate).
export const bs: Messages = {
  "nav.home": "Početna",
  "nav.creators": "Kreatorke",
  "nav.cities": "Gradovi",
  "nav.free": "Besplatno",
  "nav.new": "Nove",
  "nav.best": "Najbolje",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...bsMarketing,
  ...bsDirectory,
  ...bsShared,
};
