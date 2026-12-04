import { createFileRoute } from "@tanstack/react-router";
import DemoSite from "@/agency/demo/DemoSite";

export const Route = createFileRoute("/demo")({
  component: DemoSite,
  head: () => ({
    meta: [
      { title: "Onlytop Agency — Complete website concept" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
