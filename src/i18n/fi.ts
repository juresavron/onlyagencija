import type { Messages } from "./index";
import { fiMarketing } from "./fi.marketing";
import { fiDirectory } from "./fi.directory";
import { fiShared } from "./fi.shared";

// Finnish catalog.
export const fi: Messages = {
  "nav.home": "Etusivu",
  "nav.creators": "Mallit",
  "nav.cities": "Kaupungit",
  "nav.free": "Ilmaiset",
  "nav.new": "Uudet",
  "nav.best": "Parhaat",
  "nav.faq": "UKK",
  "nav.contact": "Yhteystiedot",
  ...fiMarketing,
  ...fiDirectory,
  ...fiShared,
};
