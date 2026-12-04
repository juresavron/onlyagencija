import { toast } from "sonner";

/**
 * Copy a URL to the clipboard with a success toast, falling back to a prompt
 * when the Clipboard API is unavailable or blocked. Consolidates the handler
 * previously duplicated across the admin table and analytics routes.
 */
export async function copyLink(url: string, successMsg: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(url);
    toast.success(successMsg);
  } catch {
    window.prompt("Kopiraj link:", url);
  }
}
