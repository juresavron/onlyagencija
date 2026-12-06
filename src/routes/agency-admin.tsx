import { createFileRoute } from "@tanstack/react-router";
import AgencyAdminPage from "@/agency/admin/AgencyAdminPage";

export const Route = createFileRoute("/agency-admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Agency admin | Onlytop Agency" },
      { name: "robots", content: "noindex, nofollow, noarchive" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: AgencyAdminPage,
});
