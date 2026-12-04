import { supabase } from "@/integrations/supabase/client";

/** New RPCs are deliberately invoker-security and admin-gated in the migration. */
export async function workflowRpc<T>(
  name: string,
  args: Record<string, unknown>,
): Promise<T> {
  const client = supabase as unknown as {
    rpc: (
      name: string,
      args: Record<string, unknown>,
    ) => Promise<{ data: T; error: { message: string } | null }>;
  };
  const { data, error } = await client.rpc(name, args);
  if (error) throw new Error(error.message);
  return data;
}

export async function workflowCreators(siteId?: string) {
  const rows: Array<{
    id: string;
    name: string;
    site_id: string;
    is_visible: boolean;
  }> = [];
  for (let offset = 0; ; offset += 500) {
    let q = supabase
      .from("creators")
      .select("id,name,site_id,is_visible")
      .order("id")
      .range(offset, offset + 499);
    if (siteId) q = q.eq("site_id", siteId);
    const { data, error } = await q;
    if (error) throw error;
    rows.push(...(data ?? []));
    if ((data?.length ?? 0) < 500) return rows;
  }
}
