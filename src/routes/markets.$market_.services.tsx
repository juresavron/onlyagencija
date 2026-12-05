import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket } from "@/agency/markets";
import { loadAgencyEditorial } from "@/agency/editorial";
import { AgencyServicesPage } from "@/agency/editorial/EditorialPages";

export const Route = createFileRoute("/markets/$market_/services")({
  loader: async ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    await loadAgencyEditorial(market.id);
    return { marketId: market.id };
  },
  component: Page,
});

function Page() {
  const { marketId } = Route.useLoaderData();
  return <AgencyServicesPage marketId={marketId} />;
}
