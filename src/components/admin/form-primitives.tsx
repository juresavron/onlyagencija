import { parseLoose } from "@/lib/admin/parse-number";
import {
  ReactNode,
  ReactElement,
  cloneElement,
  isValidElement,
  useId,
  useState,
  useEffect,
} from "react";

/**
 * The shared input skin. Converged onto the design-system `.input` token
 * (44px height, tokenized border, 3px accent focus ring). Kept as an exported
 * string so call sites that compose extra utilities (e.g. `pr-12`) still work,
 * and so other admin surfaces importing it stay on one skin.
 */
export const inputCls = "input";

/** The a11y wiring a Field hands to its control. */
export type FieldA11y = {
  id: string;
  "aria-describedby"?: string;
  "aria-invalid"?: true;
  "aria-required"?: true;
};

export function Group({
  title,
  hint,
  required,
  children,
  /** Heading level. Sections need to be real headings to be navigable. */
  as: Heading = "h3",
}: {
  title: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  as?: "h2" | "h3" | "h4";
}) {
  const hintId = useId();
  return (
    <section aria-labelledby={`${hintId}-t`}>
      <div className="mb-3">
        {/* Was a <div className="microlabel">, which left every form section
            invisible to heading navigation and the <section> an unlabelled
            landmark. Same visual weight, real semantics. */}
        <Heading
          id={`${hintId}-t`}
          className="microlabel flex items-center gap-1"
        >
          {title}
          {required && <RequiredMark />}
        </Heading>
        {hint && <div className="caption mt-1">{hint}</div>}
      </div>
      {children}
    </section>
  );
}

export function Divider() {
  return <div className="rule-fade" />;
}

/**
 * The required marker.
 *
 * Was `text-muted-foreground/70` — roughly 2.4:1 on light backgrounds, i.e. the
 * only required signal in the admin was one most people cannot see. The glyph
 * is decorative (`aria-hidden`); the real signal is `aria-required` on the
 * control, which Field now sets.
 */
function RequiredMark() {
  return (
    <span className="text-destructive" aria-hidden>
      *
    </span>
  );
}

/**
 * A labelled form row.
 *
 * Three things this deliberately does NOT do any more:
 *
 * 1. It does not wrap the control in the <label>. Implicit labelling binds to
 *    the first labelable descendant, which for the image fields meant the
 *    label "Profile image" landed on the *Upload* button and clicking the hint
 *    text opened the OS file picker. Now it is `htmlFor` + `id`.
 * 2. It does not put the hint inside the label. It used to be concatenated
 *    into the control's accessible NAME rather than read as a description —
 *    and since the character counters lived there too, a textarea's name
 *    changed on every keystroke ("Description — card text 45/200").
 * 3. It no longer silently lacks an error channel. `error` renders a real
 *    `role="alert"` message and wires `aria-invalid` + `aria-describedby`,
 *    which is what the public-facing forms have always done via FormField and
 *    the admin never could.
 *
 * `children` may be a single element (it gets the wiring via cloneElement) or
 * a render-prop taking the a11y bag, for controls that need to place it
 * themselves.
 */
export function Field({
  label,
  children,
  full,
  required,
  hint,
  error,
}: {
  label: ReactNode;
  children: ReactNode | ((a: FieldA11y) => ReactNode);
  full?: boolean;
  required?: boolean;
  hint?: ReactNode;
  error?: string | null;
}) {
  const uid = useId();
  const id = `${uid}-c`;
  const hintId = hint ? `${uid}-h` : undefined;
  const errId = error ? `${uid}-e` : undefined;
  const describedBy = [hintId, errId].filter(Boolean).join(" ") || undefined;

  const a11y: FieldA11y = {
    id,
    ...(describedBy ? { "aria-describedby": describedBy } : {}),
    ...(error ? { "aria-invalid": true as const } : {}),
    ...(required ? { "aria-required": true as const } : {}),
  };

  let control: ReactNode;
  if (typeof children === "function") {
    control = children(a11y);
  } else if (isValidElement(children)) {
    // Only fill in what the call site has not already set, so a control that
    // manages its own id keeps it.
    const existing = children.props as Record<string, unknown>;
    control = cloneElement(
      children as ReactElement,
      {
        ...a11y,
        ...(existing.id ? { id: existing.id as string } : {}),
      } as Partial<unknown>,
    );
  } else {
    control = children;
  }

  return (
    <div className={full ? "md:col-span-2" : undefined}>
      <label htmlFor={id} className="field-label flex items-center gap-1">
        {label}
        {required && <RequiredMark />}
      </label>
      {control}
      {hint && (
        <div id={hintId} className="caption mt-1">
          {hint}
        </div>
      )}
      {error && (
        <p id={errId} role="alert" className="field-error mt-1">
          {error}
        </p>
      )}
    </div>
  );
}

export function Suffix({
  suffix,
  children,
}: {
  suffix: string;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      {children}
      <span className="microlabel pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
        {suffix}
      </span>
    </div>
  );
}

