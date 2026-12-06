import { createFileRoute, notFound } from "@tanstack/react-router";
import { loadAgencyEditorial } from "@/agency/editorial";
import { resolveGlobalGuidePath } from "@/agency/editorial/global-paths";
import { AgencyArticlePage } from "@/agency/editorial/EditorialPages";

export const Route = createFileRoute("/guides_/$article")({
  loader: async ({ params }) => {
    const page = resolveGlobalGuidePath(`/guides/${params.article}`);
    if (!page || page.kind !== "article") throw notFound();
    const catalog = await loadAgencyEditorial("united-kingdom");
    const guide = catalog.guides.find((item) => item.id === page.id);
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
