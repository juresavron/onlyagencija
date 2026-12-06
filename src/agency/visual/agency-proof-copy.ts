import type { VisualMarketId } from "./copy";

export type AgencyProofCopy = {
  eyebrow: string;
  title: string;
  reportedNote: string;
  labels: Record<"creators" | "subscribers" | "experience" | "team", string>;
};

/** Native labels for figures supplied by Onlytop Agency. */
export const agencyProofCopy: Record<VisualMarketId, AgencyProofCopy> = {
  argentina: {
    eyebrow: "Conocé la agencia",
    title: "Onlytop, en números.",
    reportedNote:
      "Cifras de toda la agencia, proporcionadas por Onlytop Agency.",
    labels: {
      creators: "Creadoras y creadores",
      subscribers: "Suscriptores",
      experience: "Años en el sector",
      team: "Integrantes del equipo",
    },
  },
  spain: {
    eyebrow: "Conoce la agencia",
    title: "Onlytop, en cifras.",
    reportedNote:
      "Cifras de toda la agencia, proporcionadas por Onlytop Agency.",
    labels: {
      creators: "Creadoras y creadores",
      subscribers: "Suscriptores",
      experience: "Años en el sector",
      team: "Miembros del equipo",
    },
  },
  ukraine: {
    eyebrow: "Про агенцію",
    title: "Onlytop у цифрах.",
    reportedNote: "Дані всієї агенції, надані Onlytop Agency.",
    labels: {
      creators: "Авторок і авторів",
      subscribers: "Підписників",
      experience: "Роки в індустрії",
      team: "Учасники команди",
    },
  },
  romania: {
    eyebrow: "Despre agenție",
    title: "Onlytop, în cifre.",
    reportedNote: "Cifre pentru întreaga agenție, furnizate de Onlytop Agency.",
    labels: {
      creators: "Creatoare și creatori",
      subscribers: "Abonați",
      experience: "Ani în industrie",
      team: "Membri ai echipei",
    },
  },
  portugal: {
    eyebrow: "Conhece a agência",
    title: "A Onlytop em números.",
    reportedNote: "Números de toda a agência, fornecidos pela Onlytop Agency.",
    labels: {
      creators: "Criadoras e criadores",
      subscribers: "Subscritores",
      experience: "Anos no setor",
      team: "Membros da equipa",
    },
  },
  poland: {
    eyebrow: "Poznaj agencję",
    title: "Onlytop w liczbach.",
    reportedNote: "Dane całej agencji, podane przez Onlytop Agency.",
    labels: {
      creators: "Twórczynie i twórcy",
      subscribers: "Subskrybenci",
      experience: "Lata w branży",
      team: "Osoby w zespole",
    },
  },
  greece: {
    eyebrow: "Γνώρισε την Onlytop",
    title: "Η Onlytop σε αριθμούς.",
    reportedNote:
      "Στοιχεία για την Onlytop Agency συνολικά, όπως τα δηλώνει η εταιρεία.",
    labels: {
      creators: "Δημιουργοί",
      subscribers: "Συνδρομητές",
      experience: "Χρόνια στον κλάδο",
      team: "Μέλη της ομάδας",
    },
  },
  "united-kingdom": {
    eyebrow: "Behind the agency",
    title: "Onlytop, in numbers.",
    reportedNote: "Agency-wide figures, reported by Onlytop Agency.",
    labels: {
      creators: "Creators",
      subscribers: "Subscribers",
      experience: "Years in the industry",
      team: "Team members",
    },
  },
};

export function getAgencyProofCopy(marketId: string): AgencyProofCopy {
  if (!Object.hasOwn(agencyProofCopy, marketId)) {
    throw new Error("Unknown agency proof market.");
  }
  return agencyProofCopy[marketId as VisualMarketId];
}
