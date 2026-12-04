import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket, marketLocation } from "@/agency/markets";
import { DirectoryMarketPage } from "@/agency/MarketPages";
export const Route = createFileRoute("/directory/$market")({
  loader: ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    return { market };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `${loaderData?.market.label ?? "Market"} creator directory coming soon — Onlytop Agency`,
      },
      {
        name: "description",
        content: loaderData?.market
          ? `Creator profiles in ${marketLocation(loaderData.market)} are coming soon. Explore other country directories or apply to be considered for a listing in ${marketLocation(loaderData.market)}.`
          : "Creator profiles are coming soon. Explore the supported country directories or apply to be considered for a listing.",
      },
    ],
  }),
  component: Page,
});
function Page() {
  const { market } = Route.useLoaderData();
  return <DirectoryMarketPage market={market} />;
}
