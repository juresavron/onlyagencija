import { useState } from "react";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { z } from "zod";
import { submitContactMessage } from "@/lib/contact";
import { isReachableMessenger } from "@/lib/messenger";
import { FormField } from "@/components/FormField";
import { ReplyNotice } from "@/components/ReplyNotice";
import { useT, useTenant } from "@/hooks/useTenant";

type Translate = ReturnType<typeof useT>;

function makeSchema(t: Translate) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(2, t("shared.submit.validation.nameMin"))
      .max(100),
    handle: z
      .string()
      .trim()
      .min(2, t("shared.submit.validation.handle"))
      .max(100),
    email: z
      .string()
      .trim()
      .email(t("shared.submit.validation.email"))
      .max(255),
    messenger: z
      .string()
      .trim()
      .max(64)
      .refine(
        (value) => !value || isReachableMessenger(value),
        t("shared.submit.validation.messenger"),
      ),
    subject: z.string().trim().max(200).optional().default(""),
    message: z
      .string()
      .trim()
      .min(10, t("shared.submit.validation.messageMin"))
      .max(1500),
  });
}

export function ProfileSubmissionForm() {
  const t = useT();
  const tenant = useTenant();
  const [form, setForm] = useState({
    name: "",
    handle: "",
    instagram: "",
    tiktok: "",
    email: "",
    messenger: "",
    city: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [serverErr, setServerErr] = useState<string | null>(null);
  // Survives the reset below: the success screen names the address the answer
  // is going to, and the form itself has been emptied by then.
  const [sentTo, setSentTo] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setServerErr(null);
    if ((e.currentTarget as HTMLFormElement).website?.value) return;
    const normalizedHandle = form.handle.trim().replace(/^@+/, "");
    const ig = form.instagram.trim().replace(/^@+/, "");
    const tt = form.tiktok.trim().replace(/^@+/, "");
    const composed = {
      name: form.name,
      handle: normalizedHandle,
      email: form.email,
      messenger: form.messenger,
      subject: `${t("shared.submit.subject", { handle: normalizedHandle || form.name })}${form.city ? ` (${form.city})` : ""}`,
      message: `${t("shared.submit.bodyHandle")}: @${normalizedHandle || "—"}\nInstagram: ${ig ? `@${ig}` : "—"}\nTikTok: ${tt ? `@${tt}` : "—"}\n${t("shared.submit.bodyCity")}: ${form.city || "—"}\n\n${form.message}`,
    };
    const parsed = makeSchema(t).safeParse({
      ...composed,
      message: form.message,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as string;
        errs[key] = issue.message;
      }
      setErrors(errs);
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(),
      );
      return;
    }
    setErrors({});
    setStatus("loading");
    const { handle: _h, ...insertable } = parsed.data;
    const { error } = await submitContactMessage({
      siteId: tenant.key,
      ...insertable,
      message: composed.message,
      submission: {
        handle: normalizedHandle,
        instagram: ig,
        tiktok: tt,
        city: form.city.trim(),
        bio: form.message.trim(),
      },
    });
    if (error) {
      console.error("ProfileSubmissionForm insert error:", error.message);
      setServerErr(t("shared.submit.error"));
      setStatus("idle");
    } else {
      setSentTo(parsed.data.email);
      setStatus("success");
      setForm({
        name: "",
        handle: "",
        instagram: "",
        tiktok: "",
        email: "",
        messenger: "",
        city: "",
        message: "",
      });
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="animate-in fade-in zoom-in-95 text-center duration-[var(--dur-slow)] ease-[var(--ease-out)]"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--success-soft)]">
          <CheckCircle2 className="h-7 w-7 text-[var(--success)]" />
        </div>
        <h3 className="h2 mt-5">{t("shared.submit.success.title")}</h3>
        <p className="mt-2 text-muted-foreground">
          {t("shared.submit.success.text")}
        </p>
        <ReplyNotice email={sentTo} />
        <button
          onClick={() => setStatus("idle")}
          className="btn btn-secondary btn-sm mt-6"
        >
          {t("shared.submit.success.again")}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      aria-busy={status === "loading"}
      className="space-y-4 text-left"
    >
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      {Object.keys(errors).length > 0 && (
        <div
          role="alert"
          tabIndex={-1}
          className="rounded-lg border border-border p-3 text-sm"
        >
          <ul className="list-disc pl-4">
            {Object.values(errors).map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <FormField label={t("shared.submit.form.name")} error={errors.name}>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            maxLength={100}
            required
            autoComplete="name"
            aria-invalid={errors.name ? true : undefined}
            className={`input ${errors.name ? "input-error" : ""}`}
            placeholder={t("shared.submit.form.namePlaceholder")}
          />
        </FormField>
        <FormField label={t("shared.submit.form.handle")} error={errors.handle}>
          <input
            value={form.handle}
            onChange={(e) => setForm({ ...form, handle: e.target.value })}
            maxLength={100}
            required
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            aria-invalid={errors.handle ? true : undefined}
            className={`input ${errors.handle ? "input-error" : ""}`}
            placeholder={t("shared.submit.form.handlePlaceholder")}
          />
        </FormField>
        <FormField label={t("shared.submit.form.instagram")}>
          <input
            value={form.instagram}
            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
            maxLength={100}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="input"
            placeholder={t("shared.submit.form.instagramPlaceholder")}
          />
        </FormField>
        <FormField label={t("shared.submit.form.tiktok")}>
          <input
            value={form.tiktok}
            onChange={(e) => setForm({ ...form, tiktok: e.target.value })}
            maxLength={100}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            className="input"
            placeholder={t("shared.submit.form.tiktokPlaceholder")}
          />
        </FormField>
        <FormField label={t("shared.submit.form.email")} error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            maxLength={255}
            required
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            className={`input ${errors.email ? "input-error" : ""}`}
            placeholder={t("shared.submit.form.emailPlaceholder")}
          />
        </FormField>
        {/* Private contact, not a social link. It sits next to Email rather
            than beside the Instagram/TikTok fields above precisely because
            those two ARE published on her profile and this one never is — the
            hint says so before she decides whether to type it. */}
        <FormField
          label={`${t("shared.submit.form.messenger")} (${t("advertise.p.optional")})`}
          hint={t("shared.messenger.private")}
          error={errors.messenger}
        >
          <input
            type="text"
            value={form.messenger}
            onChange={(e) => setForm({ ...form, messenger: e.target.value })}
            maxLength={64}
            autoComplete="tel"
            aria-invalid={errors.messenger ? true : undefined}
            className={`input ${errors.messenger ? "input-error" : ""}`}
            placeholder={t("shared.submit.form.messengerPlaceholder")}
          />
        </FormField>
        <FormField label={t("shared.submit.form.city")}>
          <input
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            maxLength={100}
            autoComplete="address-level2"
            className="input"
            placeholder={t("shared.submit.form.cityPlaceholder")}
          />
        </FormField>
      </div>
      <FormField label={t("shared.submit.form.about")} error={errors.message}>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          maxLength={1500}
          required
          rows={5}
          aria-invalid={errors.message ? true : undefined}
          className={`textarea ${errors.message ? "input-error" : ""}`}
          placeholder={t("shared.submit.form.aboutPlaceholder")}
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
          ? t("shared.submit.sending")
          : t("shared.submit.send")}
      </button>
      <p className="caption text-center">{t("shared.submit.consent")}</p>
    </form>
  );
}
