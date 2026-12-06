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
    title: "Seleccionamos a tres modelos",
    description:
      "Son tres incorporaciones para toda Onlytop Agency y la selección está en marcha. Contanos qué contenido hacés y qué apoyo buscás.",
    statusLabel: "Selección en marcha",
    actionLabel: "Presentar solicitud",
    shortLabel: "Solicitar colaboración",
  },
  spain: {
    eyebrow: "Solicitudes abiertas",
    title: "Seleccionamos a tres modelos",
    description:
      "Son tres incorporaciones para toda Onlytop Agency y la selección está en marcha. Cuéntanos qué contenido creas y qué apoyo buscas.",
    statusLabel: "Selección en marcha",
    actionLabel: "Presentar solicitud",
    shortLabel: "Solicitar colaboración",
  },
  ukraine: {
    eyebrow: "Приймання заявок відкрито",
    title: "Відбираємо трьох нових моделей",
    description:
      "Це три місця для всієї Onlytop Agency, і відбір уже триває. Розкажіть про свій контент і про те, яка підтримка вам потрібна.",
    statusLabel: "Відбір триває",
    actionLabel: "Подати заявку",
    shortLabel: "Подати заявку",
  },
  romania: {
    eyebrow: "Înscrieri deschise",
    title: "Selectăm trei modele noi",
    description:
      "Cele trei locuri sunt pentru întreaga Onlytop Agency, iar selecția este în curs. Spune-ne ce conținut creezi și de ce sprijin ai nevoie.",
    statusLabel: "Selecție în curs",
    actionLabel: "Trimite o cerere",
    shortLabel: "Aplică",
  },
  portugal: {
    eyebrow: "Candidaturas abertas",
    title: "Selecionamos três novos modelos",
    description:
      "São três lugares para toda a Onlytop Agency e a seleção está em curso. Conta-nos que conteúdos crias e que apoio procuras.",
    statusLabel: "Seleção em curso",
    actionLabel: "Apresentar candidatura",
    shortLabel: "Candidatar-me",
  },
  poland: {
    eyebrow: "Przyjmujemy zgłoszenia",
    title: "Trzy nowe miejsca w Onlytop",
    description:
      "W całej Onlytop Agency wybieramy trzy nowe osoby do współpracy. Selekcja już trwa. Opowiedz nam o swoich treściach i potrzebnym wsparciu.",
    statusLabel: "Selekcja w toku",
    actionLabel: "Wyślij zgłoszenie",
    shortLabel: "Zgłoś się",
  },
  greece: {
    eyebrow: "Οι αιτήσεις είναι ανοιχτές",
    title: "Τρεις νέες θέσεις στην Onlytop",
    description:
      "Η Onlytop Agency επιλέγει τρία νέα μοντέλα συνολικά για το πρακτορείο. Η επιλογή βρίσκεται σε εξέλιξη. Πες μας για το περιεχόμενό σου και την υποστήριξη που χρειάζεσαι.",
    statusLabel: "Η επιλογή βρίσκεται σε εξέλιξη",
    actionLabel: "Υποβολή αίτησης",
    shortLabel: "Κάνε αίτηση",
  },
  "united-kingdom": {
    eyebrow: "Applications open",
    title: "Three places for new models",
    description:
      "Selection is underway for three new models across Onlytop Agency. Tell us about your content and the support you need.",
    statusLabel: "Selection in progress",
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
