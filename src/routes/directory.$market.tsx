import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket, marketLocation } from "@/agency/markets";
import { DirectoryMarketPage } from "@/agency/MarketPages";
import { PUBLIC_APPLICATIONS_OPEN } from "@/agency/application-release";
export const Route = createFileRoute("/directory/$market")({
  loader: ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    return { market };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.market.label ?? "Market"} creator directory — Onlytop Agency`,
      },
      {
        name: "description",
        content: loaderData?.market
          ? `No creator profiles have been published in ${marketLocation(loaderData.market)}. ${PUBLIC_APPLICATIONS_OPEN ? "Explore country directory information and agency services." : "Listing applications are currently closed; explore agency services."}`
          : "Creator profiles have not been published. Explore the supported country directories and agency services.",
      },
    ],
  }),
  component: Page,
});
function Page() {
  const { market } = Route.useLoaderData();
  return <DirectoryMarketPage market={market} />;
}
