import { createFileRoute, notFound } from "@tanstack/react-router";
import { getMarket } from "@/agency/markets";
import { loadAgencyEditorial } from "@/agency/editorial";
import { AgencyArticlePage } from "@/agency/editorial/EditorialPages";

export const Route = createFileRoute("/markets/$market_/guides_/$article")({
  loader: async ({ params }) => {
    const market = getMarket(params.market);
    if (!market) throw notFound();
    const editorial = await loadAgencyEditorial(market.id);
    const article = editorial.guides.find(
      (guide) => guide.id === params.article,
    );
    if (!article) throw notFound();
    return { marketId: market.id, articleId: article.id };
  },
  component: Page,
});

function Page() {
  const { marketId, articleId } = Route.useLoaderData();
  return <AgencyArticlePage marketId={marketId} articleId={articleId} />;
}
