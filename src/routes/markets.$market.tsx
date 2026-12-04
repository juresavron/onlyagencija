import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket } from "@/agency/markets";
import { MarketPage } from "@/agency/MarketPages";
export const Route = createFileRoute("/markets/$market")({
  loader: ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    return { market };
  },
  // Host- and locale-aware metadata belongs to the agency root. An English
  // child title here would override the native country homepage metadata.
  component: Page,
});
function Page() {
  const { market } = Route.useLoaderData();
  return <MarketPage market={market} />;
}
