import { getMarket, MARKET_IDS } from "./markets";

/** Application origin context; it never limits the markets a creator can access. */
export const APPLICATION_MARKETS = [...MARKET_IDS, "global"] as const;
export type ApplicationMarket = (typeof APPLICATION_MARKETS)[number];

export function isApplicationMarket(
  value: unknown,
): value is ApplicationMarket {
  return APPLICATION_MARKETS.some((market) => market === value);
}

/** Keep a validated localized page context; direct applications are international. */
export function applicationMarketForContext(value: unknown): ApplicationMarket {
  return isApplicationMarket(value) ? value : "global";
}

export function applicationMarketLabel(value: string) {
  return value === "global"
    ? "International"
    : (getMarket(value)?.label ?? "Unknown market");
}
