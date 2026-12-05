import { getAgencyLocale } from "../locales";
import { AGENCY_METRICS, formatAgencyMetric } from "./agency-metrics";
import { getAgencyProofCopy } from "./agency-proof-copy";

/** A static, readable company overview; no simulated counters or growth claims. */
export default function AgencyMetrics({ marketId }: { marketId: string }) {
  const copy = getAgencyProofCopy(marketId);
  const { locale } = getAgencyLocale(marketId);

  return (
    <section className="agency-metrics" aria-labelledby="agency-metrics-title">
      <div className="visual-container">
        <header className="agency-metrics-heading">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="h2" id="agency-metrics-title">
            {copy.title}
          </h2>
        </header>
        <dl className="agency-metrics-grid">
          {AGENCY_METRICS.map((metric) => (
            <div className="agency-metric" key={metric.id}>
              <dt className="agency-metric-label">{copy.labels[metric.id]}</dt>
              <dd className="agency-metric-value">
                <span className="agency-metric-number">
                  {formatAgencyMetric(metric, locale)}
                </span>
                {metric.atLeast && (
                  <span className="agency-metric-plus">+</span>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="agency-metrics-source">{copy.reportedNote}</p>
      </div>
    </section>
  );
}
