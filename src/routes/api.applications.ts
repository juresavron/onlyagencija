import { createFileRoute } from "@tanstack/react-router";
import { handleApplicationRequest } from "@/agency/applications.server";

export const Route = createFileRoute("/api/applications")({
  server: {
    handlers: {
      POST: ({ request }) => handleApplicationRequest(request),
      GET: ({ request }) => handleApplicationRequest(request),
    },
  },
});
