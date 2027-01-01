import type { VisualMarketId } from "./copy";

export type RecruitmentCopy = {
  eyebrow: string;
  title: string;
  description: string;
  statusLabel: string;
  actionLabel: string;
  shortLabel: string;
};

/** Three places across the whole agency, as confirmed by the operator. */
export const recruitmentCopy: Record<VisualMarketId, RecruitmentCopy> = {
  argentina: {
    eyebrow: "Solicitudes abiertas",
    title: "Hablemos de tu proyecto",
    description:
      "En diciembre de 2026 anunciamos tres incorporaciones para toda Onlytop Agency. Consultá la disponibilidad actual antes de enviar fotos.",
    statusLabel: "Solo para mayores de 18 años. Podés consultar sin fotos.",
    actionLabel: "Presentar solicitud",
    shortLabel: "Solicitar colaboración",
  },
  spain: {
    eyebrow: "Solicitudes abiertas",
    title: "Hablemos de tu proyecto",
    description:
      "En diciembre de 2026 anunciamos tres incorporaciones para toda Onlytop Agency. Consulta la disponibilidad actual antes de enviar fotos.",
    statusLabel: "Solo para mayores de 18 años. Puedes consultar sin fotos.",
    actionLabel: "Presentar solicitud",
    shortLabel: "Solicitar colaboración",
  },
  ukraine: {
    eyebrow: "Приймання заявок відкрито",
    title: "Обговорімо ваші плани",
    description:
      "У грудні 2026 року ми оголосили про три місця для всієї Onlytop Agency. Уточніть наявність вільних місць перед надсиланням фото.",
    statusLabel: "Лише для повнолітніх (18+). Перше звернення без фото.",
    actionLabel: "Подати заявку",
    shortLabel: "Подати заявку",
  },
  romania: {
    eyebrow: "Înscrieri deschise",
    title: "Hai să discutăm despre proiectul tău",
    description:
      "În decembrie 2026 am anunțat trei locuri pentru întreaga Onlytop Agency. Întreabă ce locuri mai sunt disponibile înainte de a trimite fotografii.",
    statusLabel:
      "Doar pentru adulți (18+). Prima discuție nu necesită fotografii.",
    actionLabel: "Trimite o cerere",
    shortLabel: "Aplică",
  },
  portugal: {
    eyebrow: "Candidaturas abertas",
    title: "Vamos falar do teu projeto",
    description:
      "Em dezembro de 2026 anunciámos três lugares para toda a Onlytop Agency. Confirma a disponibilidade atual antes de enviares fotografias.",
    statusLabel:
      "Apenas para maiores de 18 anos. Podes pedir informações sem fotografias.",
    actionLabel: "Apresentar candidatura",
    shortLabel: "Candidatar-me",
  },
  poland: {
    eyebrow: "Przyjmujemy zgłoszenia",
    title: "Porozmawiajmy o Twoim projekcie",
    description:
      "W grudniu 2026 r. ogłosiliśmy trzy miejsca w całej Onlytop Agency. Zapytaj o aktualną dostępność przed przesłaniem zdjęć.",
    statusLabel:
      "Tylko dla osób pełnoletnich (18+). Pierwszy kontakt bez zdjęć.",
    actionLabel: "Wyślij zgłoszenie",
    shortLabel: "Zgłoś się",
  },
  greece: {
    eyebrow: "Οι αιτήσεις είναι ανοιχτές",
    title: "Ας συζητήσουμε το σχέδιό σου",
    description:
      "Τον Δεκέμβριο του 2026 ανακοινώσαμε θέσεις για τρία νέα μοντέλα συνολικά για το πρακτορείο. Ρώτησε για τη σημερινή διαθεσιμότητα πριν στείλεις φωτογραφίες.",
    statusLabel:
      "Μόνο για ενήλικες (18+). Πρώτη επικοινωνία χωρίς φωτογραφίες.",
    actionLabel: "Υποβολή αίτησης",
    shortLabel: "Κάνε αίτηση",
  },
  "united-kingdom": {
    eyebrow: "Applications open",
    title: "Talk to us about your plans",
    description:
      "In December 2026 we announced places for three new models across Onlytop Agency. Ask about current availability before sharing photos.",
    statusLabel: "Adults only (18+). You can ask a question without photos.",
    actionLabel: "Apply to Onlytop",
    shortLabel: "Apply",
  },
};

export function getRecruitmentCopy(marketId: string): RecruitmentCopy {
  if (!Object.hasOwn(recruitmentCopy, marketId)) {
    throw new Error("Unknown agency recruitment market.");
  }
  return recruitmentCopy[marketId as VisualMarketId];
}
