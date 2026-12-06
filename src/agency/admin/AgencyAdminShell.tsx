import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import {
  BarChart3,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  ExternalLink,
  Home,
  Inbox,
  LogOut,
  X,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { agencyMarkets } from "../markets";
import { adminMarketForSection } from "./view";
import { applicationMarketLabel } from "../application-context";
import type { AgencyAdminUser } from "./contracts";
import "./shell.css";

export type AgencyAdminSection = "applications" | "analytics" | "content";

type ShellProps = {
  section: AgencyAdminSection;
  onSectionChange(section: AgencyAdminSection): void;
  market?: string;
  onMarketChange(value?: string): void;
  user: AgencyAdminUser;
  onSignOut(): void;
  children: ReactNode;
};

const sections = [
  { id: "applications", label: "Applications", icon: Inbox },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "content", label: "Blog", icon: BookOpen },
] as const;

function AgencyNavigation({
  section,
  onSectionChange,
  user,
  onSignOut,
}: Pick<ShellProps, "section" | "onSectionChange" | "user" | "onSignOut">) {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed" && !isMobile;
  const navigate = (next: AgencyAdminSection) => {
    onSectionChange(next);
    setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" className="agency-admin-shell-sidebar">
      <div
        className={`onlyworld-agency agency-admin-shell-rail${collapsed ? " agency-admin-shell-collapsed" : ""}`}
      >
        <SidebarHeader className="agency-admin-shell-sidebar-header">
          <button
            type="button"
            className="agency-admin-shell-brand"
            aria-label="Onlytop Agency workspace"
            onClick={() => navigate("applications")}
          >
            <span className="agency-admin-shell-monogram" aria-hidden>
              O
            </span>
            <span className="agency-admin-shell-brand-copy">
              <span className="agency-admin-shell-wordmark">
                Onlytop <span>Agency</span>
              </span>
              <span className="agency-admin-shell-brand-label">
                Private workspace
              </span>
            </span>
          </button>
          {isMobile && (
            <button
              type="button"
              className="agency-admin-shell-close"
              aria-label="Close navigation"
              onClick={() => setOpenMobile(false)}
            >
              <X size={18} aria-hidden />
            </button>
          )}
        </SidebarHeader>

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Workspace</SidebarGroupLabel>
            <SidebarGroupContent>
              <nav id="agency-admin-navigation" aria-label="Agency workspace">
                <SidebarMenu>
                  {sections.map((item) => (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        type="button"
                        isActive={section === item.id}
                        aria-current={section === item.id ? "page" : undefined}
                        aria-label={item.label}
                        tooltip={item.label}
                        className="agency-admin-shell-nav-button"
                        onClick={() => navigate(item.id)}
                      >
                        <item.icon size={16} aria-hidden />
                        <span>{item.label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </nav>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter className="agency-admin-shell-footer">
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <SidebarMenuButton
                    type="button"
                    size="lg"
                    tooltip="Agency account"
                    aria-label="Agency account menu"
                    className="agency-admin-shell-account-button"
                  >
                    <span className="agency-admin-shell-avatar" aria-hidden>
                      {user.email?.trim().slice(0, 1).toUpperCase() || "A"}
                    </span>
                    <span className="agency-admin-shell-account-copy">
                      <strong>Agency account</strong>
                      <span>{user.email || "Authorised administrator"}</span>
                    </span>
                    <ChevronsUpDown size={16} aria-hidden />
                  </SidebarMenuButton>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  side={isMobile ? "top" : "right"}
                  align="end"
                  className="onlyworld-agency agency-admin-shell-account-menu"
                >
                  <DropdownMenuLabel>
                    <span className="agency-admin-shell-account-label">
                      Signed in as
                    </span>
                    <span className="agency-admin-shell-account-email">
                      {user.email || "Agency account"}
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <a href="/">
                      <ExternalLink size={16} aria-hidden />
                      View public site
                    </a>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onSelect={() => {
                      setOpenMobile(false);
                      onSignOut();
                    }}
                  >
                    <LogOut size={16} aria-hidden />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}

function AgencyTopbar({
  section,
  onSectionChange,
  market,
  onMarketChange,
}: Pick<
  ShellProps,
  "section" | "onSectionChange" | "market" | "onMarketChange"
>) {
  const { isMobile, open, openMobile } = useSidebar();
  const trigger = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(openMobile);
  useEffect(() => {
    if (wasOpen.current && !openMobile) trigger.current?.focus();
    wasOpen.current = openMobile;
  }, [openMobile]);

  return (
    <header className="agency-admin-shell-topbar">
      <SidebarTrigger
        ref={trigger}
        type="button"
        aria-label={isMobile ? "Open navigation" : "Toggle navigation"}
        aria-expanded={isMobile ? openMobile : open}
        aria-controls="agency-admin-navigation"
        className="agency-admin-shell-trigger"
      />
      <span className="agency-admin-shell-divider" aria-hidden />
      <nav className="agency-admin-shell-breadcrumb" aria-label="Breadcrumbs">
        <button
          type="button"
          className="agency-admin-shell-home"
          aria-label="Applications workspace"
          onClick={() => onSectionChange("applications")}
        >
          <Home size={16} aria-hidden />
        </button>
        <ChevronRight
          className="agency-admin-shell-crumb-separator"
          size={14}
          aria-hidden
        />
        <span aria-current="page">
          {sections.find((item) => item.id === section)?.label}
        </span>
      </nav>
      <label className="agency-admin-shell-market">
        <span className="sr-only">Market</span>
        <select
          value={adminMarketForSection(section, market) ?? ""}
          onChange={(event) => onMarketChange(event.target.value || undefined)}
        >
          <option value="">All markets</option>
          {section === "applications" && (
            <option value="global">{applicationMarketLabel("global")}</option>
          )}
          {agencyMarkets.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
        <ChevronDown size={14} aria-hidden />
      </label>
    </header>
  );
}

export default function AgencyAdminShell({ children, ...props }: ShellProps) {
  return (
    <SidebarProvider
      className="agency-admin-shell"
      style={
        {
          "--sidebar-width": "16rem",
          "--sidebar-width-icon": "4rem",
        } as CSSProperties
      }
    >
      <AgencyNavigation {...props} />
      <SidebarInset
        id="agency-admin-main"
        tabIndex={-1}
        className="agency-admin-shell-workspace"
      >
        <AgencyTopbar {...props} />
        <div className="agency-admin-shell-content">{children}</div>
      </SidebarInset>
    </SidebarProvider>
  );
}
