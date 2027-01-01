import { agencyMarkets } from "../markets";
import { marketHome } from "../market-links";
import { getAgencyReachCopy } from "./agency-reach-copy";
import type { VisualMarketId } from "./copy";
import "./agency-reach.css";

/** Company-provided network reach, with separate localized reading links. */
export default function AgencyReach({
  marketId,
  global = false,
}: {
  marketId: string;
  global?: boolean;
}) {
  const copy = getAgencyReachCopy(marketId);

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
        <nav aria-labelledby="agency-reach-browse-title">
          <h3
            className="caption agency-reach-browse-title"
            id="agency-reach-browse-title"
          >
            {copy.navLabel}
          </h3>
          <ul className="agency-reach-grid">
            {agencyMarkets.map((market) => (
              <li key={market.id}>
                <a
                  className="agency-reach-link"
                  href={marketHome(market.id)}
                  aria-current={
                    !global && marketId === market.id ? "page" : undefined
                  }
                >
                  <span className="agency-reach-name">
                    {copy.marketLabels[market.id as VisualMarketId]}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
