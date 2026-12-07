import { useEffect, useRef, useState } from "react";
import { getAgencyLocale } from "../locales";
import {
  getResultsCopy,
  resultStatements,
  statementAmount,
  statementPeriod,
  type ResultStatement,
} from "./results-copy";
import "./agency-results.css";

export default function AgencyResults({ marketId }: { marketId: string }) {
  const copy = getResultsCopy(marketId);
  const { locale } = getAgencyLocale(marketId);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<ResultStatement | null>(null);

  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [selected]);

  function closePreview() {
    dialog.current?.close();
  }

  function restorePreviewFocus() {
    setSelected(null);
    opener.current?.focus();
  }

  return (
    <section className="agency-results" aria-labelledby="agency-results-title">
      <div className="visual-container">
        <header className="agency-results-heading">
          <h2 className="h2 localized-market-anchor" id="agency-results-title">
            {copy.title}
          </h2>
          <p className="copy">{copy.description}</p>
        </header>
        <div className="agency-results-grid">
          {resultStatements.map((statement) => {
            const period = statementPeriod(statement, locale);
            const amount = statementAmount(statement, locale);
            const number = new Intl.NumberFormat(locale, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }).format(statement.netUsd);
            const imageDescription = `${copy.statementLabel}: ${period}. ${copy.netLabel}: ${amount}.`;
            return (
              <figure className="agency-result-card" key={statement.id}>
                <figcaption className="agency-result-caption">
                  <p className="agency-result-net-label">{copy.netLabel}</p>
                  <p className="agency-result-amount">
                    <span className="sr-only">{amount}</span>
                    <span className="agency-result-currency" aria-hidden="true">
                      USD
                    </span>
                    <span className="agency-result-number" aria-hidden="true">
                      {number}
                    </span>
                  </p>
                  <p className="agency-result-period">
                    <span className="sr-only">{copy.periodLabel}: </span>
                    {period}
                  </p>
                </figcaption>
                <button
                  type="button"
                  className="agency-result-preview"
                  aria-label={`${copy.openLabel}: ${period}`}
                  aria-haspopup="dialog"
                  onClick={(event) => {
                    opener.current = event.currentTarget;
                    setSelected(statement);
                  }}
                >
                  <span className="agency-result-media">
                    <img
                      src={statement.src}
                      alt={imageDescription}
                      width={statement.width}
                      height={statement.height}
                      loading="lazy"
                      decoding="async"
                    />
                    <span
                      className="agency-result-watermark"
                      aria-hidden="true"
                    >
                      Onlytop Agency
                    </span>
                  </span>
                  <span className="agency-result-open-label">
                    {copy.openLabel}
                  </span>
                </button>
              </figure>
            );
          })}
        </div>
        <p className="agency-results-note">{copy.note}</p>
      </div>
      <dialog
        ref={dialog}
        className="agency-results-dialog"
        aria-labelledby="agency-result-preview-title"
        onClose={restorePreviewFocus}
        onClick={(event) => {
          if (event.target === event.currentTarget) closePreview();
        }}
      >
        {selected && (
          <div className="agency-results-dialog-content">
            <header className="agency-results-dialog-heading">
              <div>
                <p className="agency-results-dialog-brand" aria-hidden="true">
                  Onlytop Agency
                </p>
                <h2 className="h3" id="agency-result-preview-title">
                  {copy.statementLabel}
                </h2>
                <p className="agency-result-period">
                  {statementPeriod(selected, locale)}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-secondary agency-results-close"
                autoFocus
                onClick={closePreview}
              >
                {copy.closeLabel}
              </button>
            </header>
            <div className="agency-results-dialog-media">
              <img
                src={selected.src}
                alt={`${copy.statementLabel}: ${statementPeriod(selected, locale)}. ${copy.netLabel}: ${statementAmount(selected, locale)}.`}
                width={selected.width}
                height={selected.height}
              />
              <span className="agency-result-watermark" aria-hidden="true">
                Onlytop Agency
              </span>
            </div>
            <p className="agency-results-dialog-note">{copy.note}</p>
          </div>
        )}
      </dialog>
    </section>
  );
}
