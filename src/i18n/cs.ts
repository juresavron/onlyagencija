import type { Messages } from "./index";
import { csMarketing } from "./cs.marketing";
import { csDirectory } from "./cs.directory";
import { csShared } from "./cs.shared";

// Czech catalog.
export const cs: Messages = {
  "nav.home": "Domů",
  "nav.creators": "Modelky",
  "nav.cities": "Města",
  "nav.free": "Zdarma",
  "nav.new": "Nové",
  "nav.best": "Nejlepší",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...csMarketing,
  ...csDirectory,
  ...csShared,
};
