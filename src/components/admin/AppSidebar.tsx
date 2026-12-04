import { Link, useRouterState } from "@tanstack/react-router";
import {
  BadgeEuro,
  BarChart3,
  Inbox,
  LogOut,
  Mail,
  Map as MapIcon,
  Users,
  UserX,
  ChevronsUpDown,
  ExternalLink,
  Star,
  Download,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { BrandMark } from "@/components/BrandMark";
import { useAdminAuth } from "@/components/admin/AdminAuthContext";

type Item = { to: string; label: string; icon: typeof Users; exact?: boolean };

const GROUPS: { label: string; items: Item[] }[] = [
  {
    label: "Workspace",
    items: [
      { to: "/admin/overview", label: "Overview", icon: Inbox },
      { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Operations",
    items: [
      { to: "/admin/messages", label: "Messages & submissions", icon: Mail },
      { to: "/admin/orders", label: "Promotion orders", icon: BadgeEuro },
      { to: "/admin/removals", label: "Removals & reports", icon: UserX },
    ],
  },
  {
    label: "Content",
    items: [
      { to: "/admin", label: "Creators", icon: Users, exact: true },
      { to: "/admin/managed", label: "Managed creators", icon: Star },
      { to: "/admin/import", label: "Import queue", icon: Download },
      { to: "/admin/taxonomies", label: "Categories", icon: Inbox },
    ],
  },
  {
    label: "Site tools",
    items: [{ to: "/admin/sitemap", label: "Sitemap", icon: MapIcon }],
  },
];

export function AppSidebar() {
  const { logout } = useAdminAuth();
  const { state } = useSidebar();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const collapsed = state === "collapsed";

  const isActive = (it: Item) =>
    it.exact ? path === it.to : path.startsWith(it.to);

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link
          to="/"
          className="flex items-center gap-2.5 px-1.5 py-1"
          aria-label="Fans Network"
        >
          <BrandMark className="relative shrink-0" />
          {!collapsed && (
            <span className="leading-tight">
              <span className="block text-[15px] font-bold tracking-tight text-sidebar-foreground">
                Fans<span className="text-primary">Network</span>
              </span>
              <span className="block text-[11px] font-medium text-muted-foreground">
                Admin panel
              </span>
            </span>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {GROUPS.map((g) => (
          <SidebarGroup key={g.label}>
            <SidebarGroupLabel>{g.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {g.items.map((it) => (
                  <SidebarMenuItem key={it.to}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(it)}
                      tooltip={it.label}
                      className="data-[active=true]:bg-[var(--primary-soft)] data-[active=true]:font-medium data-[active=true]:text-foreground data-[active=true]:shadow-[inset_2px_0_0_var(--primary)]"
                    >
                      <Link to={it.to}>
                        <it.icon className="h-4 w-4" />
                        <span>{it.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary text-xs font-bold">
                    A
                  </span>
                  <span className="flex flex-1 flex-col text-left leading-tight">
                    <span className="text-sm font-semibold">Admin</span>
                    <span className="text-[11px] text-muted-foreground">
                      Manage network
                    </span>
                  </span>
                  <ChevronsUpDown className="ml-auto h-4 w-4 text-muted-foreground" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-52">
                <DropdownMenuLabel className="microlabel">
                  Account
                </DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <Link to="/">
                    <ExternalLink className="h-4 w-4" /> View public site
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="h-4 w-4" /> Sign out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
