import { createFileRoute } from "@tanstack/react-router";
import DirectoryLanding from "@/agency/DirectoryLanding";
export const Route = createFileRoute("/directory/")({
  component: DirectoryLanding,
  head: () => ({
    meta: [
      { title: "Creator directories coming soon — Onlytop Agency" },
      {
        name: "description",
        content:
          "Creator directories for Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom. Profiles are coming soon; creators can apply to be considered for a listing.",
      },
    ],
  }),
});
