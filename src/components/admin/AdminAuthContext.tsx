import { createContext, useContext, type ReactNode } from "react";

/**
 * Shared admin auth state. The gate (useRequireAdmin) runs ONCE in the
 * AdminGated layout; the sidebar and the individual pages read the resolved
 * state from here instead of each mounting their own auth listener.
 */
export type AdminAuth = {
  authChecked: boolean;
  isAdmin: boolean;
  logout: () => Promise<void>;
};

const AdminAuthContext = createContext<AdminAuth | null>(null);

export function AdminAuthProvider({
  value,
  children,
}: {
  value: AdminAuth;
  children: ReactNode;
}) {
  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuth {
  const ctx = useContext(AdminAuthContext);
  if (!ctx)
    throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
