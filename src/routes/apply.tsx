import { createFileRoute } from "@tanstack/react-router";
import ApplyPage from "@/agency/ApplyPage";
export const Route = createFileRoute("/apply")({
  component: ApplyPage,
  head: () => ({
    meta: [{ title: "Apply to Onlytop Agency — Creator management" }],
  }),
});
