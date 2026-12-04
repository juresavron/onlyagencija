import { services } from "./content";
import { getMarket } from "./markets";

export const creatorStages = [
  { id: "exploring", label: "Exploring my first subscription offer" },
  { id: "building", label: "Building a consistent creator business" },
  { id: "established", label: "Developing an established presence" },
] as const;

export function selectedSupport(ids: readonly string[]) {
  const selected = new Set(ids);
  return services.filter((service) => selected.has(service.id));
}

export function supportPlanHref(ids: readonly string[], stage: string) {
  const query = new URLSearchParams();
  const selected = selectedSupport(ids);
  if (selected.length)
    query.set("services", selected.map((service) => service.id).join(","));
  if (creatorStages.some((item) => item.id === stage))
    query.set("stage", stage);
  return query.size ? `/apply?${query}` : "/apply";
}

/** Country journeys retain their context on the dedicated application page. */
export function marketApplicationHref(
  marketId: string,
  options: { serviceId?: string; intent?: "directory" } = {},
) {
  const query = new URLSearchParams();
  if (getMarket(marketId)) query.set("market", marketId);
  if (services.some((service) => service.id === options.serviceId))
    query.set("service", options.serviceId!);
  if (options.intent === "directory") query.set("intent", "directory");
  return query.size ? `/apply?${query}` : "/apply";
}

/** An editable application brief, never an earnings or pricing estimate. */
export function applicationBrief(query: URLSearchParams) {
  const ids = (query.get("services") ?? query.get("service") ?? "").split(",");
  const selected = selectedSupport(ids);
  const stage = creatorStages.find((item) => item.id === query.get("stage"));
  return [
    query.get("intent") === "directory"
      ? "I'd like to be considered for a creator-directory listing."
      : "",
    stage ? `My stage: ${stage.label}.` : "",
    selected.length
      ? `I'd like support with ${selected.map((service) => service.title).join(", ")}.`
      : "",
  ]
    .filter(Boolean)
    .join("\n\n");
}
