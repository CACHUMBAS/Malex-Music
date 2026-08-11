import { Drum, Hand } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

export default function ClassesHub() {
  return (
    <section
      className="w-full"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Clases de batería y cajón"
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Formación"
            title="Formación en Batería & Cajón Flamenco"
            subtitle="Enseñanza orientada a la práctica y el desarrollo rítmico con un enfoque cercano y profesional."
          />
        </RevealOnScroll>

        {/* Asymmetric Editorial Composition */}
        <div className="mt-12 lg:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Bloque 1: Batería (Dominante - 7 cols en desktop) */}
          <div className="lg:col-span-7 flex">
            <RevealOnScroll className="w-full h-full" delay={0.05}>
              <article
                className={[
                  "relative w-full h-full min-h-[480px] lg:min-h-[560px]",
                  "rounded-2xl overflow-hidden p-8 sm:p-10 lg:p-12",
                  "flex flex-col justify-between",
                  "bg-surface border border-border group",
                  "hover:border-brand/40 transition-all duration-[var(--duration-slow)]",
                ].join(" ")}
              >
                {/* Background visual placeholder for real Batería photography */}
                {/* TODO: Sustituir por fotografía real de batería de alto impacto */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: [
                        "radial-gradient(ellipse 90% 70% at 80% 20%, rgba(232, 99, 28, 0.12) 0%, transparent 60%)",
                        "linear-gradient(180deg, rgba(20, 20, 20, 0.4) 0%, rgba(14, 14, 14, 0.95) 75%, #0A0A0A 100%)",
                      ].join(", "),
                    }}
                  />
                  {/* Subtle decorative icon watermark */}
                  <Drum
                    size={180}
                    className="absolute -right-6 -bottom-6 text-text-subtle opacity-10 group-hover:opacity-15 transition-opacity duration-[var(--duration-slow)]"
                    strokeWidth={0.75}
                  />
                </div>

                {/* Header tag */}
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-brand bg-brand-subtle rounded-full px-3 py-1">
                    <Drum size={14} aria-hidden="true" />
                    Disciplina Principal
                  </span>
                </div>

                {/* Content & Action */}
                <div className="relative z-10 mt-24">
                  <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h1)] font-extrabold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                    Clases de Batería
                  </h3>
                  <p className="mt-2 text-[length:var(--text-h3)] font-semibold text-brand">
                    Técnica, Groove e Independencia
                  </p>
                  <p className="mt-4 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)] max-w-xl">
                    Coordinación de extremidades, vocabulario rítmico, afinación y musicalidad. Aprende a dominar el pulso y expresarte en diversos estilos.
                  </p>
                  <div className="mt-8">
                    <Button href="/clases/bateria" variant="secondary">
                      Descubrir clases de batería →
                    </Button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>

          {/* Bloque 2: Cajón Flamenco (Complementario - 5 cols en desktop, desfasado) */}
          <div className="lg:col-span-5 flex lg:pt-12">
            <RevealOnScroll className="w-full h-full" delay={0.12}>
              <article
                className={[
                  "relative w-full h-full min-h-[440px] lg:min-h-[500px]",
                  "rounded-2xl overflow-hidden p-8 sm:p-10",
                  "flex flex-col justify-between",
                  "bg-surface-elevated border border-border group",
                  "hover:border-brand/40 transition-all duration-[var(--duration-slow)]",
                ].join(" ")}
              >
                {/* Background visual placeholder for real Cajón photography */}
                {/* TODO: Sustituir por fotografía real de cajón flamenco */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  aria-hidden="true"
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: [
                        "radial-gradient(ellipse 80% 60% at 20% 80%, rgba(232, 99, 28, 0.08) 0%, transparent 65%)",
                        "linear-gradient(180deg, rgba(28, 28, 28, 0.5) 0%, rgba(16, 16, 16, 0.95) 75%, #0A0A0A 100%)",
                      ].join(", "),
                    }}
                  />
                  <Hand
                    size={160}
                    className="absolute -left-6 -bottom-6 text-text-subtle opacity-10 group-hover:opacity-15 transition-opacity duration-[var(--duration-slow)]"
                    strokeWidth={0.75}
                  />
                </div>

                {/* Header tag */}
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-2 text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-brand bg-brand-subtle rounded-full px-3 py-1">
                    <Hand size={14} aria-hidden="true" />
                    Percusión Tradicional & Moderna
                  </span>
                </div>

                {/* Content & Action */}
                <div className="relative z-10 mt-20">
                  <h3 className="font-[family-name:var(--font-display)] text-[length:var(--text-h2)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                    Cajón Flamenco
                  </h3>
                  <p className="mt-2 text-[length:var(--text-h4)] font-semibold text-brand">
                    El Alma del Ritmo
                  </p>
                  <p className="mt-4 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)]">
                    Técnica de manos, matriz rítmica flamenca y acompañamiento musical versátil para proyectos de diversos géneros.
                  </p>
                  <div className="mt-8">
                    <Button href="/clases/cajon" variant="ghost">
                      Descubrir clases de cajón →
                    </Button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
