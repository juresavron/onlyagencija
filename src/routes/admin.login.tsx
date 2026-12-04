import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { BrandMark } from "@/components/BrandMark";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

/** English copy for the most common Supabase auth errors; raw message as fallback. */
function mapAuthError(message: string): string {
  if (/invalid login credentials/i.test(message))
    return "Incorrect email or password.";
  if (/rate limit|too many requests/i.test(message))
    return "Too many attempts — wait a minute.";
  return message;
}

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [pending, setPending] = useState<"signin" | "reset" | "save" | null>(
    null,
  );
  const [notice, setNotice] = useState<string | null>(null);
  const [recovery, setRecovery] = useState(false);
  function returnToAdmin() {
    let target = "/admin/overview";
    try {
      const saved = sessionStorage.getItem("admin-return");
      if (
        saved &&
        /^\/admin(?:[/?]|$)/.test(saved) &&
        !saved.startsWith("/admin/login")
      )
        target = saved;
      sessionStorage.removeItem("admin-return");
    } catch {
      /* storage is optional */
    }
    window.location.assign(target);
  }
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  async function requestReset() {
    if (!email.trim()) {
      setErr("Enter your email first.");
      return;
    }
    setPending("reset");
    setErr(null);
    setNotice(null);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim(),
        {
          redirectTo: window.location.origin + "/admin/login?recovery=1",
        },
      );
      if (error) throw error;
      setNotice(
        "If the account exists, a password reset email will arrive shortly.",
      );
    } catch (error) {
      setErr(
        error instanceof Error
          ? mapAuthError(error.message)
          : "Could not request a password reset.",
      );
    } finally {
      setPending(null);
    }
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (
        data.session &&
        !window.location.search.includes("recovery=1") &&
        !window.location.hash.includes("type=recovery")
      )
        returnToAdmin();
      if (data.session && window.location.search.includes("recovery=1"))
        setRecovery(true);
    });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setNotice(null);
    setPending(recovery ? "save" : "signin");
    try {
      const { error } = recovery
        ? await supabase.auth.updateUser({ password })
        : await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      returnToAdmin();
    } catch (e: unknown) {
      setErr(
        e instanceof Error ? mapAuthError(e.message) : "Something went wrong.",
      );
    } finally {
      setPending(null);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-muted/30 px-4">
      <div className="card-base w-full max-w-sm p-8 shadow-[var(--shadow-3)]">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5"
          aria-label="Fans Network"
        >
          <BrandMark className="relative" />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-foreground">
              Fans<span className="text-primary">Network</span>
            </span>
            <span className="microlabel mt-0.5 block">Admin panel</span>
          </span>
        </Link>

        <h1 className="h2 mt-6">
          {recovery ? "Set a new password" : "Sign in"}
        </h1>
        <p className="caption mt-1">Sign in to manage the network.</p>

        <form onSubmit={submit} className="mt-6 space-y-3">
          {!recovery && (
            <div className="space-y-1">
              <label htmlFor="admin-email" className="text-sm font-medium">
                Email
              </label>
              <input
                id="admin-email"
                className="input"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          )}
          <div className="space-y-1">
            <label htmlFor="admin-password" className="text-sm font-medium">
              {recovery ? "New password" : "Password"}
            </label>
            <input
              id="admin-password"
              className="input"
              type="password"
              required
              autoComplete={recovery ? "new-password" : "current-password"}
              minLength={recovery ? 8 : undefined}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {err && (
            <div
              role="alert"
              className="rounded-lg bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
            >
              {err}
            </div>
          )}
          <button
            type="submit"
            disabled={pending !== null}
            className="btn btn-primary btn-block btn-lg"
          >
            {pending === "signin" || pending === "save" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                {pending === "save" ? "Saving password…" : "Signing in…"}
              </>
            ) : recovery ? (
              "Save password"
            ) : (
              "Sign in"
            )}
          </button>
          {notice && (
            <p role="status" className="caption">
              {notice}
            </p>
          )}
          {!recovery && (
            <button
              type="button"
              className="btn btn-ghost btn-sm w-full"
              disabled={pending !== null}
              onClick={requestReset}
            >
              {pending === "reset"
                ? "Sending reset email…"
                : "Forgot password?"}
            </button>
          )}
        </form>
      </div>
    </main>
  );
}
