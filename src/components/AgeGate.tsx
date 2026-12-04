import { useEffect } from "react";
import { ShieldCheck } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { DEV_TENANT, resolveTenant } from "@/tenants";
import { useT, useTenant } from "@/hooks/useTenant";

// ---------------------------------------------------------------------------
// Age-verification storage key — tenant-scoped (tenant.ageGateStorageKey) so
// shared devices don't leak a confirmation across sibling sites.
//
// isAgeVerified()/markAgeVerified() keep their zero-arg signatures (they are
// called from plain event handlers where hooks are unavailable). The key is
// resolved lazily from the browser hostname via resolveTenant() — exactly the
// same resolution the root route performs — falling back to DEV_TENANT for
// dev hosts. AgeConfirmDialog additionally syncs the SSR-resolved tenant's
// key via setAgeGateStorageKey() on mount, so the router-resolved tenant
// always wins once the dialog is rendered.
// ---------------------------------------------------------------------------

let currentStorageKey: string | null = null;

/** Bind the age-gate storage key to a tenant (set by AgeConfirmDialog). */
export function setAgeGateStorageKey(key: string) {
  currentStorageKey = key;
}

function ageGateStorageKey(): string {
  if (currentStorageKey) return currentStorageKey;
  if (typeof window !== "undefined") {
    const tenant = resolveTenant(window.location.hostname);
    if (tenant) {
      currentStorageKey = tenant.ageGateStorageKey;
      return currentStorageKey;
    }
  }
  return DEV_TENANT.ageGateStorageKey;
}

export function isAgeVerified(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(ageGateStorageKey()) === "1";
  } catch {
    return false;
  }
}

export function markAgeVerified() {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ageGateStorageKey(), "1");
  } catch {
    /* noop */
  }
}

type AgeConfirmDialogProps = {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function AgeConfirmDialog({
  open,
  onConfirm,
  onCancel,
}: AgeConfirmDialogProps) {
  const t = useT();
  const tenant = useTenant();

  // Keep the module-level storage key in sync with the router-resolved
  // tenant, so isAgeVerified()/markAgeVerified() read/write the right key.
  useEffect(() => {
    setAgeGateStorageKey(tenant.ageGateStorageKey);
  }, [tenant.ageGateStorageKey]);

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onCancel();
      }}
    >
      {/* Dialog Pop — overlay fades at --dur-base, panel scales in at --dur-slow. */}
      <DialogContent
        overlayClassName="bg-black/60 backdrop-blur-md duration-[var(--dur-base)] ease-[var(--ease-out)]"
        className="block w-full max-w-md max-h-[90vh] overflow-y-auto rounded-2xl border-border bg-card p-6 shadow-[var(--shadow-3)] duration-[var(--dur-slow)] ease-[var(--ease-out)] sm:rounded-2xl sm:p-8 [&>button]:hidden"
      >
        <div>
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--primary-soft)] ring-1 ring-[var(--primary)]/15">
            <ShieldCheck className="h-7 w-7 text-primary" />
          </div>
          <div className="text-center">
            <div className="eyebrow inline-flex items-center gap-1.5 text-primary">
              {t("shared.ageGate.eyebrow")}
            </div>
            <DialogTitle className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-foreground [font-family:var(--font-display)]">
              {t("shared.ageGate.title")}
            </DialogTitle>
          </div>
          <DialogDescription className="copy mt-4 text-center">
            {t("shared.ageGate.body1")}
            <span className="font-semibold text-foreground">
              {t("shared.ageGate.bodyEmphasis")}
            </span>
            {t("shared.ageGate.body2")}
          </DialogDescription>
          <button
            autoFocus
            onClick={onConfirm}
            className="btn btn-primary btn-lg btn-block mt-6"
          >
            {t("shared.ageGate.confirm")}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="btn btn-ghost btn-block mt-2"
          >
            {t("shared.ageGate.cancel")}
          </button>
          <p className="caption mt-4 text-center text-xs">
            {t("shared.ageGate.remember")}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
