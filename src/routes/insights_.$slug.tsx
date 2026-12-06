import { createFileRoute } from "@tanstack/react-router";
import { BlogPage } from "@/agency/blog/BlogPages";
import { blogPageHead, loadBlogPage } from "@/agency/blog/page";
import type { AgencyHost } from "@/agency/hosts";
export const Route = createFileRoute("/insights_/$slug")({
  loader: ({ params }) => loadBlogPage("global", params.slug),
  head: ({ loaderData, match }) =>
    blogPageHead(
      loaderData,
      (match.context as { agencyHost?: AgencyHost }).agencyHost,
    ),
  component: Page,
});
function Page() {
  const data = Route.useLoaderData();
  return <BlogPage {...data} />;
}
