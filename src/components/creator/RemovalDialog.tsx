import { useState } from "react";
import {
  UserX,
  Flag,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Send,
} from "lucide-react";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FormField } from "@/components/FormField";
import { submitRemovalRequest } from "@/lib/removal";
import { trackClick } from "@/lib/tracking";
import { localizedPath } from "@/tenants";
import { useT, useTenant } from "@/hooks/useTenant";
import type { Creator } from "@/lib/creators";

/**
 * Profile request flow — one dialog, two kinds, one tracked admin queue:
 *   kind="removal"  owner takedown: ownership confirmation required,
 *                   message optional.
 *   kind="report"   wrong/infringing profile info: no ownership checkbox,
 *                   message REQUIRED (a report needs a reason).
 * Both write first-class removal_requests rows (surfaced in Admin →
 * Removals & reports) — never the generic contact-message list, where
 * profile issues used to get lost.
 */
export function RemovalDialog({
  creator,
  kind = "removal",
}: {
  creator: Creator;
  kind?: "removal" | "report";
}) {
  const t = useT();
  const tenant = useTenant();
  const isReport = kind === "report";
  const profileUrl = `${tenant.siteUrl}${localizedPath(
    tenant,
    `/creator/${creator.slug}`,
  )}`;

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [serverErr, setServerErr] = useState<string | null>(null);

  function reset() {
    setForm({ name: "", email: "", message: "" });
    setConfirmed(false);
    setErrors({});
    setStatus("idle");
    setServerErr(null);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerErr(null);
    // Honeypot — silent spam protection (mirrors the contact form).
    if ((e.currentTarget as HTMLFormElement).website?.value) return;
    const schema = z.object({
      name: z.string().trim().min(2, t("contact.validation.nameMin")).max(100),
      email: z.string().trim().email(t("contact.validation.email")).max(255),
      // A report must say what is wrong; a removal is self-explanatory.
      message: isReport
        ? z
            .string()
            .trim()
            .min(10, t("contact.validation.messageMin"))
            .max(2000)
        : z.string().trim().max(2000).optional().default(""),
    });
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues)
        errs[issue.path[0] as string] = issue.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus("loading");
    const { error } = await submitRemovalRequest({
      siteId: tenant.key,
      name: parsed.data.name,
      email: parsed.data.email,
      profileUrl,
      message: parsed.data.message,
      kind,
    });
    if (error) {
      setServerErr(t("contact.error.send"));
      setStatus("idle");
    } else {
      setStatus("success");
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) reset();
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          onPointerDown={() =>
            trackClick(creator.slug, kind, isReport ? "report" : "removal")
          }
          aria-label={t(isReport ? "profile.report" : "profile.removal")}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-xs text-muted-foreground transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] hover:text-foreground"
        >
          {isReport ? (
            <Flag className="h-3 w-3" />
          ) : (
            <UserX className="h-3 w-3" />
          )}{" "}
          {t(isReport ? "profile.report" : "profile.removal")}
        </button>
      </DialogTrigger>
      <DialogContent
        className="max-w-md"
        closeLabel={t("shared.dialog.close")}
        aria-describedby={isReport ? undefined : "removal-intro"}
      >
        {status === "success" ? (
          <div className="py-4 text-center" role="status" aria-live="polite">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--success-soft)]">
              <CheckCircle2 className="h-6 w-6 text-[var(--success)]" />
            </div>
            <DialogTitle className="h3 mt-4">
              {t("contact.success.title")}
            </DialogTitle>
            <DialogDescription className="mt-2 text-muted-foreground">
              {t("contact.success.text")}
            </DialogDescription>
          </div>
        ) : (
          <>
            <DialogHeader className="text-left">
              <DialogTitle className="h3">
                {t(isReport ? "profile.report" : "profile.removal")}
              </DialogTitle>
              {/* Reports carry no intro — the required message field is the
                  form; the removal intro's identity wording doesn't apply. */}
              {!isReport && (
                <DialogDescription id="removal-intro">
                  {t("profile.removal.intro")}
                </DialogDescription>
              )}
            </DialogHeader>
            <form onSubmit={submit} noValidate className="mt-2 space-y-4">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />
              <FormField label={t("contact.form.name")} error={errors.name}>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  required
                  className={`input ${errors.name ? "input-error" : ""}`}
                  placeholder={t("contact.form.namePlaceholder")}
                />
              </FormField>
              <FormField label={t("contact.form.email")} error={errors.email}>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  required
                  className={`input ${errors.email ? "input-error" : ""}`}
                  placeholder={t("contact.form.emailPlaceholder")}
                />
              </FormField>
              <FormField
                label={t("contact.form.message")}
                error={errors.message}
              >
                <textarea
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  maxLength={2000}
                  rows={3}
                  className={`textarea ${errors.message ? "input-error" : ""}`}
                  placeholder={t("contact.form.messagePlaceholder")}
                />
              </FormField>

              {/* Ownership confirmation applies to takedowns only — anyone
                  may file a report. */}
              {!isReport && (
                <label className="flex cursor-pointer items-start gap-2 text-sm text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(e) => setConfirmed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--primary)]"
                  />
                  <span>{t("profile.removal.confirm")}</span>
                </label>
              )}

              {serverErr && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="flex items-center gap-2 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" /> {serverErr}
                </div>
              )}

              <button
                type="submit"
                disabled={(!isReport && !confirmed) || status === "loading"}
                className="btn btn-primary btn-block disabled:opacity-60"
              >
                {status === "loading" ? (
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
                ) : (
                  <Send className="h-4 w-4 shrink-0" />
                )}
                {t(isReport ? "profile.report" : "profile.removal")}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
