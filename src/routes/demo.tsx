import { createFileRoute } from "@tanstack/react-router";
import DemoSite from "@/agency/demo/DemoSite";

export const Route = createFileRoute("/demo")({
  component: DemoSite,
  head: () => ({
    links: [
      {
        rel: "preload",
        href: "/fonts/Anton-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
    meta: [
      { title: "Onlytop Agency — Complete website concept" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
});
