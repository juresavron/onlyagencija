import { marketHome } from "./market-links";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AgencyFrame } from "./AgencyFrame";
import { PageHeader } from "@/components/PageHeader";
import { FormField } from "@/components/FormField";
import { useApplicationI18n } from "./application-i18n";
import { getPrivacyPolicyCopy } from "./locales/privacy-policy-copy";
import {
  clearApplicationReceipt,
  readApplicationReceipt,
} from "./application-draft";
import "./application-withdrawal.css";

type WithdrawalField = "reference" | "email" | "confirm";
type WithdrawalErrors = Partial<Record<WithdrawalField, string>>;
const referencePattern =
  /^OA-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function ApplicationWithdrawal() {
  const { t, agencyCatalog } = useApplicationI18n();
  const marketId = agencyCatalog?.marketId;
  const copy = getPrivacyPolicyCopy(marketId);
  const query = marketId ? `?market=${encodeURIComponent(marketId)}` : "";
  const homeHref = marketId ? marketHome(marketId) : "/";
  const [reference, setReference] = useState("");
  const [email, setEmail] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [pending, setPending] = useState(false);
  const [complete, setComplete] = useState(false);
  const [errors, setErrors] = useState<WithdrawalErrors>({});
  const [failure, setFailure] = useState("");
  const referenceRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const failureRef = useRef<HTMLParagraphElement>(null);
  const request = useRef<AbortController | null>(null);
  const submissionLock = useRef(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    try {
      const receipt = readApplicationReceipt(window.sessionStorage);
      if (receipt) setReference((current) => current || receipt.reference);
    } catch {
      // A receipt is optional; the reference can always be entered manually.
    }
    return () => {
      mounted.current = false;
      request.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (complete) resultRef.current?.focus();
    else if (failure) failureRef.current?.focus();
  }, [complete, failure]);

  function focusError(issues: WithdrawalErrors) {
    if (issues.reference) referenceRef.current?.focus();
    else if (issues.email) emailRef.current?.focus();
    else if (issues.confirm) confirmRef.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submissionLock.current) return;
    const submittedReference = reference.trim();
    const submittedEmail = email.trim();
    const issues: WithdrawalErrors = {};
    if (!referencePattern.test(submittedReference))
      issues.reference = copy.errorReference;
    if (
      submittedEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submittedEmail)
    )
      issues.email = copy.errorEmail;
    if (!confirm) issues.confirm = copy.errorConfirm;
    setErrors(issues);
    setFailure("");
    if (Object.values(issues).some(Boolean)) {
      focusError(issues);
      return;
    }
    submissionLock.current = true;
    setPending(true);
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch("/api/application-withdrawal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        cache: "no-store",
        redirect: "error",
        signal: controller.signal,
        body: JSON.stringify({
          reference: submittedReference,
          email: submittedEmail,
          confirm: true,
        }),
      });
      const result: unknown = await response.json().catch(() => null);
      const body =
        result && typeof result === "object" && !Array.isArray(result)
          ? (result as Record<string, unknown>)
          : null;
      if (!response.ok || body?.ok !== true) {
        if (
          response.status === 400 &&
          body?.fields &&
          typeof body.fields === "object" &&
          !Array.isArray(body.fields)
        ) {
          const fields = body.fields as Record<string, unknown>;
          const serverErrors: WithdrawalErrors = {};
          if (typeof fields.reference === "string")
            serverErrors.reference = copy.errorReference;
          if (typeof fields.email === "string")
            serverErrors.email = copy.errorEmail;
          if (typeof fields.confirm === "string")
            serverErrors.confirm = copy.errorConfirm;
          if (Object.values(serverErrors).some(Boolean)) {
            setErrors(serverErrors);
            setFailure(copy.errorFields);
            focusError(serverErrors);
            return;
          }
        }
        setFailure(copy.errorGeneral);
        return;
      }
      try {
        const receipt = readApplicationReceipt(window.sessionStorage);
        if (
          receipt?.reference.toLowerCase() === submittedReference.toLowerCase()
        )
          clearApplicationReceipt(window.sessionStorage);
      } catch {
        // Browser storage cannot change the confirmed server response.
      }
      setReference("");
      setEmail("");
      setConfirm(false);
      setComplete(true);
    } catch {
      if (mounted.current) setFailure(copy.errorGeneral);
    } finally {
      window.clearTimeout(timeout);
      if (request.current === controller) request.current = null;
      submissionLock.current = false;
      if (mounted.current) setPending(false);
    }
  }

  return (
    <AgencyFrame>
      <div className="agency-withdrawal-page section-sm mx-auto max-w-2xl px-4 sm:px-6">
        <PageHeader
          breadcrumbLabel={t("breadcrumbAria")}
          breadcrumbs={[
            { label: t("home"), to: homeHref },
            { label: copy.withdrawalNav },
          ]}
          title={copy.withdrawTitle}
          lead={copy.withdrawLead}
        />
        {complete ? (
          <div
            className="agency-withdrawal-result card-base"
            ref={resultRef}
            role="status"
            tabIndex={-1}
            aria-labelledby="withdrawal-complete-title"
          >
            <h2 className="h3" id="withdrawal-complete-title">
              {copy.successTitle}
            </h2>
            <p className="copy">{copy.successText}</p>
          </div>
        ) : (
          <form
            className="agency-withdrawal-form card-base"
            method="post"
            action="/api/application-withdrawal"
            onSubmit={submit}
            noValidate
            autoComplete="off"
            aria-busy={pending}
          >
            <fieldset disabled={pending}>
              <FormField label={copy.referenceLabel}>
                <p className="caption" id="withdrawal-reference-help">
                  {copy.referenceHelp}
                </p>
                <input
                  ref={referenceRef}
                  className="input"
                  name="reference"
                  value={reference}
                  required
                  maxLength={64}
                  spellCheck={false}
                  autoCapitalize="none"
                  autoComplete="off"
                  aria-invalid={Boolean(errors.reference)}
                  aria-describedby={
                    errors.reference
                      ? "withdrawal-reference-help withdrawal-reference-error"
                      : "withdrawal-reference-help"
                  }
                  onChange={(event) => {
                    setReference(event.target.value);
                    setErrors((current) => ({
                      ...current,
                      reference: undefined,
                    }));
                  }}
                />
                {errors.reference && (
                  <p className="field-error" id="withdrawal-reference-error">
                    {errors.reference}
                  </p>
                )}
              </FormField>
              <FormField label={copy.emailLabel}>
                <input
                  ref={emailRef}
                  className="input"
                  type="email"
                  name="email"
                  value={email}
                  required
                  maxLength={254}
                  autoCapitalize="none"
                  autoComplete="off"
                  spellCheck={false}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "withdrawal-email-error" : undefined
                  }
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setErrors((current) => ({ ...current, email: undefined }));
                  }}
                />
                {errors.email && (
                  <p className="field-error" id="withdrawal-email-error">
                    {errors.email}
                  </p>
                )}
              </FormField>
              <div>
                <label className="agency-withdrawal-confirm">
                  <input
                    ref={confirmRef}
                    type="checkbox"
                    name="confirm"
                    checked={confirm}
                    required
                    aria-invalid={Boolean(errors.confirm)}
                    aria-describedby={
                      errors.confirm ? "withdrawal-confirm-error" : undefined
                    }
                    onChange={(event) => {
                      setConfirm(event.target.checked);
                      setErrors((current) => ({
                        ...current,
                        confirm: undefined,
                      }));
                    }}
                  />
                  <span>{copy.confirm}</span>
                </label>
                {errors.confirm && (
                  <p className="field-error" id="withdrawal-confirm-error">
                    {errors.confirm}
                  </p>
                )}
              </div>
              {failure && (
                <p
                  className="field-error"
                  ref={failureRef}
                  role="alert"
                  tabIndex={-1}
                >
                  {failure}
                </p>
              )}
              <button className="btn btn-primary" type="submit">
                {pending ? copy.pending : copy.submit}
              </button>
            </fieldset>
          </form>
        )}
        <nav
          className="agency-withdrawal-links"
          aria-label={copy.applicationLinks}
        >
          <a href={`/privacy${query}`}>{t("privacyNav")}</a>
          <a href={`/apply${query}`}>{copy.returnToApplication}</a>
        </nav>
      </div>
    </AgencyFrame>
  );
}
