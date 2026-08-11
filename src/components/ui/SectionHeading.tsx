interface SectionHeadingProps {
  overline?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  /** Use display font for larger impact */
  display?: boolean;
}

export default function SectionHeading({
  overline,
  title,
  subtitle,
  centered = false,
  display = false,
}: SectionHeadingProps) {
  const alignment = centered ? "text-center mx-auto" : "text-left";
  const titleSize = display
    ? "text-[length:var(--text-display)] leading-[var(--leading-display)]"
    : "text-[length:var(--text-h2)] leading-[var(--leading-heading)]";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {overline && (
        <span
          className={[
            "inline-block mb-4",
            "text-[length:var(--text-caption)] font-semibold uppercase",
            "tracking-[var(--tracking-widest)]",
            "text-brand",
            "bg-brand-subtle rounded-full px-3 py-1",
          ].join(" ")}
        >
          {overline}
        </span>
      )}
      <h2
        className={`${titleSize} font-bold tracking-[var(--tracking-tight)] text-text`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-[length:var(--text-body)] leading-[var(--leading-body)] text-text-muted max-w-prose">
          {subtitle}
        </p>
      )}
    </div>
  );
}
