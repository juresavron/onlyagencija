import type { Messages } from "./index";
import { esMxMarketing } from "./es-mx.marketing";
import { esMxDirectory } from "./es-mx.directory";
import { esMxShared } from "./es-mx.shared";

// Mexican Spanish (es-MX) catalog — separate voice from the European Spanish
// catalog. Machine-drafted entries are permitted as a starting point but MUST
// be reviewed by a native speaker before the site goes live (launch gate).
export const esMX: Messages = {
  "nav.home": "Inicio",
  "nav.creators": "Creadoras",
  "nav.cities": "Ciudades",
  "nav.free": "Gratis",
  "nav.new": "Nuevas",
  "nav.best": "Mejores",
  "nav.faq": "FAQ",
  "nav.contact": "Contacto",
  ...esMxMarketing,
  ...esMxDirectory,
  ...esMxShared,
};
