export const AGENCY_METRICS = [
  { id: "creators", value: 25, atLeast: true },
  { id: "subscribers", value: 67_320, atLeast: true },
  { id: "experience", value: 4, atLeast: true },
  { id: "team", value: 24, atLeast: false },
] as const;

export type AgencyMetric = (typeof AGENCY_METRICS)[number];
export type AgencyMetricId = AgencyMetric["id"];

/** Company-reported figures supplied and approved by the user on 5 Dec 2026.
 * This is the approval date, not a reporting/as-of date. Definitions, source
 * records and independent verification have not been supplied. See the
 * provenance record before changing their scope or using them in structured data.
 */
export const AGENCY_METRIC_PROVENANCE = {
  kind: "company-reported",
  approvedOn: "2026-12-05",
  reportingDate: null,
  independentlyVerified: false,
} as const;

/** Keep server and browser formatting identical to the page's explicit locale. */
export function formatAgencyMetric(metric: AgencyMetric, locale: string) {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
    useGrouping: true,
  }).format(metric.value);
}
