/** Facts about the profiles actually rendered by a city page. */
export type CitySceneFacts = {
  count: number;
  /** Ongoing zero-price subscriptions only; excludes temporary free trials. */
  freeCount: number;
};

/** Leave the summary out when no roster facts were supplied. */
export function cityRosterSummary(
  facts: CitySceneFacts | undefined,
  labels: readonly [string, string],
): string {
  if (
    !facts ||
    !Number.isFinite(facts.count) ||
    !Number.isFinite(facts.freeCount)
  ) {
    return "";
  }
  const count = Math.max(0, Math.trunc(facts.count));
  const freeCount = Math.min(count, Math.max(0, Math.trunc(facts.freeCount)));
  return `${labels[0]}: ${count}. ${labels[1]}: ${freeCount}. `;
}
