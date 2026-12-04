import { queryOptions, useQuery } from "@tanstack/react-query";
import {
  getAllCreators,
  getBestCreators,
  getSimilarCreators,
} from "@/lib/creators.functions";
import { useTenant } from "@/hooks/useTenant";

export const creatorsQueryOptions = (siteId: string) =>
  queryOptions({
    queryKey: ["creators", siteId] as const,
    queryFn: () => getAllCreators({ data: { siteId } }),
    staleTime: 60_000,
  });

export function useCreators() {
  const tenant = useTenant();
  return useQuery(creatorsQueryOptions(tenant.key));
}

/**
 * The ranked top N for /best, ordered server-side.
 *
 * Separate from creatorsQueryOptions on purpose: the ranking's first key is
 * whether the network manages the creator, and that flag never leaves the
 * server. This also ships ten rows instead of the whole roster.
 */
export const bestCreatorsQueryOptions = (siteId: string, limit?: number) =>
  queryOptions({
    queryKey: ["creators-best", siteId, limit] as const,
    queryFn: () =>
      limit === undefined
        ? getAllCreators({ data: { siteId } })
        : getBestCreators({ data: { siteId, limit } }),
    staleTime: 60_000,
  });

export function useBestCreators(limit?: number) {
  const tenant = useTenant();
  return useQuery(bestCreatorsQueryOptions(tenant.key, limit));
}

/**
 * The profile page's "similar creators" trio, selected server-side — the
 * leading placement key (network-managed) never leaves the server, same as
 * the /best ranking above.
 */
export const similarCreatorsQueryOptions = (siteId: string, slug: string) =>
  queryOptions({
    queryKey: ["creators-similar", siteId, slug] as const,
    queryFn: () => getSimilarCreators({ data: { siteId, slug } }),
    staleTime: 60_000,
  });

export function useSimilarCreators(slug: string) {
  const tenant = useTenant();
  return useQuery(similarCreatorsQueryOptions(tenant.key, slug));
}
