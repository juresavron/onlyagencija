import { analyticsData, analyticsFilters } from "./contracts";

export type AgencyAnalyticsContext = {
  send: (path: string, init?: RequestInit) => Promise<Response>;
  userId: string;
};
const privateHeaders = {
  "cache-control": "no-store, private",
  "x-robots-tag": "noindex, nofollow",
  "referrer-policy": "no-referrer",
  "x-content-type-options": "nosniff",
  vary: "Cookie",
};
const error = (status: number, code: string, message: string) =>
  Response.json({ code, error: message }, { status, headers: privateHeaders });

/** Root admin dispatcher has already verified the live Auth user/admin role. */
export async function handleAgencyAnalytics(
  request: Request,
  context: AgencyAnalyticsContext,
): Promise<Response | undefined> {
  const url = new URL(request.url);
  if (url.pathname !== "/api/agency-admin/analytics") return undefined;
  if (request.method !== "GET")
    return error(405, "invalid_request", "Use GET for analytics.");
  if (!context.userId)
    return error(401, "unauthorized", "Sign in to continue.");
  if (
    [...url.searchParams.keys()].some(
      (key) => url.searchParams.getAll(key).length !== 1,
    )
  )
    return error(400, "invalid_request", "Choose a valid analytics period.");
  const filters = analyticsFilters.safeParse(
    Object.fromEntries(url.searchParams),
  );
  if (!filters.success)
    return error(400, "invalid_request", "Choose a valid analytics period.");
  try {
    const response = await context.send(
      "/rest/v1/rpc/onlyagencija_analytics_summary",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          p_days: filters.data.days,
          p_market: filters.data.market ?? null,
          p_site: filters.data.site ?? null,
        }),
      },
    );
    if (!response.ok) throw new Error("Unavailable");
    const data = analyticsData.safeParse(
      await response.json().catch(() => null),
    );
    if (!data.success || data.data.series.length !== filters.data.days)
      throw new Error("Unavailable");
    return Response.json(data.data, { headers: privateHeaders });
  } catch {
    return error(
      503,
      "unavailable",
      "Analytics are unavailable. Try again later.",
    );
  }
}
