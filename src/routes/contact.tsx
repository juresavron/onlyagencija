import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { submitContactMessage } from "@/lib/contact";
import { isReachableMessenger } from "@/lib/messenger";
import { buildMeta } from "@/lib/seo";
import { getMessages, msg, tenantParams } from "@/i18n";
import { useT, useTenant } from "@/hooks/useTenant";
import { DEV_TENANT, type SiteConfig } from "@/tenants";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageShell } from "@/components/PageShell";
import { PageHeader } from "@/components/PageHeader";
import { FormField } from "@/components/FormField";
import { ReplyNotice } from "@/components/ReplyNotice";

export const Route = createFileRoute("/contact")({
  // Prefill from ?subject / ?message so the profile "Report" / "Request
  // removal" links land on a ready-to-send form (canonical stays clean).
  validateSearch: (
    search: Record<string, unknown>,
  ): { subject?: string; message?: string } => ({
    subject: typeof search.subject === "string" ? search.subject : undefined,
    message: typeof search.message === "string" ? search.message : undefined,
  }),
  head: ({ match }) => {
    const t = (match.context as { tenant?: SiteConfig }).tenant ?? DEV_TENANT;
    const m = getMessages(t.locale.lang);
    const tp = tenantParams(t);
    return {
      ...buildMeta(t, {
        title: msg(m, "contact.meta.title", { ...tp, site: t.name }),
        description: msg(m, "contact.meta.description", {
          ...tp,
          site: t.name,
        }),
        path: "/contact",
      }),
    };
  },
  component: ContactPage,
});

function ContactPage() {
  const t = useT();
  const tenant = useTenant();
  const { subject: qSubject, message: qMessage } = Route.useSearch();
  const [form, setForm] = useState({
    name: "",
    email: "",
    messenger: "",
    subject: qSubject ?? "",
    message: qMessage ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [serverErr, setServerErr] = useState<string | null>(null);
  // Survives the reset below, so the success screen can name the address the
  // reply is going to after the form has been emptied.
  const [sentTo, setSentTo] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerErr(null);
    // Honeypot — silent spam protection
    if ((e.currentTarget as HTMLFormElement).website?.value) return;
    const schema = z.object({
      name: z.string().trim().min(2, t("contact.validation.nameMin")).max(100),
      email: z.string().trim().email(t("contact.validation.email")).max(255),
      messenger: z
        .string()
        .trim()
        .max(64)
        .refine(
          (value) => !value || isReachableMessenger(value),
          t("contact.validation.messenger"),
        ),
      subject: z.string().trim().max(200).optional().default(""),
      message: z
        .string()
        .trim()
        .min(10, t("contact.validation.messageMin"))
        .max(2000),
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
    const { error } = await submitContactMessage({
      siteId: tenant.key,
      ...parsed.data,
    });
    if (error) {
      setServerErr(t("contact.error.send"));
      setStatus("idle");
    } else {
      setSentTo(parsed.data.email);
      setStatus("success");
      setForm({
        name: "",
        email: "",
        messenger: "",
        subject: "",
        message: "",
      });
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <PageShell width="narrow">
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
          <Mail className="h-6 w-6 text-primary" />
        </div>
        <PageHeader
          align="center"
          title={
            <span className="block text-balance">{t("contact.title")}</span>
          }
          lead={t("contact.lead")}
          breadcrumbs={[
            { label: t("nav.home"), to: "/" },
            { label: t("nav.contact") },
          ]}
        />

        {status === "success" ? (
          <div
            role="status"
            aria-live="polite"
            className="card-base animate-in fade-in zoom-in-95 p-10 text-center shadow-[var(--shadow-1)] duration-[var(--dur-slow)] ease-[var(--ease-out)]"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--success-soft)]">
              <CheckCircle2 className="h-7 w-7 text-[var(--success)]" />
            </div>
            <h2 className="h2 mt-5">{t("contact.success.title")}</h2>
            <p className="mt-2 text-muted-foreground">
              {t("contact.success.text")}
            </p>
            <ReplyNotice email={sentTo} />
            <button
              onClick={() => setStatus("idle")}
              className="btn btn-secondary btn-sm mt-6"
            >
              {t("contact.success.again")}
            </button>
          </div>
        ) : (
          <form
            onSubmit={submit}
            noValidate
            aria-busy={status === "loading"}
            className="card-base space-y-4 p-6 shadow-[var(--shadow-1)] md:p-8"
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />
            <div className="grid gap-4 md:grid-cols-2">
              <FormField label={t("contact.form.name")} error={errors.name}>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  required
                  aria-invalid={errors.name ? true : undefined}
                  className={`input ${errors.name ? "input-error" : ""}`}
                  placeholder={t("contact.form.namePlaceholder")}
                />
              </FormField>
              <FormField label={t("contact.form.email")} error={errors.email}>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  required
                  aria-invalid={errors.email ? true : undefined}
                  className={`input ${errors.email ? "input-error" : ""}`}
                  placeholder={t("contact.form.emailPlaceholder")}
                />
              </FormField>
            </div>
            <FormField
              label={`${t("contact.form.messenger")} (${t("advertise.p.optional")})`}
              hint={t("shared.messenger.private")}
              error={errors.messenger}
            >
              <input
                id="contact-messenger"
                name="messenger"
                type="text"
                inputMode="text"
                autoComplete="tel"
                value={form.messenger}
                onChange={(e) =>
                  setForm({ ...form, messenger: e.target.value })
                }
                maxLength={64}
                aria-invalid={errors.messenger ? true : undefined}
                className={`input ${errors.messenger ? "input-error" : ""}`}
                placeholder={t("contact.form.messengerPlaceholder")}
              />
            </FormField>
            <FormField label={t("contact.form.subject")} error={errors.subject}>
              <input
                id="contact-subject"
                name="subject"
                autoComplete="off"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                maxLength={200}
                aria-invalid={errors.subject ? true : undefined}
                className={`input ${errors.subject ? "input-error" : ""}`}
                placeholder={t("contact.form.subjectPlaceholder")}
              />
            </FormField>
            <FormField label={t("contact.form.message")} error={errors.message}>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                maxLength={2000}
                required
                rows={6}
                aria-invalid={errors.message ? true : undefined}
                className={`textarea ${errors.message ? "input-error" : ""}`}
                placeholder={t("contact.form.messagePlaceholder")}
              />
              {form.message.length > 0 && (
                <div className="caption stat mt-1 text-right">
                  {form.message.length} / 2000
                </div>
              )}
            </FormField>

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
              disabled={status === "loading"}
              className="btn btn-primary btn-lg btn-block disabled:opacity-70"
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" />
              ) : (
                <Send className="h-4 w-4 shrink-0" />
              )}
              {status === "loading"
                ? t("contact.form.sending")
                : t("contact.form.send")}
            </button>
            <p className="caption text-center">{t("contact.form.consent")}</p>
          </form>
        )}
      </PageShell>
      <SiteFooter />
    </div>
  );
}
