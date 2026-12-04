import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { routerWithQueryClient } from "@tanstack/react-router-with-query";
import { routeTree } from "./routeTree.gen";
import { isAgencyPath } from "@/agency/identity";
import { resolveAgencyHost, rewriteAgencyUrl } from "@/agency/hosts";
import {
  DEV_TENANT,
  internalPath,
  localizedPath,
  resolveTenant,
} from "@/tenants";

// Tenant URL rewrite layer.
//
// The route tree is written against INTERNAL (English) paths ("/creators",
// "/creator/$slug/{-$src}", …) while every tenant serves LOCALIZED public
// URLs ("/dimiourgoi", "/dimiourgos/maria/tt", …). The router's rewrite pair
// translates between the two at the location boundary:
//
//   input:  incoming public URL -> internal path, before the router
//           interprets it (matching, loaders, server routes).
//   output: internal href -> public URL, before it is committed to history
//           or rendered into <Link> hrefs.
//
// The tenant is resolved from the URL hostname: on the server the router's
// origin is derived from the request URL, on the client it is window.origin,
// so both sides translate identically. Unknown hosts fall back to DEV_TENANT
// purely so the rewrite stays total — the root route's beforeLoad still 404s
// unknown production hosts before anything renders.
//
// Both callbacks return a NEW URL (never mutate the argument): router-core
// derives the internal href from the original URL object after the output
// rewrite runs, so in-place mutation would leak public paths into internal
// hrefs. Search and hash are preserved by cloning the URL and swapping only
// the pathname; returning undefined means "no rewrite needed".
export const tenantRewrite = {
  input: ({ url }: { url: URL }): URL | undefined => {
    if (resolveAgencyHost(url.hostname)) return rewriteAgencyUrl(url, "input");
    if (isAgencyPath(url.pathname)) return undefined;
    const tenant = resolveTenant(url.hostname) ?? DEV_TENANT;
    const internal = internalPath(tenant, url.pathname);
    if (internal === url.pathname) return undefined;
    const rewritten = new URL(url.href);
    rewritten.pathname = internal;
    return rewritten;
  },
  output: ({ url }: { url: URL }): URL | undefined => {
    if (resolveAgencyHost(url.hostname)) return rewriteAgencyUrl(url, "output");
    if (isAgencyPath(url.pathname)) return undefined;
    const tenant = resolveTenant(url.hostname) ?? DEV_TENANT;
    const publicPath = localizedPath(tenant, url.pathname);
    if (publicPath === url.pathname) return undefined;
    const rewritten = new URL(url.href);
    rewritten.pathname = publicPath;
    return rewritten;
  },
};

export const getRouter = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60_000,
      },
    },
  });

  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0,
    rewrite: tenantRewrite,
  });

  return routerWithQueryClient(router, queryClient);
};
