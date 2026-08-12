import Image from "next/image";
import Button from "@/components/ui/Button";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

export default function FinalCTA() {
  return (
    <section
      className="w-full relative"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Llamada a la acción final"
    >
      {/* Background with real photography */}
      <div
        className="absolute inset-0 bg-background overflow-hidden"
        aria-hidden="true"
      >
        <Image 
          src="/TARREGAPORBULERIAS_022.jpg"
          alt="Banda tocando en gran escenario"
          fill
          sizes="100vw"
          className="object-cover object-[center_40%] opacity-40 grayscale"
        />
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(232, 99, 28, 0.15) 0%, transparent 80%)",
              "linear-gradient(0deg, rgba(10, 10, 10, 0.9) 0%, rgba(10, 10, 10, 0.7) 100%)"
            ].join(", "),
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[var(--container-narrow)] px-4 sm:px-6 lg:px-8 text-center">
        <RevealOnScroll>
          <h2
            className={[
              "font-[family-name:var(--font-display)]",
              "text-[length:var(--text-display)]",
              "leading-[var(--leading-display)]",
              "tracking-[var(--tracking-tight)]",
              "font-bold text-text",
            ].join(" ")}
          >
            ¿Listo para dar tu primer
            <span className="text-brand"> golpe de ritmo</span>?
          </h2>
          <p className="mt-6 text-[length:var(--text-body)] lg:text-[length:var(--text-h4)] text-text-muted leading-[var(--leading-body)] max-w-lg mx-auto">
            Contacta con Malex y reserva tu clase de prueba.
            {/* TODO: Condiciones comerciales por confirmar */}
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/contacto" variant="primary">
              Quiero probar una clase
            </Button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
