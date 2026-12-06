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
    eyebrow: "Alcance internacional",
    title: "Acceso a 25 mercados",
    description:
      "Trabajar con Onlytop Agency te da acceso a los 25 mercados de la red Onlyworld.",
    navLabel: "Servicios y guías en tu idioma",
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
    eyebrow: "Alcance internacional",
    title: "Acceso a 25 mercados",
    description:
      "Trabajar con Onlytop Agency te da acceso a los 25 mercados de la red Onlyworld.",
    navLabel: "Servicios y guías en tu idioma",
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
    eyebrow: "Міжнародне охоплення",
    title: "Доступ до 25 ринків",
    description:
      "Співпрацюючи з Onlytop Agency, ви отримуєте доступ до всіх 25 ринків мережі Onlyworld.",
    navLabel: "Послуги та матеріали вашою мовою",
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
    eyebrow: "Acoperire internațională",
    title: "Acces la 25 de piețe",
    description:
      "Colaborarea cu Onlytop Agency îți oferă acces la toate cele 25 de piețe din rețeaua Onlyworld.",
    navLabel: "Servicii și ghiduri în limba ta",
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
    eyebrow: "Presença internacional",
    title: "Acesso a 25 mercados",
    description:
      "Trabalhar com a Onlytop Agency dá-te acesso aos 25 mercados da rede Onlyworld.",
    navLabel: "Serviços e guias na tua língua",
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
    eyebrow: "Zasięg międzynarodowy",
    title: "Dostęp do 25 rynków",
    description:
      "Współpraca z Onlytop Agency daje Ci dostęp do wszystkich 25 rynków sieci Onlyworld.",
    navLabel: "Usługi i poradniki w Twoim języku",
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
    eyebrow: "Διεθνής παρουσία",
    title: "Πρόσβαση σε 25 αγορές",
    description:
      "Η συνεργασία με το Onlytop Agency σου δίνει πρόσβαση και στις 25 αγορές του δικτύου Onlyworld.",
    navLabel: "Υπηρεσίες και οδηγοί στη γλώσσα σου",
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
    eyebrow: "International reach",
    title: "Access to 25 markets",
    description:
      "Working with Onlytop Agency gives you access to all 25 markets in the Onlyworld network.",
    navLabel: "Services and guides in your language",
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
