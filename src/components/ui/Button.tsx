import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
  ariaLabel?: string;
  target?: string;
  rel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-brand text-[#0A0A0A] font-semibold",
    "hover:bg-brand-hover active:bg-brand-active",
    "border border-transparent",
  ].join(" "),
  secondary: [
    "bg-transparent text-text",
    "border border-border-strong",
    "hover:bg-surface hover:border-border-hover",
  ].join(" "),
  ghost: [
    "bg-transparent text-text-muted",
    "border border-transparent",
    "hover:text-brand",
  ].join(" "),
};

const baseStyles = [
  "inline-flex items-center justify-center gap-2",
  "rounded-lg px-6 py-3 min-h-[44px] min-w-[44px]",
  "text-[length:var(--text-button)] font-semibold",
  "tracking-[var(--tracking-wide)]",
  "transition-colors duration-[var(--duration-normal)]",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  "disabled:opacity-50 disabled:pointer-events-none",
  "cursor-pointer",
].join(" ");

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  disabled = false,
  type = "button",
  ariaLabel,
  target,
  rel,
}: ButtonProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href && !disabled) {
    return (
      <Link
        href={href}
        className={classes}
        aria-label={ariaLabel}
        target={target}
        rel={rel}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
    >
      {children}
    </button>
  );
}
