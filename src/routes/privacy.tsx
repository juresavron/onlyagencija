import { createFileRoute } from "@tanstack/react-router";
import ApplicationPrivacy from "@/agency/ApplicationPrivacy";

export const Route = createFileRoute("/privacy")({
  component: ApplicationPrivacy,
  head: () => ({
    meta: [
      { title: "Application privacy — Onlytop Agency" },
      {
        name: "description",
        content:
          "How Onlytop Agency uses application details, optional portfolio photos, and same-tab drafts.",
      },
    ],
  }),
});
