import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useSiteSwitcher } from "@/components/admin/SiteSwitcherContext";
import { PageHeader } from "@/components/admin/PageHeader";
import { QueryErrorCard } from "@/components/admin/QueryErrorCard";

export const Route = createFileRoute("/admin/overview")({
  component: Overview,
});
function Overview() {
  const { siteId } = useSiteSwitcher();
  const q = useQuery({
    queryKey: ["admin-overview", siteId],
    refetchInterval: 60000,
    queryFn: async () => {
      let messages = supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .in("workflow_status", ["new", "in_progress"]);
      let orders = supabase
        .from("promo_orders")
        .select("id", { count: "exact", head: true })
        .in("status", ["new", "invoiced", "paid"]);
      let reports = supabase
        .from("removal_requests")
        .select("id", { count: "exact", head: true })
        .eq("handled", false);
      let due = supabase
        .from("contact_messages")
        .select("id", { count: "exact", head: true })
        .lte("follow_up_at", new Date().toISOString())
        .neq("workflow_status", "archived");
      let expired = supabase
        .from("promo_orders")
        .select("id", { count: "exact", head: true })
        .eq("status", "live")
        .lte("ends_at", new Date().toISOString());
      if (siteId) {
        messages = messages.eq("site_id", siteId);
        orders = orders.eq("site_id", siteId);
        reports = reports.eq("site_id", siteId);
        due = due.eq("site_id", siteId);
        expired = expired.eq("site_id", siteId);
      }
      const results = await Promise.all([
        messages,
        orders,
        reports,
        due,
        expired,
      ]);
      for (const result of results) if (result.error) throw result.error;
      return results.map((r) => r.count ?? 0);
    },
  });
  const cards = [
    {
      title: "Open messages & submissions",
      to: "/admin/messages",
      hint: "Review requests and prepare hidden drafts",
    },
    {
      title: "Orders to fulfil",
      to: "/admin/orders",
      hint: "Invoice, confirm payment and record delivery",
    },
    {
      title: "Pending reports",
      to: "/admin/removals",
      hint: "Review, correct or hide the affected profile",
    },
    {
      title: "Follow-ups due",
      to: "/admin/messages",
      hint: "Replies and tasks due now",
    },
    {
      title: "Promotion periods ended",
      to: "/admin/orders",
      hint: "Review removal or renewal of placements",
    },
  ];
  return (
    <main className="mx-auto w-full max-w-7xl space-y-6 p-4 py-6">
      <PageHeader
        title="Overview"
        description="The work that needs your attention."
      />
      {q.isError ? (
        <QueryErrorCard onRetry={() => q.refetch()} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Link
              key={c.title}
              to={c.to}
              search={
                c.title === "Follow-ups due"
                  ? { filter: "due" }
                  : c.title === "Promotion periods ended"
                    ? { filter: "expired" }
                    : {}
              }
              className="card-base card-hover p-5"
            >
              <h2 className="font-semibold">{c.title}</h2>
              <p className="my-3 text-3xl font-semibold tabular-nums">
                {q.isPending ? "…" : q.data?.[i]}
              </p>
              <p className="caption">{c.hint}</p>
            </Link>
          ))}
        </div>
      )}
      <Link to="/admin/analytics" className="btn btn-secondary">
        View website visitors
      </Link>
    </main>
  );
}
