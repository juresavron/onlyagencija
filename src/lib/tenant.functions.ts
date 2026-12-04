// Isomorphic tenant resolution for the router.
//
// Server: the tenant is derived from the request URL's hostname. Client: from
// window.location. Both funnel through resolveTenant(), whose result
// __root.tsx places into router context so every loader/head() can read it.
// Unknown production hosts resolve to null and the root route 404s — there is
// deliberately no production fallback tenant.
//
// createIsomorphicFn is required (not just typeof window checks): the server
// branch's `@tanstack/react-start/server` import must be compiled out of the
// client bundle or import-protection rejects the build.
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { resolveTenant, type SiteConfig } from "@/tenants";

/** Resolve the tenant for the current environment (SSR request or browser). */
export const resolveCurrentTenant: () => SiteConfig | null =
  createIsomorphicFn()
    .server(() => resolveTenant(new URL(getRequest().url).hostname))
    .client(() => resolveTenant(window.location.hostname));
