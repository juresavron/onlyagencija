import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadAgencyEditorial } from "@/agency/editorial";
import { AgencyArticlePage } from "@/agency/editorial/EditorialPages";

export const Route = createFileRoute("/guides_/$article")({
  loader: async ({ params }) => {
    const catalog = await loadAgencyEditorial("united-kingdom");
    const guide = catalog.guides.find((item) => item.id === params.article);
    if (!guide) throw notFound();
    return { articleId: guide.id };
  },
  component: Page,
});

function Page() {
  const { articleId } = Route.useLoaderData();
  return (
    <AgencyArticlePage marketId="united-kingdom" articleId={articleId} global />
  );
}
