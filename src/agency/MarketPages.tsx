import { useMemo, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import {
  agencyMarkets,
  directoryMarkets,
  marketLocation,
  type Market,
} from "./markets";
import { marketApplicationHref } from "./support-plan";
import LocalizedMarketPage from "./LocalizedMarketPage";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import "./market-pages.css";

const applicationHref = (
  market: Market,
  options?: { serviceId?: string; intent?: "directory" },
) => marketApplicationHref(market.id, options);

function MarketSwitcher({
  market,
  directory = false,
}: {
  market: Market;
  directory?: boolean;
}) {
  const markets = directory ? directoryMarkets : agencyMarkets;
  return (
    <nav
      className="agency-market-switcher mx-auto max-w-7xl px-4"
      aria-label={
        directory ? "Creator directory countries" : "Agency countries"
      }
    >
      <p className="microlabel mb-3 text-muted-foreground">
        {directory ? "Directory markets" : "Our markets"}
      </p>
      <ul className="flex flex-wrap gap-2">
        {markets.map((item) => (
          <li key={item.id}>
            <a
              className={`chip ${item.id === market.id ? "chip-active" : ""}`}
              href={`/${directory ? "directory" : "markets"}/${item.id}`}
              aria-current={item.id === market.id ? "page" : undefined}
            >
              <span aria-hidden="true">{item.flag}</span> {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Country choice opens native information and preserves the selected market. */
export function MarketsPage() {
  return (
    <AgencyFrame>
      <div className="agency-markets-page section-sm mx-auto max-w-6xl px-4 sm:px-6">
        <PageHeader
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Markets" }]}
          eyebrow="Onlytop Agency / Markets"
          title="Choose your market."
          lead={
            PUBLIC_APPLICATIONS_OPEN
              ? "Creator support across eight markets. Select your country to explore the services and carry your market into your application."
              : "Explore services, guides and working principles for each of our eight markets. Choose your country to read in its language."
          }
        />
        <nav aria-label="Agency countries">
          <ul className="agency-market-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {agencyMarkets.map((market) => (
              <li key={market.id} className="min-w-0">
                <a
                  href={`/markets/${market.id}`}
                  className="agency-market-card card-base card-hover flex h-full items-center gap-3 p-5"
                >
                  <span className="text-2xl" aria-hidden="true">
                    {market.flag}
                  </span>
                  <span className="flex-1 font-semibold">{market.label}</span>
                  <ArrowRight
                    className="arrow-nudge h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="copy mx-auto mt-8 max-w-2xl text-center">
          You keep your accounts and creative boundaries. The work, permissions
          and fees are agreed before collaboration begins.
        </p>
      </div>
    </AgencyFrame>
  );
}

export function MarketPage({ market }: { market: Market }) {
  return <LocalizedMarketPage market={market} />;
}

type PublishedProfile = {
  id: string;
  name: string;
  description: string;
  href: string;
  marketId: string;
};
// Only real, published creator profiles can populate the directory.
const publishedProfiles: PublishedProfile[] = [];

export function DirectoryMarketPage({ market }: { market: Market }) {
  const [query, setQuery] = useState("");
  const marketProfiles = useMemo(
    () => publishedProfiles.filter((profile) => profile.marketId === market.id),
    [market.id],
  );
  const matches = useMemo(() => {
    const term = query.trim().toLocaleLowerCase(market.locale);
    return marketProfiles.filter((profile) =>
      `${profile.name} ${profile.description}`
        .toLocaleLowerCase(market.locale)
        .includes(term),
    );
  }, [marketProfiles, market.locale, query]);

  return (
    <AgencyFrame>
      <div className="agency-directory-market section-sm mx-auto max-w-6xl px-4 sm:px-6">
        <div id="market-title">
          <PageHeader
            breadcrumbs={[
              { label: "Home", to: "/" },
              { label: "Creator directory", to: "/directory" },
              { label: market.label },
            ]}
            eyebrow={
              marketProfiles.length
                ? "Creator directory"
                : "Creator directory / No published profiles"
            }
            title={
              <>
                {market.label}{" "}
                <span className="text-primary">creator directory.</span>
              </>
            }
            lead={
              marketProfiles.length
                ? `Explore published creator profiles in ${marketLocation(market)}.`
                : `No creator profiles have been published in ${marketLocation(market)}.`
            }
          />
        </div>
        {marketProfiles.length ? (
          <section aria-labelledby="published-profiles-title">
            <div className="agency-market-search-header mb-6">
              <h2 className="h3" id="published-profiles-title">
                Published profiles
              </h2>
              <form
                className="w-full sm:max-w-sm"
                role="search"
                onSubmit={(event) => event.preventDefault()}
              >
                <label className="field-label" htmlFor="creator-search">
                  Search published profiles
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    className={`input pl-11 ${query ? "pr-12" : ""}`}
                    id="creator-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search by name or keyword"
                    aria-controls="profile-results"
                  />
                  {query && (
                    <button
                      className="btn btn-ghost btn-icon absolute right-0.5 top-1/2 -translate-y-1/2"
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            </div>
            <div id="profile-results" aria-live="polite" aria-atomic="true">
              {matches.length ? (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {matches.map((profile) => (
                    <li key={profile.id}>
                      <a
                        className="card-base card-hover block p-6"
                        href={profile.href}
                      >
                        <h3 className="h3">{profile.name}</h3>
                        <p className="copy mt-3">{profile.description}</p>
                        <span className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold">
                          View profile{" "}
                          <ArrowRight
                            className="h-4 w-4 text-primary"
                            aria-hidden="true"
                          />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="card-base p-6 text-center">
                  <p className="copy">
                    No matching profiles. Try another name or keyword.
                  </p>
                  <button
                    className="btn btn-secondary mt-4"
                    type="button"
                    onClick={() => setQuery("")}
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          </section>
        ) : (
          <section
            className="card-base mx-auto max-w-2xl p-6 text-center sm:p-8"
            aria-labelledby="directory-listing-title"
          >
            <h2 className="h3" id="directory-listing-title">
              For creators in {marketLocation(market)}
            </h2>
            <p className="copy mt-3">
              {PUBLIC_APPLICATIONS_OPEN
                ? "You can request consideration for a future listing. The request stays private and does not create a public profile or a management agreement."
                : "Listing applications are currently closed, and creator profiles have not been published. You can explore agency services while you read about the directory."}
            </p>
            <a
              className="btn btn-primary mt-5"
              href={applicationHref(market, { intent: "directory" })}
            >
              {PUBLIC_APPLICATIONS_OPEN
                ? "Request listing consideration"
                : "Application status"}{" "}
              <ArrowRight
                className="arrow-nudge h-4 w-4 shrink-0"
                aria-hidden="true"
              />
            </a>
          </section>
        )}
        <p className="agency-directory-support-link copy mt-7 text-center">
          Looking for creator management?{" "}
          <a
            href={`/markets/${market.id}`}
            className="inline-flex min-h-11 items-center font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Explore agency support in {market.label}.
          </a>
        </p>
      </div>
      <MarketSwitcher market={market} directory />
    </AgencyFrame>
  );
}
