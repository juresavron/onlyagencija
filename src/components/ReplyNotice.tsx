import { MailCheck } from "lucide-react";
import { useT } from "@/hooks/useTenant";

/**
 * What happens after a public form is sent: which address the answer goes to,
 * and where to look when it is not in the inbox.
 *
 * The address is echoed back because it is the one answer on the form she can
 * get wrong in a way nothing else catches — a mistyped address is
 * indistinguishable from being ignored, and this screen is the last moment she
 * still remembers what she typed. The spam line is here for the same reason:
 * the reply is an unsolicited first contact from a domain she has never
 * corresponded with, which is exactly what a spam filter is built to hold back.
 */
export function ReplyNotice({ email }: { email: string }) {
  const t = useT();
  const line = t("shared.reply.channel", { email });
  // Emphasise the address inside the translated sentence rather than splitting
  // the string into fragments around it: word order around the placeholder
  // differs across the 18 catalogs, and a fragment pair cannot express that.
  const at = line.indexOf(email);
  return (
    <div className="mt-6 flex gap-3 rounded-lg bg-muted/50 px-4 py-3 text-left">
      <MailCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
      <div>
        <p className="text-sm text-muted-foreground">
          {at === -1 ? (
            line
          ) : (
            <>
              {line.slice(0, at)}
              <span className="font-medium break-all text-foreground">
                {email}
              </span>
              {line.slice(at + email.length)}
            </>
          )}
        </p>
        <p className="caption mt-1">{t("shared.reply.spam")}</p>
      </div>
    </div>
  );
}
