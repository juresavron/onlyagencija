import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "@/agency/ServicePages";
export const Route = createFileRoute("/services/")({
  component: ServicesPage,
  head: () => ({
    meta: [{ title: "Creator management services — Onlytop Agency" }],
  }),
});
