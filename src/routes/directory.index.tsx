import { createFileRoute } from "@tanstack/react-router";
import DirectoryLanding from "@/agency/DirectoryLanding";
import { PUBLIC_APPLICATIONS_OPEN } from "@/agency/application-release";
export const Route = createFileRoute("/directory/")({
  component: DirectoryLanding,
  head: () => ({
    meta: [
      { title: "Creator directory information — Onlytop Agency" },
      {
        name: "description",
        content: PUBLIC_APPLICATIONS_OPEN
          ? "Creator profiles have not been published. Explore the supported country directories and agency services."
          : "Creator profiles have not been published and listing applications are currently closed. Explore country directory information and agency services.",
      },
    ],
  }),
});
