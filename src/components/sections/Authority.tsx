import RevealOnScroll from "@/components/motion/RevealOnScroll";

const stats = [
  {
    value: "+20",
    unit: "Años",
    label: "de trayectoria profesional en escenarios, grabación y docencia",
  },
  {
    value: "Batería",
    unit: "& Cajón",
    label: "disciplinas principales de especialización y enseñanza",
  },
  {
    value: "Escenario",
    unit: "& Estudio",
    label: "experiencia real compartida directamente en cada clase",
  },
];

export default function Authority() {
  return (
    <section
      className="w-full bg-surface border-y border-border"
      aria-label="Trayectoria y credibilidad"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12 divide-y md:divide-y-0 md:divide-x divide-border">
            {stats.map((stat, i) => (
              <div
                key={stat.value}
                className={[
                  "pt-6 md:pt-0",
                  i > 0 ? "md:pl-8 lg:pl-12" : "",
                ].join(" ")}
              >
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="font-[family-name:var(--font-display)] text-[length:var(--text-display)] font-extrabold text-text leading-[1] tracking-[var(--tracking-tight)]">
                    {stat.value}
                  </span>
                  <span className="text-[length:var(--text-h3)] font-bold text-brand leading-[1]">
                    {stat.unit}
                  </span>
                </div>
                <p className="mt-4 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)] max-w-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
