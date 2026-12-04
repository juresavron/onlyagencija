import { AlertCircle } from "lucide-react";

/**
 * Accessible labelled field wrapper for the public forms (contact, profile
 * submission). Renders a label, the control, and an aria-live error row.
 */
export function FormField({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  /**
   * Shown between the label and the control, so it is read BEFORE the field is
   * filled rather than after. Added for the WhatsApp/Telegram fields, where the
   * thing the visitor needs to know — that a private number is not about to be
   * published next to her profile — is only reassuring if it arrives before she
   * decides whether to type it.
   */
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="field-label">{label}</div>
      {hint && <p className="caption mb-1.5">{hint}</p>}
      {children}
      {error && (
        <div role="alert" aria-live="polite" className="field-error">
          <AlertCircle className="h-3 w-3" /> {error}
        </div>
      )}
    </label>
  );
}
