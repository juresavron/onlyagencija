import { createFileRoute } from "@tanstack/react-router";
import ApproachPage from "@/agency/ApproachPage";
export const Route = createFileRoute("/approach")({
  component: ApproachPage,
  head: () => ({
    meta: [{ title: "Our approach to creator management — Onlytop Agency" }],
  }),
});
