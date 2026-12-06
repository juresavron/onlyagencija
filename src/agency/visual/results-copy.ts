import type { VisualMarketId } from "./copy";

/** Original supplied screenshots; the presentation never changes their pixels. */
export const resultStatements = [
  {
    id: "july-2022",
    src: "/agency/results/statement-july-2022.jpg",
    width: 591,
    height: 1144,
    from: "2022-07-01",
    to: "2022-07-31",
    monthly: true,
    netUsd: 47913.68,
  },
  {
    id: "october-2025-february-2026",
    src: "/agency/results/statement-october-2025-february-2026.png",
    width: 489,
    height: 627,
    from: "2025-10-01",
    to: "2026-02-20",
    monthly: false,
    netUsd: 26656.37,
  },
  {
    id: "june-2022-march-2023",
    src: "/agency/results/statement-june-2022-march-2023.png",
    width: 633,
    height: 603,
    from: "2022-06-27",
    to: "2023-03-26",
    monthly: false,
    netUsd: 262471.41,
  },
] as const;

export type ResultStatement = (typeof resultStatements)[number];

// Intl runtimes use different nonbreaking/thin spaces for the same date label.
// Use ordinary spaces so server and browser render identical hydration text.
function normalizeDateWhitespace(value: string) {
  return value.replace(/\s+/gu, " ").trim();
}

export function statementPeriod(statement: ResultStatement, locale: string) {
  const date = new Date(`${statement.from}T12:00:00Z`);
  if (statement.monthly) {
    return normalizeDateWhitespace(
      new Intl.DateTimeFormat(locale, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(date),
    );
  }
  const format = new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  return normalizeDateWhitespace(
    format.formatRange(date, new Date(`${statement.to}T12:00:00Z`)),
  );
}

export function statementAmount(statement: ResultStatement, locale: string) {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    currencyDisplay: "code",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(statement.netUsd);
}

export type ResultsCopy = {
  eyebrow: string;
  title: string;
  description: string;
  netLabel: string;
  periodLabel: string;
  statementLabel: string;
  openLabel: string;
  closeLabel: string;
  note: string;
};

/** Labels for the original statements supplied by Only Agency. */
export const resultsCopy: Record<VisualMarketId, ResultsCopy> = {
  argentina: {
    eyebrow: "Resultados",
    title: "Una selección de resultados",
    description:
      "Estados de cuenta seleccionados y compartidos por Only Agency.",
    netLabel: "Ingresos netos",
    periodLabel: "Período",
    statementLabel: "Estado de cuenta",
    openLabel: "Ampliar estado de cuenta",
    closeLabel: "Cerrar",
    note: "Los períodos son distintos y no representan un único ingreso mensual. Los resultados mostrados no garantizan ingresos futuros.",
  },
  spain: {
    eyebrow: "Resultados",
    title: "Una selección de resultados",
    description: "Extractos seleccionados y compartidos por Only Agency.",
    netLabel: "Ingresos netos",
    periodLabel: "Periodo",
    statementLabel: "Extracto",
    openLabel: "Ampliar extracto",
    closeLabel: "Cerrar",
    note: "Los periodos son distintos y no representan un único ingreso mensual. Los resultados mostrados no garantizan ingresos futuros.",
  },
  ukraine: {
    eyebrow: "Результати",
    title: "Вибрані результати",
    description: "Вибрані фінансові звіти, надані Only Agency.",
    netLabel: "Чистий дохід",
    periodLabel: "Період",
    statementLabel: "Фінансовий звіт",
    openLabel: "Збільшити звіт",
    closeLabel: "Закрити",
    note: "Звіти охоплюють різні періоди й не відображають один місячний дохід. Показані результати не гарантують майбутніх доходів.",
  },
  romania: {
    eyebrow: "Rezultate",
    title: "Rezultate selectate",
    description: "Extrase selectate și furnizate de Only Agency.",
    netLabel: "Venit net",
    periodLabel: "Perioadă",
    statementLabel: "Extras",
    openLabel: "Mărește extrasul",
    closeLabel: "Închide",
    note: "Extrasele acoperă perioade diferite și nu reprezintă un singur venit lunar. Rezultatele prezentate nu garantează venituri viitoare.",
  },
  portugal: {
    eyebrow: "Resultados",
    title: "Resultados selecionados",
    description: "Extratos selecionados e partilhados pela Only Agency.",
    netLabel: "Receita líquida",
    periodLabel: "Período",
    statementLabel: "Extrato",
    openLabel: "Ampliar extrato",
    closeLabel: "Fechar",
    note: "Os extratos abrangem períodos diferentes e não representam um único rendimento mensal. Os resultados apresentados não garantem rendimentos futuros.",
  },
  poland: {
    eyebrow: "Wyniki",
    title: "Wybrane wyniki",
    description: "Wybrane zestawienia udostępnione przez Only Agency.",
    netLabel: "Przychód netto",
    periodLabel: "Okres",
    statementLabel: "Zestawienie",
    openLabel: "Powiększ zestawienie",
    closeLabel: "Zamknij",
    note: "Zestawienia obejmują różne okresy i nie pokazują jednego miesięcznego przychodu. Przedstawione wyniki nie gwarantują przyszłych przychodów.",
  },
  greece: {
    eyebrow: "Αποτελέσματα",
    title: "Επιλεγμένα αποτελέσματα",
    description:
      "Επιλεγμένες καταστάσεις εσόδων που κοινοποίησε η Only Agency.",
    netLabel: "Καθαρά έσοδα",
    periodLabel: "Περίοδος",
    statementLabel: "Κατάσταση εσόδων",
    openLabel: "Μεγέθυνση κατάστασης",
    closeLabel: "Κλείσιμο",
    note: "Οι καταστάσεις αφορούν διαφορετικές περιόδους και δεν αντιπροσωπεύουν ένα μηνιαίο εισόδημα. Τα αποτελέσματα που παρουσιάζονται δεν εγγυώνται μελλοντικά έσοδα.",
  },
  "united-kingdom": {
    eyebrow: "Results",
    title: "Selected results",
    description: "Selected statements shared by Only Agency.",
    netLabel: "Net earnings",
    periodLabel: "Period",
    statementLabel: "Statement",
    openLabel: "Enlarge statement",
    closeLabel: "Close",
    note: "The statements cover different periods, not a single monthly income. Results shown do not guarantee future earnings.",
  },
};

export function getResultsCopy(marketId: string): ResultsCopy {
  if (!Object.hasOwn(resultsCopy, marketId)) {
    throw new Error("Unknown agency results market.");
  }
  return resultsCopy[marketId as VisualMarketId];
}
