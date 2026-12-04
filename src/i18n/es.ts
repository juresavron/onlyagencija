import type { Messages } from "./index";
import { esMarketing } from "./es.marketing";
import { esDirectory } from "./es.directory";
import { esShared } from "./es.shared";

// Spanish (Spain) catalog — European Castilian voice (a separate Mexican
// Spanish catalog carries the Latin American voice). Machine-drafted entries
// are permitted as a starting point but MUST be reviewed by a native speaker
// before the site goes live (launch gate).
export const es: Messages = {
  "nav.home": "Inicio",
  "nav.creators": "Creadoras",
  "nav.cities": "Ciudades",
  "nav.free": "Gratis",
  "nav.new": "Nuevas",
  "nav.best": "Mejores",
  "nav.faq": "FAQ",
  "nav.contact": "Contacto",
  ...esMarketing,
  ...esDirectory,
  ...esShared,
};
