import { Camera, Play, Image as ImageIcon } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

/**
 * TODO: Sustituir por fotografías/vídeos reales de Malex
 * (conciertos, clases, estudio, backstage).
 */
const galleryItems = [
  {
    category: "En Directo",
    title: "Conciertos & Escenarios",
    type: "photo",
    spanClass: "lg:col-span-2 lg:row-span-2 min-h-[300px] lg:min-h-[440px]",
    gradient:
      "linear-gradient(135deg, rgba(232, 99, 28, 0.12) 0%, rgba(24, 24, 24, 1) 65%, #0A0A0A 100%)",
  },
  {
    category: "Estudio",
    title: "Grabación & Producción",
    type: "photo",
    spanClass: "lg:col-span-1 lg:row-span-1 min-h-[200px]",
    gradient:
      "linear-gradient(225deg, rgba(232, 99, 28, 0.08) 0%, rgba(28, 28, 28, 1) 70%)",
  },
  {
    category: "Docencia",
    title: "Clases Presenciales",
    type: "photo",
    spanClass: "lg:col-span-1 lg:row-span-1 min-h-[200px]",
    gradient:
      "linear-gradient(180deg, rgba(232, 99, 28, 0.06) 0%, rgba(20, 20, 20, 1) 75%)",
  },
  {
    category: "Backstage",
    title: "Ensayos & Rodaje",
    type: "video",
    spanClass: "lg:col-span-1 lg:row-span-1 min-h-[200px]",
    gradient:
      "linear-gradient(160deg, rgba(232, 99, 28, 0.09) 0%, rgba(24, 24, 24, 1) 60%)",
  },
  {
    category: "Percusión",
    title: "Sesiones de Cajón & Batería",
    type: "photo",
    spanClass: "lg:col-span-2 lg:row-span-1 min-h-[220px]",
    gradient:
      "linear-gradient(200deg, rgba(232, 99, 28, 0.07) 0%, rgba(20, 20, 20, 1) 70%)",
  },
];

export default function Gallery() {
  return (
    <section
      className="w-full bg-surface border-t border-border"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Galería visual"
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Galería Narrativa"
            title="Vivir la música con Malex"
            subtitle="Escenarios, estudio de grabación, docencia y momentos de backstage."
            centered
          />
        </RevealOnScroll>

        {/* Gallery grid — editorial masonry style */}
        <div className="mt-12 lg:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {galleryItems.map((item, i) => (
            <RevealOnScroll
              key={item.title}
              delay={i * 0.06}
              className={item.spanClass}
            >
              <div
                className={[
                  "relative w-full h-full rounded-xl overflow-hidden p-6",
                  "border border-border hover:border-brand/40 group",
                  "flex flex-col justify-between",
                  "transition-all duration-[var(--duration-slow)] cursor-pointer",
                ].join(" ")}
                style={{ background: item.gradient }}
                role="img"
                aria-label={`${item.title} (${item.category}) — espacio preparado para fotografía o vídeo real`}
              >
                {/* Media type badge */}
                <div className="flex items-center justify-between z-10">
                  <span className="text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-brand bg-brand-subtle rounded-full px-3 py-1">
                    {item.category}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-background/60 border border-border flex items-center justify-center text-text-muted group-hover:text-brand transition-colors">
                    {item.type === "video" ? (
                      <Play size={14} className="ml-0.5" aria-hidden="true" />
                    ) : (
                      <Camera size={14} aria-hidden="true" />
                    )}
                  </div>
                </div>

                {/* Subtle icon watermark */}
                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 group-hover:opacity-10 transition-opacity"
                  aria-hidden="true"
                >
                  <ImageIcon size={96} strokeWidth={1} />
                </div>

                {/* Label */}
                <div className="relative z-10 mt-12">
                  <h3 className="text-[length:var(--text-h4)] font-bold text-text tracking-[var(--tracking-tight)]">
                    {item.title}
                  </h3>
                  <p className="text-[length:var(--text-caption)] text-text-subtle mt-1">
                    Material audiovisual real en preparación
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/galeria" variant="secondary">
            Ver galería completa
          </Button>
        </div>
      </div>
    </section>
  );
}
