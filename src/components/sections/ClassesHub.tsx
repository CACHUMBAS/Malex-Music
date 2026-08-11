import { Drum, Hand } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

const classes = [
  {
    title: "Batería",
    subtitle: "Técnica, Groove e Independencia",
    description:
      "Desde tus primeros ritmos hasta la coordinación compleja y la musicalidad. Independencia de extremidades, técnica de baquetas, afinación y estilos: rock, pop, funk, latin.",
    cta: "Descubrir clases de batería",
    href: "/clases/bateria",
    icon: Drum,
    gradient:
      "linear-gradient(135deg, rgba(232, 99, 28, 0.06) 0%, rgba(20, 20, 20, 1) 60%)",
  },
  {
    title: "Cajón Flamenco",
    subtitle: "El Alma del Ritmo",
    description:
      "Sonidos fundamentales, técnica de manos y acompañamiento para flamenco, pop, rock y otros estilos. Un instrumento versátil y apasionante.",
    cta: "Descubrir clases de cajón",
    href: "/clases/cajon",
    icon: Hand,
    gradient:
      "linear-gradient(135deg, rgba(232, 99, 28, 0.04) 0%, rgba(20, 20, 20, 1) 70%)",
  },
];

export default function ClassesHub() {
  return (
    <section
      className="w-full"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Clases de batería y cajón"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Formación"
            title="Aprende batería y cajón con un artista profesional"
            subtitle="Clases personalizadas adaptadas a tu nivel y tus gustos musicales."
            centered
          />
        </RevealOnScroll>

        {/* Two editorial blocks */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {classes.map((cls, i) => (
            <RevealOnScroll key={cls.href} delay={i * 0.08}>
              <article
                className={[
                  "relative group rounded-xl overflow-hidden",
                  "border border-border hover:border-border-hover",
                  "transition-all duration-[var(--duration-normal)]",
                  "bg-surface",
                ].join(" ")}
              >
                {/* Image placeholder area */}
                {/* TODO: Sustituir por fotografía real de batería/cajón */}
                <div
                  className="relative aspect-[16/9] sm:aspect-[2/1] flex items-center justify-center"
                  style={{ background: cls.gradient }}
                  aria-hidden="true"
                >
                  <cls.icon
                    size={64}
                    className="text-text-subtle opacity-30 group-hover:opacity-40 transition-opacity"
                    aria-hidden="true"
                    strokeWidth={1}
                  />
                </div>

                {/* Content */}
                <div className="p-6 lg:p-8">
                  <h3 className="text-[length:var(--text-h2)] font-bold text-text leading-[var(--leading-heading)] tracking-[var(--tracking-tight)]">
                    {cls.title}
                    <span className="block text-[length:var(--text-h3)] font-semibold text-brand mt-1">
                      {cls.subtitle}
                    </span>
                  </h3>
                  <p className="mt-4 text-[length:var(--text-body)] text-text-muted leading-[var(--leading-body)] max-w-prose">
                    {cls.description}
                  </p>
                  <div className="mt-6">
                    <Button href={cls.href} variant="secondary">
                      {cls.cta}
                    </Button>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
