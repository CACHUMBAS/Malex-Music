import { Music2, Mic } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

const services = [
  {
    icon: Music2,
    title: "Producción Musical",
    description:
      "Arreglos, dirección sonora y producción de temas y proyectos musicales con un enfoque orgánico y profesional.",
    cta: "Saber más",
    href: "/produccion-musical",
  },
  {
    icon: Mic,
    title: "Grabación de Percusión",
    description:
      "Baterías y percusión real grabadas en estudio para tus producciones y proyectos discográficos.",
    /* TODO: Detallar modalidades presenciales/remotas definitivas */
    cta: "Saber más",
    href: "/grabacion-percusion",
  },
];

export default function Services() {
  return (
    <section
      className="w-full"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Servicios profesionales"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Estudio"
            title="Servicios profesionales de música"
            subtitle="Más allá de la docencia: producción musical y grabación de percusión con sonido profesional."
          />
        </RevealOnScroll>

        <div className="mt-12 lg:mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <RevealOnScroll key={service.href} delay={i * 0.08}>
              <article
                className={[
                  "group relative p-6 lg:p-8 rounded-xl",
                  "bg-surface border border-border",
                  "hover:border-border-hover",
                  "transition-all duration-[var(--duration-normal)]",
                ].join(" ")}
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-brand-subtle text-brand mb-6">
                  <service.icon
                    size={24}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-[length:var(--text-h3)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)]">
                  {service.description}
                </p>
                <div className="mt-6">
                  <Button href={service.href} variant="ghost">
                    {service.cta} →
                  </Button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
