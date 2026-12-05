import { useEffect, useRef, useState, type FormEvent } from "react";
import { Eye, EyeOff, Loader2, LockKeyhole } from "lucide-react";
import { Field } from "@/components/admin/form-primitives";

export default function CredentialForm({
  mode,
  pending,
  error,
  notice,
  onSubmit,
  onCancel,
}: {
  mode: "sign-in" | "activate";
  pending: boolean;
  error: string;
  notice?: string;
  onSubmit(email: string, password: string): Promise<void>;
  onCancel?: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [visible, setVisible] = useState(false);
  const [fields, setFields] = useState<{
    email?: string;
    password?: string;
    confirmation?: string;
  }>({});
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);
  const errorRef = useRef<HTMLParagraphElement>(null);
  const lock = useRef(false);
  useEffect(() => {
    if (error) errorRef.current?.focus();
  }, [error]);
  async function submit(event: FormEvent) {
    event.preventDefault();
    if (pending || lock.current) return;
    const issues: typeof fields = {};
    if (mode === "sign-in" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      issues.email = "Enter a valid email address.";
    if (!password) issues.password = "Enter your password.";
    else if (
      mode === "activate" &&
      (password.length < 12 ||
        password.length > 128 ||
        !password.trim() ||
        Array.from(password).some(
          (character) =>
            character.charCodeAt(0) < 32 || character.charCodeAt(0) === 127,
        ))
    )
      issues.password = "Use between 12 and 128 characters.";
    if (mode === "activate" && confirmation !== password)
      issues.confirmation = "The passwords do not match.";
    setFields(issues);
    if (issues.email) {
      emailRef.current?.focus();
      return;
    }
    if (issues.password) {
      passwordRef.current?.focus();
      return;
    }
    if (issues.confirmation) {
      confirmRef.current?.focus();
      return;
    }
    lock.current = true;
    try {
      await onSubmit(email.trim(), password);
    } finally {
      lock.current = false;
    }
  }
  return (
    <section
      className="card-base agency-admin-login"
      aria-labelledby="agency-admin-login-title"
    >
      <span className="agency-admin-lock">
        <LockKeyhole size={22} aria-hidden />
      </span>
      <p className="microlabel">Onlytop Agency admin</p>
      <h1 className="h2" id="agency-admin-login-title">
        {mode === "activate" ? "Set your password" : "Sign in"}
      </h1>
      <p className="copy">
        {mode === "activate"
          ? "Complete your invitation to the agency workspace."
          : "Use an authorised agency account to review applications."}
      </p>
      {notice && (
        <p className="agency-admin-notice" role="status">
          {notice}
        </p>
      )}
      <form
        onSubmit={submit}
        noValidate
        aria-labelledby="agency-admin-login-title"
        className="agency-admin-form"
      >
        <fieldset disabled={pending}>
          {mode === "sign-in" && (
            <Field label="Email address" required error={fields.email}>
              {(a11y) => (
                <input
                  {...a11y}
                  ref={emailRef}
                  className="input"
                  name="email"
                  type="email"
                  autoComplete="username"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  maxLength={254}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setFields((current) => ({ ...current, email: undefined }));
                  }}
                />
              )}
            </Field>
          )}
          <Field
            label={mode === "activate" ? "New password" : "Password"}
            required
            error={fields.password}
            hint={mode === "activate" ? "Use 12–128 characters." : undefined}
          >
            {(a11y) => (
              <input
                {...a11y}
                ref={passwordRef}
                className="input"
                name="password"
                type={visible ? "text" : "password"}
                autoComplete={
                  mode === "activate" ? "new-password" : "current-password"
                }
                required
                maxLength={mode === "activate" ? 128 : 1024}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setFields((current) => ({ ...current, password: undefined }));
                }}
              />
            )}
          </Field>
          {mode === "activate" && (
            <Field
              label="Confirm password"
              required
              error={fields.confirmation}
            >
              {(a11y) => (
                <input
                  {...a11y}
                  ref={confirmRef}
                  className="input"
                  name="confirmation"
                  type={visible ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  maxLength={128}
                  value={confirmation}
                  onChange={(event) => {
                    setConfirmation(event.target.value);
                    setFields((current) => ({
                      ...current,
                      confirmation: undefined,
                    }));
                  }}
                />
              )}
            </Field>
          )}
          <button
            type="button"
            className="agency-admin-password-toggle"
            aria-pressed={visible}
            onClick={() => setVisible((current) => !current)}
          >
            {visible ? (
              <EyeOff size={16} aria-hidden />
            ) : (
              <Eye size={16} aria-hidden />
            )}
            {visible ? "Hide password" : "Show password"}
          </button>
        </fieldset>
        {error && (
          <p
            ref={errorRef}
            tabIndex={-1}
            className="agency-admin-error"
            role="alert"
          >
            {error}
          </p>
        )}
        <button
          type="submit"
          className="btn btn-primary agency-admin-login-submit"
          disabled={pending}
        >
          {pending && (
            <Loader2 className="agency-admin-spin" size={17} aria-hidden />
          )}
          {pending
            ? mode === "activate"
              ? "Setting password…"
              : "Signing in…"
            : mode === "activate"
              ? "Set password and sign in"
              : "Sign in"}
        </button>
        {onCancel && (
          <button
            type="button"
            className="btn btn-ghost"
            disabled={pending}
            onClick={onCancel}
          >
            Use an existing account
          </button>
        )}
      </form>
    </section>
  );
}
