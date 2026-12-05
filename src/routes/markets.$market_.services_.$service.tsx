import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket } from "@/agency/markets";
import { loadAgencyEditorial } from "@/agency/editorial";
import { AgencyEditorialServicePage } from "@/agency/editorial/EditorialPages";

export const Route = createFileRoute("/markets/$market_/services_/$service")({
  loader: async ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    const editorial = await loadAgencyEditorial(market.id);
    const service = editorial.servicePages.find(
      (item) => item.id === params.service,
    );
    if (!service) throw notFound();
    return { marketId: market.id, serviceId: service.id };
  },
  component: Page,
});

function Page() {
  const { marketId, serviceId } = Route.useLoaderData();
  return (
    <AgencyEditorialServicePage marketId={marketId} serviceId={serviceId} />
  );
}
