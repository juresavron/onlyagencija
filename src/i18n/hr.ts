import type { Messages } from "./index";
import { hrMarketing } from "./hr.marketing";
import { hrDirectory } from "./hr.directory";
import { hrShared } from "./hr.shared";

// Croatian catalog. Machine-drafted entries are permitted as a starting point
// but MUST be reviewed by a native speaker before the site goes live (launch
// gate).
export const hr: Messages = {
  "nav.home": "Početna",
  "nav.creators": "Kreatorice",
  "nav.cities": "Gradovi",
  "nav.free": "Besplatno",
  "nav.new": "Nove",
  "nav.best": "Najbolje",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...hrMarketing,
  ...hrDirectory,
  ...hrShared,
};
