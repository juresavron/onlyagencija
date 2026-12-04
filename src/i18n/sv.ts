import type { Messages } from "./index";
import { svMarketing } from "./sv.marketing";
import { svDirectory } from "./sv.directory";
import { svShared } from "./sv.shared";

// Swedish catalog (sv), serving the Sweden tenant. Machine-drafted from the
// English source: the strings are a usable starting point but MUST be reviewed
// by a native speaker before the site goes live (launch gate).
export const sv: Messages = {
  "nav.home": "Hem",
  "nav.creators": "Modeller",
  "nav.cities": "Städer",
  "nav.free": "Gratis",
  "nav.new": "Nya",
  "nav.best": "Topp",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...svMarketing,
  ...svDirectory,
  ...svShared,
};