export function NumberInput({
  value,
  onChange,
  suffix,
  min,
  max,
  step = 1,
  placeholder,
  id,
  ...aria
}: {
  value: number;
  onChange: (n: number) => void;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  id?: string;
} & Omit<FieldA11y, "id">) {
  const [draft, setDraft] = useState<string | null>(null);
  const shown = draft ?? (Number.isFinite(value) ? String(value) : "");

  // Follow the model when it changes underneath us (e.g. the discount field
  // rewriting price), but never while the operator is mid-edit.
  useEffect(() => {
    setDraft(null);
  }, [value]);

  const clamp = (n: number) => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };

  return (
    <MaybeSuffix suffix={suffix}>
      <input
        type="text"
        inputMode={step < 1 ? "decimal" : "numeric"}
        className={`${inputCls} ${suffix ? "pr-12" : ""}`}
        value={shown}
        placeholder={placeholder}
        id={id}
        {...aria}
        onChange={(e) => {
          const raw = e.target.value;
          setDraft(raw);
          const n = parseLoose(raw);
          if (n !== null) onChange(n);
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
          e.preventDefault();
          const base = parseLoose(shown) ?? 0;
          const next = clamp(base + (e.key === "ArrowUp" ? step : -step));
          setDraft(null);
          onChange(Number(next.toFixed(step < 1 ? 2 : 0)));
        }}
        onBlur={() => {
          const n = parseLoose(shown);
          setDraft(null);
          if (n === null) return; // empty: keep the model, restore the display
          const c = clamp(n);
          if (c !== value) onChange(c);
        }}
      />
    </MaybeSuffix>
  );
}

function MaybeSuffix({
  suffix,
  children,
}: {
  suffix?: string;
  children: ReactNode;
}) {
  return suffix ? <Suffix suffix={suffix}>{children}</Suffix> : <>{children}</>;
}

/**
 * Live character count.
 *
 * Below the control, not floating on top of it — at `rows={2}` the absolute
 * counter sat on the second line and hid the last characters of exactly the
 * descriptions it was counting. It goes amber near the cap and destructive at
 * it, because `maxLength` truncates a paste silently and the count was the
 * only evidence that happened.
 */
function CharCount({ n, max, id }: { n: number; max: number; id?: string }) {
  if (n / max < 0.6) return null;
  const at = n >= max;
  const near = n / max >= 0.9;
  return (
    <div
      id={id}
      aria-live="polite"
      className={`stat mt-1 text-right text-[11px] ${
        at
          ? "text-destructive"
          : near
            ? "text-[var(--warning)]"
            : "text-muted-foreground"
      }`}
    >
      {n}/{max}
      {at && " — limit reached"}
    </div>
  );
}

export function CountedInput({
  value,
  onChange,
  max,
  id,
  ...aria
}: {
  value: string;
  onChange: (v: string) => void;
  max: number;
  id?: string;
} & Omit<FieldA11y, "id">) {
  return (
    <div>
      <input
        className={inputCls}
        value={value}
        maxLength={max}
        id={id}
        {...aria}
        onChange={(e) => onChange(e.target.value)}
      />
      <CharCount n={value.length} max={max} />
    </div>
  );
}

export function CountedTextarea({
  value,
  onChange,
  max,
  rows,
  id,
  ...aria
}: {
  value: string;
  onChange: (v: string) => void;
  max: number;
  rows: number;
  id?: string;
} & Omit<FieldA11y, "id">) {
  return (
    <div>
      <textarea
        rows={rows}
        className="textarea"
        value={value}
        maxLength={max}
        id={id}
        {...aria}
        onChange={(e) => onChange(e.target.value)}
      />
      <CharCount n={value.length} max={max} />
    </div>
  );
}

/**
 * On/off row.
 *
 * Was a plain <button> with an `aria-hidden` track and no state in the
 * accessibility tree at all — so a screen reader announced "Visible on the
 * site, button" and never said whether the profile was public. That is the
 * highest-stakes control in the admin. `role="switch"` + `aria-checked` is the
 * whole fix.
 */
export function SwitchRow({
  label,
  hint,
  checked,
  onChange,
  last,
  disabled,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  /** Legacy divider control; unnecessary inside SwitchGroup. */
  last?: boolean;
  disabled?: boolean;
}) {
  const hintId = useId();
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-describedby={hint ? hintId : undefined}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`flex w-full items-center justify-between gap-4 bg-background px-4 py-3 text-left transition-colors duration-[var(--dur-fast)] hover:bg-muted/40 disabled:cursor-not-allowed disabled:opacity-60 ${last ? "" : "border-b border-border"}`}
    >
      <div className="min-w-0">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {hint && (
          <div id={hintId} className="caption mt-0.5">
            {hint}
          </div>
        )}
      </div>
      <span
        className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-[var(--dur-fast)] ${checked ? "bg-primary" : "bg-muted"}`}
        aria-hidden
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-background shadow-[var(--shadow-1)] transition-transform duration-[var(--dur-fast)] ${checked ? "translate-x-4" : "translate-x-0.5"}`}
        />
      </span>
    </button>
  );
}
