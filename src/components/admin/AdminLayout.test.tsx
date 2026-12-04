import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToString } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const fixture = vi.hoisted(() => ({
  state: {
    location: { pathname: "/admin/login" },
    matches: [{ routeId: "/admin" }, { routeId: "/admin/" }],
  },
  sites: {
    siteId: null,
    sitesLoading: false,
    sitesError: false,
    retrySites: vi.fn(),
  },
  auth: vi.fn(() => ({
    authChecked: true,
    isAdmin: true,
    logout: async () => {},
    authError: null,
    retry: () => {},
  })),
}));

vi.mock("@tanstack/react-router", async () => {
  const React = await import("react");
  const { useAdminAuth } = await import("@/components/admin/AdminAuthContext");
  function ProtectedPage() {
    return React.createElement(
      "p",
      null,
      useAdminAuth().isAdmin ? "Protected admin" : "Denied",
    );
  }
  return {
    createFileRoute: () => (options: object) => ({ options }),
    useRouterState: ({
      select,
    }: {
      select: (state: typeof fixture.state) => unknown;
    }) => select(fixture.state),
    Outlet: () =>
      fixture.state.matches.some((m) => m.routeId === "/admin/login")
        ? React.createElement("p", null, "Standalone login")
        : React.createElement(ProtectedPage),
  };
});
vi.mock("@/hooks/useRequireAdmin", () => ({ useRequireAdmin: fixture.auth }));
vi.mock("@/components/ui/sidebar", () => ({
  SidebarProvider: ({ children }: { children: ReactNode }) => children,
  SidebarInset: ({ children }: { children: ReactNode }) => children,
}));
vi.mock("@/components/admin/AppSidebar", () => ({ AppSidebar: () => null }));
vi.mock("@/components/admin/AdminTopbar", () => ({ AdminTopbar: () => null }));
vi.mock("@/components/admin/SiteSwitcherContext", () => ({
  SiteSwitcherProvider: ({ children }: { children: ReactNode }) => children,
  useSiteSwitcher: () => fixture.sites,
}));
vi.mock("@/hooks/useTenant", async () => {
  const React = await import("react");
  return { EnglishUIContext: React.createContext(false) };
});
vi.mock("@/components/analytics", () => ({ FullScreenSpinner: () => null }));
vi.mock("@/components/BrandMark", () => ({ BrandMark: () => null }));
vi.mock("@/tenants", () => ({ TENANTS: {} }));

import { Route } from "../../routes/admin";
const Layout = Route.options.component as ComponentType;

describe("admin provider lifetime during login navigation", () => {
  beforeEach(() => {
    fixture.auth.mockClear();
    fixture.sites.sitesLoading = false;
    fixture.sites.sitesError = false;
  });
  it("waits for the site scope before rendering the protected workspace", () => {
    fixture.state.matches = [{ routeId: "/admin" }, { routeId: "/admin/" }];
    fixture.sites.sitesLoading = true;
    const html = renderToString(createElement(Layout));
    expect(html).toContain("Loading sites");
    expect(html).not.toContain("Protected admin");
  });
  it("offers a retry when the site scope could not be loaded", () => {
    fixture.state.matches = [{ routeId: "/admin" }, { routeId: "/admin/" }];
    fixture.sites.sitesError = true;
    const html = renderToString(createElement(Layout));
    expect(html).toContain("Could not load sites");
    expect(html).toContain("Try again");
    expect(html).not.toContain("Protected admin");
  });
  it("keeps auth context around the previous protected outlet while login is pending", () => {
    fixture.state.location.pathname = "/admin/login";
    fixture.state.matches = [{ routeId: "/admin" }, { routeId: "/admin/" }];
    expect(renderToString(createElement(Layout))).toContain("Protected admin");
    expect(fixture.auth).toHaveBeenCalledOnce();
  });
  it("renders committed login standalone without running the protected gate", () => {
    fixture.state.location.pathname = "/admin/login";
    fixture.state.matches = [
      { routeId: "/admin" },
      { routeId: "/admin/login" },
    ];
    expect(renderToString(createElement(Layout))).toContain("Standalone login");
    expect(fixture.auth).not.toHaveBeenCalled();
  });
  it("keeps login standalone while a protected navigation is still pending", () => {
    fixture.state.location.pathname = "/admin/overview";
    fixture.state.matches = [
      { routeId: "/admin" },
      { routeId: "/admin/login" },
    ];
    expect(renderToString(createElement(Layout))).toContain("Standalone login");
    expect(fixture.auth).not.toHaveBeenCalled();
  });
});
