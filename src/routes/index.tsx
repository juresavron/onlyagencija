import { createFileRoute } from "@tanstack/react-router";
import AgencyHome from "@/agency/AgencyHome";

export const Route = createFileRoute("/")({ component: AgencyHome });
