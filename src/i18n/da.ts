import type { Messages } from "./index";
import { daMarketing } from "./da.marketing";
import { daDirectory } from "./da.directory";
import { daShared } from "./da.shared";

// Danish catalog.
export const da: Messages = {
  "nav.home": "Hjem",
  "nav.creators": "Modeller",
  "nav.cities": "Byer",
  "nav.free": "Gratis",
  "nav.new": "Nye",
  "nav.best": "Top",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...daMarketing,
  ...daDirectory,
  ...daShared,
};
