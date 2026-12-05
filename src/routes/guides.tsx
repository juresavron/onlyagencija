import { createFileRoute } from "@tanstack/react-router";
import { loadAgencyEditorial } from "@/agency/editorial";
import { AgencyGuidesPage } from "@/agency/editorial/EditorialPages";

export const Route = createFileRoute("/guides")({
  loader: async () => {
    await loadAgencyEditorial("united-kingdom");
  },
  component: () => <AgencyGuidesPage marketId="united-kingdom" global />,
});
