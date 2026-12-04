import type { Messages } from "./index";
import { nbMarketing } from "./nb.marketing";
import { nbDirectory } from "./nb.directory";
import { nbShared } from "./nb.shared";

// Norwegian Bokmål catalog (nb), serving the Norway tenant. Machine-drafted
// from the English source: the strings are a usable starting point but MUST be
// reviewed by a native speaker before the site goes live (launch gate).
export const nb: Messages = {
  "nav.home": "Hjem",
  "nav.creators": "Modeller",
  "nav.cities": "Byer",
  "nav.free": "Gratis",
  "nav.new": "Nye",
  "nav.best": "Topp",
  "nav.faq": "FAQ",
  "nav.contact": "Kontakt",
  ...nbMarketing,
  ...nbDirectory,
  ...nbShared,
};
