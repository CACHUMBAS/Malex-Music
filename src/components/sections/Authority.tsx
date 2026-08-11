import RevealOnScroll from "@/components/motion/RevealOnScroll";

const items = [
  {
    highlight: "+20 Años",
    subtitle: "de trayectoria en escenarios, estudio de grabación y docencia",
    isBrandNumber: true,
  },
  {
    titleFirst: "Batería",
    titleSecond: "Cajón",
    subtitle: "disciplinas principales de especialización y enseñanza técnica",
  },
  {
    titleFirst: "Escenario",
    titleSecond: "Estudio",
    subtitle: "experiencia real transmitida directamente en cada sesión",
  },
];

export default function Authority() {
  return (
    <section
      className="w-full bg-surface border-y border-border"
      aria-label="Trayectoria y credibilidad"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <RevealOnScroll>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {/* Block 1: +20 Años */}
            <div className="flex flex-col justify-between p-6 lg:p-8 rounded-xl bg-background/50 border border-border/80 hover:border-brand/30 transition-colors">
              <div>
                <span className="block font-[family-name:var(--font-display)] text-3xl sm:text-2xl lg:text-3xl font-extrabold text-brand tracking-[var(--tracking-tight)] leading-none">
                  +20 Años
                </span>
                <span className="block text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-text-subtle mt-2">
                  Experiencia Profesional
                </span>
              </div>
              <p className="mt-4 text-[length:var(--text-body-sm)] text-text-muted leading-[var(--leading-body)]">
                {items[0].subtitle}
              </p>
            </div>

            {/* Block 2: Batería & Cajón */}
            <div className="flex flex-col justify-between p-6 lg:p-8 rounded-xl bg-background/50 border border-border/80 hover:border-brand/30 transition-colors">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-xl lg:text-2xl font-extrabold text-text tracking-[var(--tracking-tight)] leading-none">
                  Batería <span className="text-brand">&amp;</span> Cajón
                </h3>
                <span className="block text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-text-subtle mt-2">
                  Instrumentos Principales
                </span>
              </div>
              <p className="mt-4 text-[length:var(--text-body-sm)] text-text-muted leading-[var(--leading-body)]">
                {items[1].subtitle}
              </p>
            </div>

            {/* Block 3: Escenario & Estudio */}
            <div className="flex flex-col justify-between p-6 lg:p-8 rounded-xl bg-background/50 border border-border/80 hover:border-brand/30 transition-colors">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-xl lg:text-2xl font-extrabold text-text tracking-[var(--tracking-tight)] leading-none">
                  Escenario <span className="text-brand">&amp;</span> Estudio
                </h3>
                <span className="block text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-text-subtle mt-2">
                  Formación Integral
                </span>
              </div>
              <p className="mt-4 text-[length:var(--text-body-sm)] text-text-muted leading-[var(--leading-body)]">
                {items[2].subtitle}
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
