import type { Messages } from "./index";
import { nlMarketing } from "./nl.marketing";
import { nlDirectory } from "./nl.directory";
import { nlShared } from "./nl.shared";

// Dutch catalog. Native Dutch copy for the Netherlands tenant.
export const nl: Messages = {
  "nav.home": "Home",
  "nav.creators": "Modellen",
  "nav.cities": "Steden",
  "nav.free": "Gratis",
  "nav.new": "Nieuw",
  "nav.best": "Top",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  ...nlMarketing,
  ...nlDirectory,
  ...nlShared,
};
