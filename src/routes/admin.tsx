import type { CSSProperties, ReactNode } from "react";
import {
  createFileRoute,
  Outlet,
  useRouterState,
} from "@tanstack/react-router";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/admin/AppSidebar";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";
import { AdminTopbar } from "@/components/admin/AdminTopbar";
import { useRequireAdmin } from "@/hooks/useRequireAdmin";
import { EnglishUIContext } from "@/hooks/useTenant";
import { AdminAuthProvider } from "@/components/admin/AdminAuthContext";
import {
  SiteSwitcherProvider,
  useSiteSwitcher,
} from "@/components/admin/SiteSwitcherContext";
import { FullScreenSpinner } from "@/components/analytics";
import { TENANTS } from "@/tenants";
import { LogOut, ShieldAlert } from "lucide-react";

export const Route = createFileRoute("/admin")({
  // Admin pages are auth-gated client-side and SSR only renders the spinner
  // before useRequireAdmin resolves. Disabling SSR here removes the entire
  // class of hydration / SSR-throw failures that caused React error #419
  // on /admin/analytics, with no visible change for users.
  ssr: false,
  component: AdminLayout,
});

function AdminLayout() {
  // The target location updates before the previous route's Outlet unmounts.
  // Keep its providers until the committed matches actually render login.
  const isLogin = useRouterState({
    select: (s) => s.matches.some((match) => match.routeId === "/admin/login"),
  });
  // Login page renders standalone (no shell, no auth gate).
  if (isLogin) return <Outlet />;
  return <AdminGated />;
}

function AdminGated() {
  const auth = useRequireAdmin();
  const { authChecked, isAdmin, logout } = auth;

  if (!authChecked) return <FullScreenSpinner />;
  if (auth.authError)
    return (
      <div className="mx-auto mt-24 max-w-sm space-y-4 p-6" role="alert">
        <h1 className="h3">Access check failed</h1>
        <p>{auth.authError}</p>
        <button className="btn btn-secondary" onClick={auth.retry}>
          Retry access check
        </button>
        <button className="btn btn-ghost" onClick={logout}>
          Sign out
        </button>
      </div>
    );
  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
        <div className="card-base w-full max-w-sm p-8 text-center shadow-[var(--shadow-3)]">
          <span
            aria-hidden
            className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--primary-soft)] text-primary"
          >
            <ShieldAlert className="h-6 w-6" />
          </span>
          <h1 className="h3 mt-4">No admin access</h1>
          <p className="caption mt-2">
            Your account isn&rsquo;t an admin. Ask an existing admin to grant
            your account access.
          </p>
          <button
            onClick={logout}
            className="btn btn-secondary btn-sm mt-6 w-full"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>
    );
  }

  // Admin is the operator's tool — always English, even on a non-English
  // tenant domain (forces shared UI like MultiSelect / image upload English).
  return (
    <EnglishUIContext.Provider value={true}>
      <AdminAuthProvider value={auth}>
        <SiteSwitcherProvider>
          <AdminBrandScope>
            <SidebarProvider>
              <AppSidebar />
              <SidebarInset className="bg-muted/30">
                <AdminTopbar />
                <AdminWorkspace />
              </SidebarInset>
            </SidebarProvider>
          </AdminBrandScope>
        </SiteSwitcherProvider>
      </AdminAuthProvider>
    </EnglishUIContext.Provider>
  );
}

function AdminWorkspace() {
  const { sitesLoading, sitesError, retrySites } = useSiteSwitcher();
  if (sitesLoading) {
    return (
      <p role="status" className="caption p-6">
        Loading sites…
      </p>
    );
  }
  if (sitesError) {
    return (
      <div className="p-6">
        <QueryErrorCard label="Could not load sites" onRetry={retrySites} />
      </div>
    );
  }
  return <Outlet />;
}

/**
 * Neutral admin accent for "All sites" / unknown site ids — mirrors the
 * :root fallback in styles.css so all-sites mode looks the same regardless
 * of which tenant domain serves the admin.
 */
const NEUTRAL_BRAND = { accentHue: 233, accentChroma: 0.115 };

/**
 * Re-tints the whole admin shell per selected site: stamps --brand-h /
 * --brand-c (which styles.css derives --primary & friends from) so the
 * operator always sees the tenant accent of the site they are editing.
 * `display: contents` keeps the wrapper out of layout — custom properties
 * still inherit through it.
 */
function AdminBrandScope({ children }: { children: ReactNode }) {
  const { siteId } = useSiteSwitcher();
  const tokens =
    (siteId ? TENANTS[siteId]?.themeTokens : undefined) ?? NEUTRAL_BRAND;
  return (
    <div
      className="contents"
      style={
        {
          "--brand-h": String(tokens.accentHue),
          "--brand-c": String(tokens.accentChroma),
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
