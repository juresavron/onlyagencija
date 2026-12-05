import { createFileRoute } from "@tanstack/react-router";
import ApplyPage from "@/agency/ApplyPage";
// Host/query-aware agency metadata is supplied by the root route.
export const Route = createFileRoute("/apply")({ component: ApplyPage });
