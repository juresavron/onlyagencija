import { createFileRoute } from "@tanstack/react-router";
import { handleApplicationRequest } from "@/agency/applications.server";
import { PUBLIC_APPLICATIONS_OPEN } from "@/agency/application-release";

export const Route = createFileRoute("/api/applications")({
  server: {
    handlers: {
      POST: ({ request }) =>
        PUBLIC_APPLICATIONS_OPEN
          ? handleApplicationRequest(request)
          : Response.json(
              { error: "Applications are not open yet." },
              {
                status: 503,
                headers: {
                  "Cache-Control": "no-store",
                  "X-Robots-Tag": "noindex",
                },
              },
            ),
      GET: ({ request }) => handleApplicationRequest(request),
    },
  },
});
