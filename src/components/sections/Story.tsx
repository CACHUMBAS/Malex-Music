import Button from "@/components/ui/Button";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

export default function Story() {
  return (
    <section
      className="w-full bg-surface"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Historia de Malex"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image placeholder */}
          {/* TODO: Sustituir por fotografía real de Malex */}
          <RevealOnScroll direction="left">
            <div
              className="relative aspect-[3/4] lg:aspect-[4/5] rounded-xl overflow-hidden bg-surface-elevated"
              aria-hidden="true"
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(232, 99, 28, 0.05) 0%, rgba(28, 28, 28, 1) 50%, rgba(10, 10, 10, 0.95) 100%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[length:var(--text-display)] font-[family-name:var(--font-display)] font-extrabold text-text-subtle opacity-10 select-none">
                  M
                </span>
              </div>
            </div>
          </RevealOnScroll>

          {/* Narrative */}
          <RevealOnScroll direction="right">
            <div>
              <span
                className={[
                  "inline-block mb-4",
                  "text-[length:var(--text-caption)] font-semibold uppercase",
                  "tracking-[var(--tracking-widest)]",
                  "text-brand",
                  "bg-brand-subtle rounded-full px-3 py-1",
                ].join(" ")}
              >
                Sobre Malex
              </span>
              <h2 className="text-[length:var(--text-h1)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                Más de 20 años
                <span className="block text-brand">viviendo la música</span>
              </h2>
              <div className="mt-6 space-y-4 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)] max-w-prose">
                <p>
                  Desde su formación inicial en piano clásico hasta su inmersión
                  en la batería y el cajón flamenco, la trayectoria de Malex es
                  un viaje constante por los escenarios, el estudio y la
                  docencia.
                </p>
                <p>
                  Granada, los escenarios internacionales y la pasión por
                  transmitir el ritmo definen a un artista que entiende la
                  enseñanza como vocación, no como un trabajo secundario.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/malex" variant="secondary">
                  Conocer la historia de Malex
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
