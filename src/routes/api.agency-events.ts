import { createFileRoute } from "@tanstack/react-router";
import { handleAgencyEvent } from "@/agency/analytics/collector.server";

export const Route = createFileRoute("/api/agency-events")({
  server: {
    handlers: {
      POST: ({ request }) => handleAgencyEvent(request),
      GET: ({ request }) => handleAgencyEvent(request),
    },
  },
});
