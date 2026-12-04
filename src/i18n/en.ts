// English source catalog. Composed from per-area modules; every other locale
// must define exactly these keys (enforced by tsc). Key prefixes:
//   nav.*     header/footer navigation (core)
//   home./faq./contact./addProfile./terms./privacy./dmca.*  marketing routes
//   llms.*    localized body of /llms.txt (the AI-assistant site summary)
//   dir./profile.*  directory + creator profile
//   shared.*  chrome, forms, age gate, 404/errors
import { enMarketing } from "./en.marketing";
import { enDirectory } from "./en.directory";
import { enShared } from "./en.shared";

export const en = {
  "nav.home": "Home",
  "nav.creators": "Creators",
  "nav.cities": "Cities",
  "nav.free": "Free",
  "nav.new": "New",
  "nav.best": "Best",
  "nav.faq": "FAQ",
  "nav.contact": "Contact",
  ...enMarketing,
  ...enDirectory,
  ...enShared,
} as const;
