import type { Messages } from "./index";
import { itMarketing } from "./it.marketing";
import { itDirectory } from "./it.directory";
import { itShared } from "./it.shared";

// Italian catalog. Machine-drafted entries are permitted as a starting point
// but MUST be reviewed by a native speaker before the site goes live (launch
// gate).
export const it: Messages = {
  "nav.home": "Home",
  "nav.creators": "Creatrici",
  "nav.cities": "Città",
  "nav.free": "Gratis",
  "nav.new": "Nuove",
  "nav.best": "Migliori",
  "nav.faq": "FAQ",
  "nav.contact": "Contatti",
  ...itMarketing,
  ...itDirectory,
  ...itShared,
};
