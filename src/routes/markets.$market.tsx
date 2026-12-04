import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket, marketLocation } from "@/agency/markets";
import { MarketPage } from "@/agency/MarketPages";
export const Route = createFileRoute("/markets/$market")({
  loader: ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    return { market };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: `Creator management in ${loaderData?.market ? marketLocation(loaderData.market) : "your market"} — Onlytop Agency`,
      },
      { name: "description", content: loaderData?.market.intro ?? "" },
    ],
  }),
  component: Page,
});
function Page() {
  const { market } = Route.useLoaderData();
  return <MarketPage market={market} />;
}
