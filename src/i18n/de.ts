import type { Messages } from "./index";
import { deMarketing } from "./de.marketing";
import { deDirectory } from "./de.directory";
import { deShared } from "./de.shared";

// German catalog — one country-neutral catalog for the DE/AT/CH tenants.
// Machine-drafted entries are permitted as a starting point but MUST be
// reviewed by a native speaker before the site goes live (launch gate).
export const de: Messages = {
  "nav.home": "Start",
  "nav.creators": "Models",
  "nav.cities": "Städte",
  "nav.free": "Gratis",
  "nav.new": "Neu",
  "nav.best": "Top",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...deMarketing,
  ...deDirectory,
  ...deShared,
};
