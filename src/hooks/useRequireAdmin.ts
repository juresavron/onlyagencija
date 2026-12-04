import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Shared admin gate for /admin/* routes.
 * Returns auth state + a logout helper.
 */
export function useRequireAdmin() {
  const navigate = useNavigate();
  const [authChecked, setAuthChecked] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);
  const retry = () => {
    setAuthError(null);
    setAuthChecked(false);
    setAttempt((n) => n + 1);
  };
  const login = useCallback(() => {
    try {
      sessionStorage.setItem(
        "admin-return",
        window.location.pathname + window.location.search,
      );
    } catch {
      /* storage is optional */
    }
    void navigate({ to: "/admin/login" });
  }, [navigate]);

  useEffect(() => {
    let mounted = true;
    const sub = supabase.auth.onAuthStateChange((_e, session) => {
      if (!session) login();
    });
    (async () => {
      const { data, error: sessionError } = await supabase.auth.getSession();
      if (sessionError) throw sessionError;
      if (!data.session) {
        login();
        return;
      }
      const { data: roles, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.session.user.id);
      if (!mounted) return;
      if (error) {
        setAuthError(
          "Could not verify admin access. Check your connection and retry.",
        );
        setAuthChecked(true);
        return;
      }
      setIsAdmin(
        (roles ?? []).some((r: { role: string }) => r.role === "admin"),
      );
      setAuthChecked(true);
    })().catch(() => {
      if (mounted) {
        setAuthError(
          "Could not verify admin access. Check your connection and retry.",
        );
        setAuthChecked(true);
      }
    });
    return () => {
      mounted = false;
      sub.data.subscription.unsubscribe();
    };
  }, [login, attempt]);

  const logout = useCallback(async () => {
    try {
      Object.keys(sessionStorage)
        .filter((k) => k.startsWith("admin-draft:"))
        .forEach((k) => sessionStorage.removeItem(k));
    } catch {
      /* storage is optional */
    }
    await supabase.auth.signOut();
    navigate({ to: "/admin/login" });
  }, [navigate]);

  return { authChecked, isAdmin, logout, authError, retry };
}
