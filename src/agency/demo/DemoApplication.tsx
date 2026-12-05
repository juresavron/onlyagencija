import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { FormField } from "@/components/FormField";
import DemoFrame from "./DemoFrame";
import { demoContextHref } from "./demo-context";
import { useDemoContext } from "./use-demo-context";

type EnquiryField = "name" | "email" | "profile" | "message";
type EnquiryValues = Record<EnquiryField, string>;
type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export default function DemoApplication() {
  const context = useDemoContext();
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState<"details" | "review" | "complete">(
    "details",
  );
  const [values, setValues] = useState<EnquiryValues>({
    name: "",
    email: "",
    profile: "",
    message: "",
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(step);
  const firstError = useRef<EnquiryField | null>(null);
  const homeHref = demoContextHref("/demo", context);
  useEffect(() => {
    setReady(true);
  }, []);
  useEffect(() => {
    const target = firstError.current
      ? document.getElementById(`demo-enquiry-${firstError.current}`)
      : previousStep.current !== step
        ? heading.current
        : null;
    firstError.current = null;
    previousStep.current = step;
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [step, errors]);
  function update(field: EnquiryField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = {
      name: values.name.trim(),
      email: values.email.trim(),
      profile: values.profile.trim(),
      message: values.message.trim(),
    };
    const issues: EnquiryErrors = {};
    if (normalized.name.length < 2)
      issues.name = "Enter a name with at least 2 characters.";
    const emailCheck = document.createElement("input");
    emailCheck.type = "email";
    emailCheck.value = normalized.email;
    if (!normalized.email || !emailCheck.validity.valid)
      issues.email = "Enter a valid email address.";
    if (/^www\./i.test(normalized.profile))
      normalized.profile = `https://${normalized.profile}`;
    if (normalized.profile) {
      try {
        const url = new URL(normalized.profile);
        if (!["http:", "https:"].includes(url.protocol) || !url.hostname)
          throw new Error("Not a web profile");
        normalized.profile = url.href;
      } catch {
        issues.profile = "Enter a full http:// or https:// profile link.";
      }
    }
    setErrors(issues);
    const invalidField = Object.keys(issues)[0] as EnquiryField | undefined;
    if (invalidField) {
      firstError.current = invalidField;
      setStep("details");
      return;
    }
    setValues(normalized);
    setStep(step === "details" ? "review" : "complete");
  }
  function fieldError(field: EnquiryField) {
    return errors[field] ? (
      <p
        className="field-error"
        id={`demo-enquiry-${field}-error`}
        role="alert"
      >
        <AlertCircle size={14} aria-hidden /> {errors[field]}
      </p>
    ) : null;
  }
  return (
    <DemoFrame application backHref={homeHref}>
      <div className="demo-container demo-enquiry-page">
        <section
          className="demo-enquiry-card"
          aria-labelledby="demo-application-title"
        >
          <div className="demo-enquiry-heading">
            <p className="eyebrow">Onlytop Agency / Creator enquiries</p>
            <h1
              className="h1"
              id="demo-application-title"
              tabIndex={-1}
              ref={heading}
            >
              {step === "details"
                ? "Let’s talk about you."
                : step === "review"
                  ? "Everything look right?"
                  : "Preview complete."}
            </h1>
            <p className="copy">
              {step === "details"
                ? "Try the form with sample details. Nothing is sent."
                : step === "review"
                  ? "Check your details before the final step."
                  : "This is how the confirmation will look."}
            </p>
          </div>
          {step !== "complete" && (
            <ol className="demo-enquiry-progress" aria-label="Enquiry steps">
              <li aria-current={step === "details" ? "step" : undefined}>
                <span>
                  {step === "review" ? <Check size={14} aria-hidden /> : "1"}
                </span>
                Your details
              </li>
              <li aria-current={step === "review" ? "step" : undefined}>
                <span>2</span>Review
              </li>
            </ol>
          )}
          {step === "complete" ? (
            <div className="demo-enquiry-complete">
              <CheckCircle2 size={44} aria-hidden />
              <h2 className="h3">No enquiry was sent.</h2>
              <p className="copy">
                This preview keeps your details only while this page is open.
              </p>
              <div className="demo-enquiry-complete-actions">
                <a href={homeHref} className="btn btn-primary">
                  Back to the demo <ArrowRight size={16} aria-hidden />
                </a>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setStep("details")}
                >
                  Edit preview
                </button>
              </div>
            </div>
          ) : !ready ? (
            <div className="copy demo-enquiry-loading">
              <p className="demo-enquiry-loading-status" role="status">
                Preparing the preview…
              </p>
              <noscript>
                <p>
                  JavaScript is required to try this form preview. No enquiry is
                  sent.
                </p>
                <a href={homeHref} className="btn btn-secondary mt-4">
                  Back to the demo
                </a>
              </noscript>
            </div>
          ) : (
            <form
              onSubmit={submit}
              noValidate
              aria-labelledby="demo-application-title"
              data-market-context={context.market}
              data-service-context={context.service}
              className="demo-enquiry-form"
            >
              {step === "details" ? (
                <>
                  <div className="demo-enquiry-name-email">
                    <div>
                      <FormField label="Name or creator name (required)">
                        <input
                          className={`input${errors.name ? " input-error" : ""}`}
                          id="demo-enquiry-name"
                          name="name"
                          autoComplete="name"
                          enterKeyHint="next"
                          required
                          minLength={2}
                          maxLength={100}
                          value={values.name}
                          onChange={(event) =>
                            update("name", event.target.value)
                          }
                          aria-invalid={!!errors.name}
                          aria-describedby={
                            errors.name ? "demo-enquiry-name-error" : undefined
                          }
                          placeholder="Your name"
                        />
                      </FormField>
                      {fieldError("name")}
                    </div>
                    <div>
                      <FormField label="Email address (required)">
                        <input
                          className={`input${errors.email ? " input-error" : ""}`}
                          id="demo-enquiry-email"
                          name="email"
                          type="email"
                          inputMode="email"
                          autoComplete="email"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          required
                          maxLength={254}
                          value={values.email}
                          onChange={(event) =>
                            update("email", event.target.value)
                          }
                          aria-invalid={!!errors.email}
                          aria-describedby={
                            errors.email
                              ? "demo-enquiry-email-error"
                              : undefined
                          }
                          placeholder="you@example.com"
                        />
                      </FormField>
                      {fieldError("email")}
                    </div>
                  </div>
                  <div>
                    <FormField label="Profile link (optional)">
                      <input
                        className={`input${errors.profile ? " input-error" : ""}`}
                        id="demo-enquiry-profile"
                        name="profile"
                        type="url"
                        inputMode="url"
                        autoComplete="url"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        maxLength={500}
                        value={values.profile}
                        onChange={(event) =>
                          update("profile", event.target.value)
                        }
                        aria-invalid={!!errors.profile}
                        aria-describedby={
                          errors.profile
                            ? "demo-enquiry-profile-error"
                            : undefined
                        }
                        placeholder="https://instagram.com/yourname"
                      />
                    </FormField>
                    {fieldError("profile")}
                  </div>
                  <FormField label="What would you like help with? (optional)">
                    <textarea
                      className="textarea"
                      id="demo-enquiry-message"
                      name="message"
                      rows={3}
                      maxLength={2000}
                      value={values.message}
                      onChange={(event) =>
                        update("message", event.target.value)
                      }
                      placeholder="Your goals, a question, or where you’d like more support."
                    />
                  </FormField>
                </>
              ) : (
                <>
                  <dl className="demo-enquiry-review">
                    {[
                      ["Name", values.name],
                      ["Email", values.email],
                      ["Profile", values.profile || "Not added"],
                      ["Your goals", values.message || "To discuss"],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <button
                    type="button"
                    className="demo-text-link demo-enquiry-edit"
                    onClick={() => setStep("details")}
                  >
                    <ArrowLeft size={15} aria-hidden />
                    Edit your details
                  </button>
                </>
              )}
              <div className="demo-enquiry-bottom">
                <p>
                  <ShieldCheck size={17} aria-hidden />
                  <span>
                    Design preview. Use sample details. Nothing is sent.
                  </span>
                </p>
                <button type="submit" className="btn btn-primary btn-lg">
                  {step === "details"
                    ? "Review your enquiry"
                    : "Preview confirmation"}
                  <ArrowRight size={17} aria-hidden />
                </button>
              </div>
            </form>
          )}
        </section>
        <p className="demo-enquiry-footnote">
          Your accounts. Your boundaries. Your decision.
        </p>
      </div>
    </DemoFrame>
  );
}
