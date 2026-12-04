import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  HTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "dark" | "ghost";
type ButtonSize = "default" | "small";

function classes(...values: (string | false | undefined)[]) {
  return values.filter(Boolean).join(" ");
}

function buttonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string,
) {
  return classes(
    "oa-button",
    `oa-button--${variant}`,
    `oa-button--${size}`,
    className,
  );
}

export type OAButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/** A native button with shared interaction, focus, and disabled states. */
export function OAButton({
  children,
  variant = "primary",
  size = "default",
  className,
  type = "button",
  ...props
}: OAButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export type OALinkButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/** Use an anchor for navigation, even when it shares a button's appearance. */
export function OALinkButton({
  children,
  href,
  variant = "primary",
  size = "default",
  className,
  onClick,
  tabIndex,
  "aria-disabled": ariaDisabled,
  ...props
}: OALinkButtonProps) {
  const disabled = ariaDisabled === true || ariaDisabled === "true";
  return (
    <a
      className={buttonClasses(variant, size, className)}
      aria-disabled={ariaDisabled}
      {...props}
      href={disabled ? undefined : href}
      tabIndex={disabled ? -1 : tabIndex}
      onClick={(event) => {
        if (disabled) event.preventDefault();
        else onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}

export function OAEyebrow({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={classes("oa-eyebrow", className)} {...props}>
      {children}
    </p>
  );
}

export function OABadge({
  children,
  tone = "neutral",
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "blue" | "success";
}) {
  return (
    <span
      className={classes("oa-badge", `oa-badge--${tone}`, className)}
      {...props}
    >
      {children}
    </span>
  );
}

export type OAFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
};

/** Stable IDs connect the visible label, hint, and validation message. */
export function OAField({
  label,
  id,
  hint,
  error,
  className,
  "aria-describedby": describedBy,
  ...props
}: OAFieldProps) {
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;
  const descriptions =
    [describedBy, hint && helpId, error && errorId].filter(Boolean).join(" ") ||
    undefined;
  return (
    <div className={classes("oa-field", error && "oa-field--error", className)}>
      <label className="oa-field__label" htmlFor={id}>
        {label}
        {props.required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        {...props}
        id={id}
        className="oa-field__input"
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={descriptions}
      />
      {hint && (
        <p className="oa-field__hint" id={helpId}>
          {hint}
        </p>
      )}
      {error && (
        <p className="oa-field__error" id={errorId} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Original open-circle / ascending-stroke mark. Never use the directory's geo-heart. */
export function OAWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={classes("oa-wordmark", compact && "oa-wordmark--compact")}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="oa-wordmark__symbol"
      >
        <path
          d="M27.8 12.2a11 11 0 1 0 0 15.6"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="m20 23 12-12m-9 0h9v9"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {compact ? (
        <span className="oa-sr-only">onlyagencija</span>
      ) : (
        <span className="oa-wordmark__name">
          onlyagencija<span aria-hidden="true">.</span>
        </span>
      )}
    </span>
  );
}

export function OASectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
}) {
  return (
    <div className="oa-section-heading">
      {eyebrow && <OAEyebrow>{eyebrow}</OAEyebrow>}
      <h2 className="oa-section-heading__title" id={id}>
        {title}
      </h2>
      {description && (
        <p className="oa-section-heading__description">{description}</p>
      )}
    </div>
  );
}
