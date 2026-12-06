import type { VisualMarketId } from "./copy";

export type AgencyReachCopy = {
  eyebrow: string;
  title: string;
  description: string;
  navLabel: string;
  marketLabels: Record<VisualMarketId, string>;
  linkLabel?: string;
};

/** Country names follow the viewer's language, not the destination language. */
export const agencyReachCopy: Record<VisualMarketId, AgencyReachCopy> = {
  argentina: {
    eyebrow: "Nuestros mercados",
    title: "Elegí tu país",
    description: "Conocé los servicios y leé las guías en tu idioma.",
    navLabel: "Mercados de la agencia",
    marketLabels: {
      argentina: "Argentina",
      spain: "España",
      ukraine: "Ucrania",
      romania: "Rumania",
      portugal: "Portugal",
      poland: "Polonia",
      greece: "Grecia",
      "united-kingdom": "Reino Unido",
    },
    linkLabel: "Ver servicios y guías",
  },
  spain: {
    eyebrow: "Nuestros mercados",
    title: "Elige tu país",
    description: "Conoce los servicios y lee las guías en tu idioma.",
    navLabel: "Mercados de la agencia",
    marketLabels: {
      argentina: "Argentina",
      spain: "España",
      ukraine: "Ucrania",
      romania: "Rumanía",
      portugal: "Portugal",
      poland: "Polonia",
      greece: "Grecia",
      "united-kingdom": "Reino Unido",
    },
    linkLabel: "Ver servicios y guías",
  },
  ukraine: {
    eyebrow: "Наші ринки",
    title: "Оберіть свою країну",
    description: "Дізнайтеся про послуги та читайте матеріали своєю мовою.",
    navLabel: "Ринки агенції",
    marketLabels: {
      argentina: "Аргентина",
      spain: "Іспанія",
      ukraine: "Україна",
      romania: "Румунія",
      portugal: "Португалія",
      poland: "Польща",
      greece: "Греція",
      "united-kingdom": "Велика Британія",
    },
    linkLabel: "Переглянути послуги й матеріали",
  },
  romania: {
    eyebrow: "Piețele noastre",
    title: "Alege țara ta",
    description:
      "Află mai multe despre servicii și citește ghidurile în limba ta.",
    navLabel: "Piețele agenției",
    marketLabels: {
      argentina: "Argentina",
      spain: "Spania",
      ukraine: "Ucraina",
      romania: "România",
      portugal: "Portugalia",
      poland: "Polonia",
      greece: "Grecia",
      "united-kingdom": "Regatul Unit",
    },
    linkLabel: "Vezi serviciile și ghidurile",
  },
  portugal: {
    eyebrow: "Os nossos mercados",
    title: "Escolhe o teu país",
    description: "Conhece os serviços e lê os guias na tua língua.",
    navLabel: "Mercados da agência",
    marketLabels: {
      argentina: "Argentina",
      spain: "Espanha",
      ukraine: "Ucrânia",
      romania: "Roménia",
      portugal: "Portugal",
      poland: "Polónia",
      greece: "Grécia",
      "united-kingdom": "Reino Unido",
    },
    linkLabel: "Ver serviços e guias",
  },
  poland: {
    eyebrow: "Nasze rynki",
    title: "Wybierz swój kraj",
    description: "Poznaj usługi i przeczytaj poradniki w swoim języku.",
    navLabel: "Rynki agencji",
    marketLabels: {
      argentina: "Argentyna",
      spain: "Hiszpania",
      ukraine: "Ukraina",
      romania: "Rumunia",
      portugal: "Portugalia",
      poland: "Polska",
      greece: "Grecja",
      "united-kingdom": "Wielka Brytania",
    },
    linkLabel: "Zobacz usługi i poradniki",
  },
  greece: {
    eyebrow: "Οι αγορές μας",
    title: "Επίλεξε τη χώρα σου",
    description:
      "Μάθε για τις υπηρεσίες μας και διάβασε τους οδηγούς στη γλώσσα σου.",
    navLabel: "Αγορές του agency",
    marketLabels: {
      argentina: "Αργεντινή",
      spain: "Ισπανία",
      ukraine: "Ουκρανία",
      romania: "Ρουμανία",
      portugal: "Πορτογαλία",
      poland: "Πολωνία",
      greece: "Ελλάδα",
      "united-kingdom": "Ηνωμένο Βασίλειο",
    },
    linkLabel: "Δες υπηρεσίες και οδηγούς",
  },
  "united-kingdom": {
    eyebrow: "Our markets",
    title: "Choose your country",
    description: "Read about our services and find guides in your language.",
    navLabel: "Agency markets",
    marketLabels: {
      argentina: "Argentina",
      spain: "Spain",
      ukraine: "Ukraine",
      romania: "Romania",
      portugal: "Portugal",
      poland: "Poland",
      greece: "Greece",
      "united-kingdom": "United Kingdom",
    },
    linkLabel: "Explore services and guides",
  },
};

export function getAgencyReachCopy(marketId: string): AgencyReachCopy {
  if (!Object.hasOwn(agencyReachCopy, marketId)) {
    throw new Error("Unknown agency reach market.");
  }
  return agencyReachCopy[marketId as VisualMarketId];
}
