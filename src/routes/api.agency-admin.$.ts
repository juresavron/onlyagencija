import { createFileRoute } from "@tanstack/react-router";
import { handleAgencyAdminRequest } from "@/agency/admin/admin.server";

export const Route = createFileRoute("/api/agency-admin/$")({
  server: {
    handlers: {
      GET: ({ request }) => handleAgencyAdminRequest(request),
      POST: ({ request }) => handleAgencyAdminRequest(request),
      PUT: ({ request }) => handleAgencyAdminRequest(request),
      PATCH: ({ request }) => handleAgencyAdminRequest(request),
    },
  },
});
