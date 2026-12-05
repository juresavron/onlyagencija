import { ArrowUpRight } from "lucide-react";
import { agencyMarkets } from "../markets";
import { AGENCY_ORIGIN } from "../hosts";
import { resolveCurrentAgencyHost } from "../host.functions";
import { getAgencyReachCopy } from "./agency-reach-copy";
import type { VisualMarketId } from "./copy";
import "./agency-reach.css";

/** Market information, not country audience totals or claims of local offices. */
export default function AgencyReach({
  marketId,
  global = false,
}: {
  marketId: string;
  global?: boolean;
}) {
  const copy = getAgencyReachCopy(marketId);
  const countryHost = resolveCurrentAgencyHost()?.kind === "country";

  return (
    <section className="agency-reach" aria-labelledby="agency-reach-title">
      <div className="visual-container agency-reach-layout">
        <header className="agency-reach-heading">
          <p className="eyebrow">{copy.eyebrow}</p>
          <h2 className="h2" id="agency-reach-title">
            {copy.title}
          </h2>
          <p className="copy">{copy.description}</p>
        </header>
        <nav aria-label={copy.navLabel}>
          <ul className="agency-reach-grid">
            {agencyMarkets.map((market) => (
              <li key={market.id}>
                <a
                  className="agency-reach-link"
                  href={`${countryHost ? AGENCY_ORIGIN : ""}/markets/${market.id}`}
                  aria-current={
                    !global && marketId === market.id ? "page" : undefined
                  }
                >
                  <span className="agency-reach-flag" aria-hidden="true">
                    {market.flag}
                  </span>
                  <span className="agency-reach-name">
                    {copy.marketLabels[market.id as VisualMarketId]}
                  </span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
