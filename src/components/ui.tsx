"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

type Variant = "primary" | "secondary" | "ghost" | "danger";

/** Clay buttons: every control is a pill, with the soft two-sided shadow. */
const variants: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "text-muted hover:text-primary hover:bg-primary-light disabled:text-faint",
  danger: "btn-danger",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md" | "lg" }) {
  const sizes = { sm: "btn-sm gap-1.5", md: "gap-2", lg: "btn-lg gap-2" };
  return (
    <button
      type="button"
      className={cx(
        "btn disabled:cursor-not-allowed",
        variant === "ghost" && "inline-flex items-center justify-center rounded-control px-4 text-sm font-semibold transition-colors",
        sizes[size],
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}

export function Card({ className, children, ...rest }: { className?: string; children: ReactNode; "data-tour"?: string }) {
  return (
    <div className={cx("rounded-card bg-surface shadow-card", className)} {...rest}>
      {children}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  disabled,
  id,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
  id?: string;
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="ds-switch shrink-0 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span />
    </button>
  );
}

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "green" | "warn" | "red" }) {
  const tones = {
    neutral: "bg-subtle text-muted",
    green: "badge-primary",
    warn: "badge-warning",
    red: "badge-error",
  };
  return <span className={cx("badge", tones[tone])}>{children}</span>;
}

export function Notice({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "warn" | "error";
  title?: string;
  children: ReactNode;
}) {
  const tones = {
    info: "bg-primary-surface",
    warn: "bg-warn-light",
    error: "bg-danger-light",
  };
  return (
    <div role={tone === "error" ? "alert" : "status"} className={cx("rounded-panel px-5 py-4 text-sm shadow-card", tones[tone])}>
      {title && <p className="mb-0.5 font-semibold text-ink">{title}</p>}
      <div className="text-body [&_strong]:text-ink">{children}</div>
    </div>
  );
}

export function Select({
  value,
  onChange,
  options,
  label,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  label: string;
  disabled?: boolean;
}) {
  return (
    <select
      aria-label={label}
      value={value}
      disabled={disabled}
      onChange={(e) => onChange(e.target.value)}
      className="select-pill w-full truncate"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
