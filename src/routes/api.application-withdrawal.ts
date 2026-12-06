import { createFileRoute } from "@tanstack/react-router";
import { handleApplicationWithdrawal } from "@/agency/application-privacy.server";

export const Route = createFileRoute("/api/application-withdrawal")({
  server: {
    handlers: {
      POST: ({ request }) => handleApplicationWithdrawal(request),
    },
  },
});
