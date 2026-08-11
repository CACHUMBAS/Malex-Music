import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

/**
 * TODO: Sustituir por fotografías/vídeos reales de Malex
 * (conciertos, clases, estudio, backstage).
 */
const galleryItems = [
  {
    label: "Concierto en directo",
    aspectClass: "aspect-[16/9] col-span-2 row-span-1",
    gradient:
      "linear-gradient(135deg, rgba(232, 99, 28, 0.08) 0%, rgba(20, 20, 20, 1) 70%)",
  },
  {
    label: "En el estudio",
    aspectClass: "aspect-square col-span-1 row-span-1",
    gradient:
      "linear-gradient(225deg, rgba(232, 99, 28, 0.05) 0%, rgba(20, 20, 20, 1) 60%)",
  },
  {
    label: "Clase de batería",
    aspectClass: "aspect-square col-span-1 row-span-1",
    gradient:
      "linear-gradient(180deg, rgba(232, 99, 28, 0.04) 0%, rgba(20, 20, 20, 1) 70%)",
  },
  {
    label: "Percusión",
    aspectClass: "aspect-[3/4] col-span-1 row-span-2",
    gradient:
      "linear-gradient(160deg, rgba(232, 99, 28, 0.06) 0%, rgba(20, 20, 20, 1) 65%)",
  },
  {
    label: "Backstage",
    aspectClass: "aspect-[16/9] col-span-1 row-span-1",
    gradient:
      "linear-gradient(200deg, rgba(232, 99, 28, 0.03) 0%, rgba(20, 20, 20, 1) 60%)",
  },
];

export default function Gallery() {
  return (
    <section
      className="w-full bg-surface"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Galería visual"
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Galería"
            title="Vivir la música con Malex"
            subtitle="Escenarios, estudio, clases y backstage."
            centered
          />
        </RevealOnScroll>

        {/* Gallery grid — masonry-like with CSS grid */}
        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {galleryItems.map((item, i) => (
            <RevealOnScroll key={item.label} delay={i * 0.06}>
              <div
                className={[
                  "relative rounded-lg overflow-hidden",
                  "group cursor-pointer",
                  item.aspectClass,
                ].join(" ")}
                style={{ background: item.gradient }}
                role="img"
                aria-label={`${item.label} — placeholder para fotografía real`}
              >
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand/0 group-hover:bg-brand/5 transition-colors duration-[var(--duration-normal)]" />

                {/* Scale effect on hover (CSS Level 1) */}
                <div className="absolute inset-0 scale-100 group-hover:scale-[1.03] transition-transform duration-[var(--duration-slow)]" />

                {/* Placeholder label */}
                <div className="absolute inset-0 flex items-end p-4">
                  <span className="text-[length:var(--text-caption)] text-text-subtle opacity-60">
                    {item.label}
                  </span>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button href="/galeria" variant="secondary">
            Ver galería completa
          </Button>
        </div>
      </div>
    </section>
  );
}
