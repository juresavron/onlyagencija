// Client entry.
//
// Legacy directory pages warm the tenant's message catalog and content pack
// BEFORE hydration. Agency pages use their own locale catalogs, so they
// skip these tenant preloads. Both are loaded on demand (one chunk per
// language / per tenant) instead of being statically imported, because
// bundling all 16 catalogs and all 20 country packs made them ~73% of the
// client bundle — a UK visitor downloaded the Greek FAQ and Mexico's legal
// prose. getMessages()/getContent() are synchronous (route head() functions
// cannot await), so the caches must be populated before the first render, or
// hydration would mismatch the server-rendered HTML.
//
// The host determines the tenant and never changes within a session, so one
// preload per environment is enough; later client navigations find the caches
// already warm.
import { hydrateRoot } from "react-dom/client";
import { useEffect, type ReactNode } from "react";
import { hydrateStart } from "@tanstack/react-start/client";
import { RouterProvider } from "@tanstack/react-router";
import { loadMessages } from "./i18n";
import { loadContent } from "./tenants/content";
import { DEV_TENANT, resolveTenant } from "./tenants";
import { isAgencyPath } from "./agency/identity";
import { preloadAgencyEditorialForUrl } from "./agency/editorial";

// This bootstrap module is not a Fast Refresh component boundary.
// eslint-disable-next-line react-refresh/only-export-components
function HydrationCommit({
  children,
  onReady,
}: {
  children: ReactNode;
  onReady: () => void;
}) {
  useEffect(onReady, [onReady]);
  return children;
}

export async function hydrate() {
  await preloadAgencyEditorialForUrl(new URL(window.location.href));
  if (!isAgencyPath(window.location.pathname)) {
    const tenant = resolveTenant(window.location.hostname) ?? DEV_TENANT;
    await Promise.all([
      loadMessages(tenant.locale.lang),
      loadContent(tenant.key).catch((err) => {
        console.error("content: preload failed", err);
      }),
    ]);
  }
  const router = await hydrateStart();
  // Keep concurrent hydration free to yield between rendering tasks. Resolve
  // only after commit so the bootstrap can replay an early button click safely.
  await new Promise<void>((resolve, reject) => {
    hydrateRoot(
      document,
      <HydrationCommit onReady={resolve}>
        <RouterProvider router={router} />
      </HydrationCommit>,
      { onUncaughtError: reject },
    );
  });
}
