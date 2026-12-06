import { adminJson, AdminApiError } from "../admin/client";
import { analyticsData, type AnalyticsFilters } from "./contracts";

export async function getAgencyAnalytics(
  filters: AnalyticsFilters,
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({ days: String(filters.days) });
  if (filters.market) query.set("market", filters.market);
  if (filters.site) query.set("site", filters.site);
  const parsed = analyticsData.safeParse(
    await adminJson<unknown>(`/analytics?${query}`, { signal }),
  );
  if (!parsed.success)
    throw new AdminApiError(
      502,
      "unavailable",
      "Analytics could not be read. Try again.",
    );
  return parsed.data;
}
