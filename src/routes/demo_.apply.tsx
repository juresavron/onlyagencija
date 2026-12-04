import { createFileRoute } from "@tanstack/react-router";
import DemoApplication from "@/agency/demo/DemoApplication";

export const Route = createFileRoute("/demo_/apply")({
  component: DemoApplication,
  head: () => ({
    meta: [
      { title: "Preview an enquiry — Onlytop Agency concept" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
