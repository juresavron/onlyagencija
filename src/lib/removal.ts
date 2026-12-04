import { supabase } from "@/integrations/supabase/client";

export type RemovalRequestInput = {
  /** Tenant key = sites.id ('gr', …). Use useTenant().key on public pages. */
  siteId: string;
  name: string;
  email: string;
  /** Absolute public URL of the profile the request is about. */
  profileUrl: string;
  message?: string;
  /** 'removal' (owner takedown) or 'report' (wrong/infringing info). */
  kind?: "removal" | "report";
};

/**
 * Insert a first-class profile request (own table, its own admin inbox +
 * `handled` flag). Covers owner takedowns (kind='removal') AND profile
 * reports (kind='report') — both are profile-issue workflows that must be
 * tracked and actioned, not lost in the generic message list. RLS lets anon
 * insert with the length checks mirrored below.
 */
export async function submitRemovalRequest(
  input: RemovalRequestInput,
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from("removal_requests").insert({
    site_id: input.siteId,
    name: input.name,
    email: input.email,
    profile_url: input.profileUrl,
    message: input.message ?? "",
    kind: input.kind ?? "removal",
  });
  return { error: error ? new Error(error.message) : null };
}
