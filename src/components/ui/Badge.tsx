interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center",
        "bg-brand-subtle text-brand",
        "rounded-full px-3 py-1",
        "text-[length:var(--text-caption)] font-semibold uppercase",
        "tracking-[var(--tracking-widest)]",
        "leading-[var(--leading-label)]",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}
