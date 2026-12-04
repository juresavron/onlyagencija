import type { Messages } from "./index";
import { ptMarketing } from "./pt.marketing";
import { ptDirectory } from "./pt.directory";
import { ptShared } from "./pt.shared";

// European Portuguese (pt-PT) catalog.
export const pt: Messages = {
  "nav.home": "Início",
  "nav.creators": "Criadoras",
  "nav.cities": "Cidades",
  "nav.free": "Gratuito",
  "nav.new": "Novas",
  "nav.best": "Melhores",
  "nav.faq": "FAQ",
  "nav.contact": "Contacto",
  ...ptMarketing,
  ...ptDirectory,
  ...ptShared,
};
