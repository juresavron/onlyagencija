import { createFileRoute } from "@tanstack/react-router";
import ApplicationPrivacy from "@/agency/ApplicationPrivacy";
// Host/query-aware agency metadata is supplied by the root route.
export const Route = createFileRoute("/privacy")({
  component: ApplicationPrivacy,
});
