import { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

const toneClasses: Record<string, string> = {
  primary: "bg-primary/10 text-primary",
  success: "bg-[var(--success)]/15 text-[var(--success)]",
  warning: "bg-[var(--warning)]/15 text-[var(--warning)]",
  destructive: "bg-destructive/10 text-destructive",
  muted: "bg-muted text-muted-foreground",
};

/**
 * Admin Edition stat tile: microlabel + strong display numeral + a quiet
 * trend/context line. Not a link — no hover lift. Grid host owns spacing.
 */
export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  tone = "primary",
}: {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  hint?: ReactNode;
  tone?: "primary" | "success" | "warning" | "destructive" | "muted";
}) {
  return (
    <div className="card-base p-4 shadow-[var(--shadow-1)]">
      <div className="flex items-center justify-between gap-2">
        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg ${toneClasses[tone]}`}
        >
          <Icon className="h-4 w-4" aria-hidden />
        </div>
        {hint && <div className="caption stat text-right">{hint}</div>}
      </div>
      <div className="stat mt-3 font-display text-3xl font-semibold tracking-tight text-foreground">
        {value}
      </div>
      <div className="microlabel mt-0.5">{label}</div>
    </div>
  );
}
