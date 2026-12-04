import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useQuery } from "@tanstack/react-query";
import { fetchWebsiteSeries, fmtNum, type Range } from "@/lib/analytics";
import { Card, SectionHeader, CardLoadError, Shimmer } from "./primitives";

export function WebsiteTraffic({
  range,
  siteId,
  hidePreview,
  tz,
}: {
  range: Range;
  siteId: string | null;
  hidePreview: boolean;
  tz: string;
}) {
  const q = useQuery({
    queryKey: [
      "website-series",
      siteId,
      range.key === "custom"
        ? range.from.toISOString() + range.to.toISOString()
        : range.key,
      hidePreview,
      tz,
    ],
    queryFn: () => fetchWebsiteSeries({ ...range, siteId, hidePreview, tz }),
    staleTime: 30000,
    refetchInterval: 30000,
  });
  return (
    <Card>
      <SectionHeader
        title="Website visitors over time"
        meta={
          range.granularity === "hour"
            ? "hourly visitors and page views"
            : "daily visitors and page views"
        }
      />
      <div className="p-4 sm:p-5">
        {q.isError ? (
          <CardLoadError onRetry={() => q.refetch()} />
        ) : q.isPending ? (
          <Shimmer className="h-64 w-full" />
        ) : (
          <>
            <div
              className="h-64"
              role="img"
              aria-label="Website visitors and page views over time. Detailed values are in the table below."
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={q.data}
                  margin={{ top: 8, right: 8, bottom: 0, left: 0 }}
                >
                  <CartesianGrid vertical={false} stroke="var(--border)" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    minTickGap={24}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickFormatter={fmtNum}
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "var(--background)",
                      borderColor: "var(--border)",
                      borderRadius: 8,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="views"
                    name="Page views"
                    stroke="var(--muted-foreground)"
                    fill="var(--muted)"
                    fillOpacity={0.4}
                  />
                  <Area
                    type="monotone"
                    dataKey="visitors"
                    name="Website visitors"
                    stroke="var(--primary)"
                    fill="var(--primary)"
                    fillOpacity={0.15}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="caption mt-3">
              A visitor is one browser identifier per website in the selected
              period. Different devices, private browsing, or clearing storage
              can count separately. Tracking blockers can reduce counts. Daily
              unique visitors do not add up to the period total.
            </p>
            <details className="mt-3 text-sm">
              <summary className="cursor-pointer">View data</summary>
              <div className="max-h-72 overflow-auto">
                <table className="mt-3 w-full text-left">
                  <thead>
                    <tr>
                      <th>Interval</th>
                      <th>Visitors</th>
                      <th>Page views</th>
                    </tr>
                  </thead>
                  <tbody>
                    {q.data?.map((row) => (
                      <tr key={row.bucket}>
                        <td>{row.label}</td>
                        <td>{fmtNum(row.visitors)}</td>
                        <td>{fmtNum(row.views)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </>
        )}
      </div>
    </Card>
  );
}
