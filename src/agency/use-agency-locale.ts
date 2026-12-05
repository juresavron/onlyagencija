import { useRouterState } from "@tanstack/react-router";
import { resolveCurrentAgencyHost } from "./host.functions";
import { agencyLocaleMarket } from "./locale";
import { getAgencyLocale } from "./locales";

export function useAgencyLocale() {
  const location = useRouterState({ select: (state) => state.location });
  const market = agencyLocaleMarket(
    resolveCurrentAgencyHost(),
    location.pathname,
    location.searchStr,
  );
  return market ? getAgencyLocale(market.id) : undefined;
}
