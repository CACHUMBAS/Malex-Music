import { UserCheck, Music, Headphones } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

const values = [
  {
    icon: UserCheck,
    title: "Enseñanza personalizada",
    description:
      "Cada alumno tiene sus gustos, su ritmo de aprendizaje y sus objetivos musicales. Las clases se adaptan a ti, no al revés.",
    /* TODO: Ratificar detalles del programa */
  },
  {
    icon: Music,
    title: "Técnica aplicada a la música",
    description:
      "La técnica no es un fin en sí misma. Es un medio para expresarte musicalmente con solidez y confianza, tanto en estudio como en directo.",
  },
  {
    icon: Headphones,
    title: "Enfoque Profesional",
    description:
      "Formación orientada a la práctica real con instrumentos y recursos profesionales preparados para el aprendizaje.",
    /* TODO: Especificar equipamiento e instalaciones definitivas */
  },
];

export default function ValueProposition() {
  return (
    <section
      className="w-full"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Propuesta de valor"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Por qué Malex"
            title="La diferencia de aprender con un artista en activo"
            subtitle="No es una academia. Es un músico profesional que comparte todo lo que sabe del escenario, el estudio y la docencia."
          />
        </RevealOnScroll>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {values.map((value, i) => (
            <RevealOnScroll key={value.title} delay={i * 0.08}>
              <div className="group">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-brand-subtle text-brand mb-5">
                  <value.icon size={24} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                  {value.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)]">
                  {value.description}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
