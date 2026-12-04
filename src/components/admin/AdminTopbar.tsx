import { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, ChevronLeft, ChevronRight, Home } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { supabase } from "@/integrations/supabase/client";

type Crumb = { label: string; to?: string };

const STATIC_LABELS: Record<string, string> = {
  "/admin": "Creators",
  "/admin/analytics": "Analytics",
  "/admin/messages": "Messages",
  "/admin/taxonomies": "Categories",
  "/admin/sitemap": "Sitemap",
  "/admin/managed": "Managed creators",
  "/admin/import": "Import queue",
  "/admin/orders": "Promotion orders",
  "/admin/removals": "Removals & reports",
  "/admin/overview": "Overview",
};

function useCrumbs(): Crumb[] {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isCreatorAnalytics = /^\/admin\/analytics\/[^/]+$/.test(path);
  const creatorId = isCreatorAnalytics ? (path.split("/").pop() ?? null) : null;

  const { data: creator } = useQuery({
    queryKey: ["admin-breadcrumb-creator", creatorId],
    enabled: !!creatorId,
    queryFn: async () => {
      const { data } = await supabase
        .from("creators")
        .select("name")
        .eq("id", creatorId!)
        .maybeSingle();
      return data as { name: string } | null;
    },
  });

  if (path === "/admin") return [{ label: "Creators" }];
  if (isCreatorAnalytics) {
    return [
      { label: "Analytics", to: "/admin/analytics" },
      { label: creator?.name ?? "Creator" },
    ];
  }
  const label = STATIC_LABELS[path];
  if (label) return [{ label }];
  return [{ label: "Admin" }];
}

/**
 * Always-visible indicator of the site currently being edited — wrong-site
 * edits are one memory-lapse away without it. It is also the site switcher.
 *
 * The control is a VISIBLE native <select> styled as the chip. iOS Safari does
 * not reliably open an opacity:0 select (and a Radix menu trigger did not open
 * on touch at all), but a real, visible native <select> opens the OS picker on
 * a single tap on every device. The status dot and caret are non-interactive
 * overlays (pointer-events-none) so taps always land on the select itself.
 */
function SiteChip() {
  const { siteId, setSiteId, sites, sitesLoading, sitesError } =
    useSiteSwitcher();

  return (
    <div
      className={`relative inline-flex min-w-0 max-w-[45vw] items-center rounded-full border text-xs transition-colors focus-within:ring-2 focus-within:ring-ring sm:max-w-xs ${
        siteId
          ? "border-[var(--primary)]/40 bg-[var(--primary-soft)] text-foreground"
          : "border-border bg-muted/50 text-muted-foreground"
      }`}
    >
      {/* Status dot — decorative, taps fall through to the select. */}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-2.5 h-2 w-2 rounded-full ${siteId ? "bg-primary" : "bg-muted-foreground/40"}`}
      />
      <select
        aria-label="Change site"
        title="Change site"
        disabled={sitesLoading || sitesError}
        value={sitesLoading || sitesError ? "" : (siteId ?? "all")}
        onChange={(e) =>
          setSiteId(e.target.value === "all" ? null : e.target.value)
        }
        className="w-full min-w-0 cursor-pointer appearance-none truncate rounded-full bg-transparent py-1 pl-6 pr-7 font-medium text-inherit outline-none"
      >
        {(sitesLoading || sitesError) && (
          <option value="">
            {sitesError ? "Sites unavailable" : "Loading sites…"}
          </option>
        )}
        <option value="all">All sites</option>
        {sites.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} — {s.domain}
          </option>
        ))}
      </select>
      {/* Caret — decorative, taps fall through to the select. */}
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-2 h-3 w-3 text-muted-foreground"
      />
    </div>
  );
}

export function AdminTopbar({ actions }: { actions?: ReactNode }) {
  const crumbs = useCrumbs();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const networkScope = [
    "/admin/managed",
    "/admin/import",
    "/admin/sitemap",
  ].includes(path);
  const parent = crumbs.length > 1 ? crumbs[crumbs.length - 2] : null;

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background/95 px-3 backdrop-blur sm:px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mx-1 h-5" />

      <nav
        aria-label="Breadcrumbs"
        className="flex min-w-0 flex-1 items-center gap-1 text-sm"
      >
        {parent?.to && (
          <Link
            to={parent.to}
            className="-ml-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:hidden"
            aria-label={`Back to ${parent.label}`}
          >
            <ChevronLeft className="h-4 w-4" />
          </Link>
        )}
        <Link
          to="/admin"
          className="hidden h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:inline-flex"
          aria-label="Admin home"
        >
          <Home className="h-3.5 w-3.5" />
        </Link>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          const isParent = !last;
          return (
            <span
              key={i}
              className={`min-w-0 items-center gap-1 ${isParent ? "hidden sm:flex" : "flex"}`}
            >
              <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground/50 sm:inline" />
              {last || !c.to ? (
                <span
                  className={`truncate ${last ? "text-base font-semibold text-foreground sm:text-sm" : "text-muted-foreground"}`}
                >
                  {c.label}
                </span>
              ) : (
                <Link
                  to={c.to}
                  className="truncate text-muted-foreground transition-colors hover:text-foreground"
                >
                  {c.label}
                </Link>
              )}
            </span>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        {networkScope ? (
          <span className="tag">Network-wide</span>
        ) : (
          <SiteChip />
        )}
        {actions}
      </div>
    </header>
  );
}
