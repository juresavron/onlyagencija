import { createFileRoute, notFound } from "@tanstack/react-router";
import { services } from "@/agency/content";
import { ServicePage } from "@/agency/ServicePages";
export const Route = createFileRoute("/services/$service")({
  loader: ({ params }) => {
    const service = services.find((item) => item.id === params.service);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.service.title ?? "Services"} — Onlytop Agency` },
      { name: "description", content: loaderData?.service.description ?? "" },
    ],
  }),
  component: Page,
});
function Page() {
  const { service } = Route.useLoaderData();
  return <ServicePage service={service} />;
}
