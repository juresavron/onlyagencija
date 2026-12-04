import { createFileRoute } from "@tanstack/react-router";
import { MarketsPage } from "@/agency/MarketPages";

export const Route = createFileRoute("/markets/")({
  component: MarketsPage,
  head: () => ({
    meta: [
      { title: "Creator management markets — Onlytop Agency" },
      {
        name: "description",
        content:
          "Explore Onlytop Agency creator support in Argentina, Spain, Ukraine, Romania, Portugal, Poland, Greece and the United Kingdom.",
      },
    ],
  }),
});
