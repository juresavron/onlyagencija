import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { AgencyFrame } from "./AgencyFrame";
import { directoryMarkets } from "./markets";
import { PUBLIC_APPLICATIONS_OPEN } from "./application-release";
import "./directory.css";

/** A truthful secondary destination until real creator profiles are published. */
export default function DirectoryLanding() {
  return (
    <AgencyFrame>
      <div className="agency-directory-landing section-sm mx-auto max-w-6xl px-4 sm:px-6">
        <div id="directory-title">
          <PageHeader
            breadcrumbs={[
              { label: "Home", to: "/" },
              { label: "Creator directory" },
            ]}
            eyebrow="Onlytop Agency / Creator directory"
            title={
              <>
                Creator <span className="text-primary">directories.</span>
              </>
            }
            lead={
              PUBLIC_APPLICATIONS_OPEN
                ? "Creator profiles have not been published yet. Choose a market to request consideration for a future listing."
                : "Creator profiles have not been published, and listing applications are currently closed. Choose a country to check its directory information."
            }
          />
        </div>
        <nav id="directory-markets" aria-label="Creator directory countries">
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {directoryMarkets.map((market) => (
              <li key={market.id} className="min-w-0">
                <a
                  className="agency-directory-country card-base card-hover flex h-full items-center gap-3 p-5"
                  href={`/directory/${market.id}`}
                >
                  <span className="shrink-0 text-2xl" aria-hidden="true">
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
        <p className="copy mt-7 text-center">
          Looking for creator management?{" "}
          <a
            href="/services"
            className="inline-flex min-h-11 items-center font-semibold text-foreground underline-offset-4 hover:underline"
          >
            Explore agency services.
          </a>
        </p>
      </div>
    </AgencyFrame>
  );
}
