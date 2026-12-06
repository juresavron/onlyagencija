import { createFileRoute } from "@tanstack/react-router";
import { MarketsPage } from "@/agency/MarketPages";
import { agencyPublicPageMetadata } from "@/agency/public-page-meta";

const metadata = agencyPublicPageMetadata("/markets")!;

export const Route = createFileRoute("/markets/")({
  component: MarketsPage,
  head: () => ({
    meta: [
      { title: metadata.title },
      {
        name: "description",
        content: metadata.description,
      },
    ],
  }),
});
