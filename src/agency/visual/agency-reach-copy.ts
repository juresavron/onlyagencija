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
    title: "Una agencia. Ocho mercados.",
    description: "Explorá los servicios y las guías para tu mercado.",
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
    title: "Una agencia. Ocho mercados.",
    description: "Explora los servicios y las guías para tu mercado.",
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
    title: "Одна агенція. Вісім ринків.",
    description: "Перегляньте послуги й матеріали для вашого ринку.",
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
    title: "O agenție. Opt piețe.",
    description: "Explorează serviciile și ghidurile pentru țara ta.",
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
    title: "Uma agência. Oito mercados.",
    description: "Explora os serviços e os guias para o teu mercado.",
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
    title: "Jedna agencja. Osiem rynków.",
    description: "Poznaj usługi i poradniki dla swojego rynku.",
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
    title: "Ένα agency. Οκτώ αγορές.",
    description: "Δες τις υπηρεσίες και τους οδηγούς για τη χώρα σου.",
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
    title: "One agency. Eight markets.",
    description: "Explore our services and guides in your market.",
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
