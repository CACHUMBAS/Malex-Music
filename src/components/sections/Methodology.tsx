import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

const phases = [
  {
    number: "01",
    title: "Conexión",
    description:
      "Control básico del tempo, postura correcta y sonoridad. Tu primer contacto con el instrumento, aprendiendo a sentir el ritmo de forma natural.",
  },
  {
    number: "02",
    title: "Coordinación & Groove",
    description:
      "Independencia de extremidades, vocabulario rítmico y repertorio. Empiezas a tocar canciones reales y a desarrollar tu propio groove.",
  },
  {
    number: "03",
    title: "Expresión Musical",
    description:
      "Dinámica, estilos y lenguaje de escenario. Dominas la técnica para expresarte con confianza y personalidad musical propia.",
  },
];

export default function Methodology() {
  return (
    <section
      className="w-full bg-surface"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Metodología de enseñanza"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Metodología"
            title="Un camino progresivo desde el primer día"
            subtitle="No importa tu nivel. La metodología se adapta para que avances a tu ritmo, siempre tocando música real."
            centered
          />
        </RevealOnScroll>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {phases.map((phase, i) => (
            <RevealOnScroll key={phase.number} delay={i * 0.08}>
              <div className="relative">
                {/* Phase number */}
                <span
                  className={[
                    "block font-[family-name:var(--font-display)]",
                    "text-[length:var(--text-display)]",
                    "font-extrabold text-brand opacity-20",
                    "leading-[1] mb-4",
                  ].join(" ")}
                  aria-hidden="true"
                >
                  {phase.number}
                </span>
                <h3 className="text-[length:var(--text-h3)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                  {phase.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)]">
                  {phase.description}
                </p>

                {/* Visual connector line (desktop only, not on last item) */}
                {i < phases.length - 1 && (
                  <div
                    className="hidden md:block absolute top-8 -right-4 lg:-right-6 w-8 lg:w-12 h-px bg-border"
                    aria-hidden="true"
                  />
                )}
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* TODO: Horarios, precios, edades y modalidades pendientes de ratificación comercial */}
      </div>
    </section>
  );
}
