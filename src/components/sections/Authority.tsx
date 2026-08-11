import RevealOnScroll from "@/components/motion/RevealOnScroll";

const stats = [
  {
    value: "+20",
    unit: "años",
    label: "de trayectoria en escenarios y estudio",
  },
  {
    value: "Batería",
    unit: "& Cajón",
    label: "disciplinas principales de enseñanza",
  },
  {
    value: "Docencia",
    unit: "& Estudio",
    /* TODO: Ratificar conceptos o métricas exactas de instalaciones/alumnos */
    label: "formación y producción musical profesional",
  },
];

export default function Authority() {
  return (
    <section
      className="w-full bg-surface"
      aria-label="Trayectoria y credibilidad"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <RevealOnScroll>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-12">
            {stats.map((stat) => (
              <div key={stat.value} className="text-center sm:text-left">
                <div className="flex items-baseline justify-center sm:justify-start gap-2">
                  <span className="text-[length:var(--text-h1)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                    {stat.value}
                  </span>
                  <span className="text-[length:var(--text-h3)] font-semibold text-brand leading-[var(--leading-heading)]">
                    {stat.unit}
                  </span>
                </div>
                <p className="mt-2 text-[length:var(--text-body-sm)] text-text-muted leading-[var(--leading-body)]">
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
