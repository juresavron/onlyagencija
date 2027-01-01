import { useState } from "react";
import { compareFees } from "./offer-cost";

const presets = {
  "united-kingdom": {
    title: "Which quote leaves you more?",
    note: "Try the same payout with a fixed fee or a commission before and after deductions. The examples are illustrative, before tax. Only your browser uses these figures.",
    labels: [
      "Gross receipts",
      "Deductions and refunds",
      "Commission (%)",
      "Fixed fee",
      "Approved costs",
    ],
    rows: ["Fixed fee", "% of gross", "% after deductions"],
    price: "Total cost",
    keep: "You keep",
    error:
      "Use nonnegative amounts with up to two decimals. Deductions cannot exceed receipts and commission cannot exceed 100%.",
    reset: "Reset example",
    values: ["1000", "200", "25", "160", "0"],
  },
  argentina: {
    title: "¿Qué propuesta te deja más?",
    note: "Compará el mismo ingreso con un fijo o con una comisión antes y después de descuentos. Ejemplo antes de impuestos. Los importes se calculan solo en tu navegador.",
    labels: [
      "Ventas brutas",
      "Descuentos y devoluciones",
      "Comisión (%)",
      "Honorario fijo",
      "Gastos aprobados",
    ],
    rows: ["Fijo", "% sobre bruto", "% sobre neto"],
    price: "Costo total",
    keep: "Te queda",
    error:
      "Ingresá importes positivos o cero con hasta dos decimales. Los descuentos no pueden superar las ventas ni la comisión el 100 %.",
    reset: "Restablecer ejemplo",
    values: ["1000", "200", "25", "180", "30"],
  },
  poland: {
    title: "Przy której ofercie zostanie Ci więcej?",
    note: "Porównaj stałą opłatę z prowizją przed potrąceniami i po nich. To przykłady przed podatkami. Obliczenia odbywają się tylko w Twojej przeglądarce.",
    labels: [
      "Wpłaty brutto",
      "Potrącenia i zwroty",
      "Prowizja (%)",
      "Stała opłata",
      "Uzgodnione wydatki",
    ],
    rows: ["Stała opłata", "% od brutto", "% po potrąceniach"],
    price: "Łączny koszt",
    keep: "Zostaje dla Ciebie",
    error:
      "Wpisz kwoty od zera z maksymalnie dwoma miejscami po przecinku. Potrącenia nie mogą przekroczyć wpłat, a prowizja 100%.",
    reset: "Przywróć przykład",
    values: ["5000", "1000", "12", "450", "80"],
  },
};
export function FeeCalculator({ market }: { market: string }) {
  if (!Object.hasOwn(presets, market)) return null;
  const id = market as keyof typeof presets;
  return <Calculator key={id} id={id} />;
}
function Calculator({ id }: { id: keyof typeof presets }) {
  const copy = presets[id];
  const [values, set] = useState(copy.values);
  const currency = id === "poland" ? "PLN" : "USD";
  const amount = (x: number) =>
    currency +
    " " +
    x.toFixed(2).replace(".", id === "united-kingdom" ? "." : ",");
  const result = compareFees(values);
  return (
    <section
      id="fee-calculator"
      className="card-base mb-8 p-5 sm:p-7 scroll-mt-24"
      aria-labelledby="calc-title"
    >
      <h2 className="h3" id="calc-title">
        {copy.title}
      </h2>
      <p className="copy mt-2">{copy.note}</p>
      <div className="grid gap-4 my-5 sm:grid-cols-2">
        {copy.labels.map((label, i) => (
          <label className="field-label min-w-0" key={label}>
            {label} {i !== 2 && "(" + currency + ")"}
            <input
              className="input mt-2 w-full"
              type="text"
              inputMode="decimal"
              maxLength={11}
              autoComplete="off"
              value={values[i]}
              onChange={(e) =>
                set(values.map((v, j) => (i === j ? e.target.value : v)))
              }
            />
          </label>
        ))}
        <button
          type="button"
          className="btn btn-secondary self-end"
          onClick={() => set(copy.values)}
        >
          {copy.reset}
        </button>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {result ? (
          result.map((r, i) => (
            <div
              key={i}
              className="flex flex-wrap gap-y-1 gap-x-4 justify-between border-t border-border py-3 items-center"
            >
              <div>
                <h3 className="font-semibold">{copy.rows[i]}</h3>
                <span className="caption">
                  {copy.price} · {amount(r.total)}
                </span>
              </div>
              <div className="min-w-0">
                <span className="caption">{copy.keep}</span>
                <output className="block font-bold tabular-nums break-words">
                  {amount(r.remaining)}
                </output>
              </div>
            </div>
          ))
        ) : (
          <p className="field-error">{copy.error}</p>
        )}
      </div>
    </section>
  );
}
