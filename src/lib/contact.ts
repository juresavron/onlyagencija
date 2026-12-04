import { supabase } from "@/integrations/supabase/client";

export type ContactMessageInput = {
  /** Tenant key = sites.id ('gr', …). Use useTenant().key on public pages. */
  siteId: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  /**
   * WhatsApp number or Telegram username, as typed.
   *
   * Required, because both public forms that reach this helper — the contact
   * form and the profile submission — now ask for one and validate it with
   * isReachableMessenger. Keeping it optional would let a third form ship
   * silently writing '' and leave the operator with an unreachable creator.
   * Stored rows may still be empty: the column carries a '' default for the
   * ones written before the field existed.
   */
  messenger: string;
  submission?: {
    handle: string;
    instagram: string;
    tiktok: string;
    city: string;
    bio: string;
  };
};

/**
 * Insert a public contact/submission message stamped with the tenant's site.
 * contact_messages.site_id is NOT NULL — every public form (contact page,
 * profile submission) must go through this helper so the admin inbox can
 * filter per site.
 */
export async function submitContactMessage(
  input: ContactMessageInput,
): Promise<{ error: Error | null }> {
  const { error } = await supabase.from("contact_messages").insert({
    site_id: input.siteId,
    name: input.name,
    email: input.email,
    subject: input.subject ?? "",
    message: input.message,
    messenger: input.messenger,
    ...(input.submission
      ? { kind: "submission", submission: input.submission }
      : {}),
  });
  return { error: error ? new Error(error.message) : null };
}
