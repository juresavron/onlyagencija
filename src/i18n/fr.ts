import type { Messages } from "./index";
import { frMarketing } from "./fr.marketing";
import { frDirectory } from "./fr.directory";
import { frShared } from "./fr.shared";

// French catalog.
export const fr: Messages = {
  "nav.home": "Accueil",
  "nav.creators": "Créatrices",
  "nav.cities": "Villes",
  "nav.free": "Gratuit",
  "nav.new": "Nouveautés",
  "nav.best": "Meilleures",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  ...frMarketing,
  ...frDirectory,
  ...frShared,
};
