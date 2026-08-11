import Button from "@/components/ui/Button";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-dvh flex items-end lg:items-center"
      aria-label="Hero principal"
    >
      {/* Background placeholder — prepared for real video/photo */}
      {/* TODO: Sustituir por fotografía/vídeo real de Malex tocando */}
      <div
        className="absolute inset-0 bg-background"
        aria-hidden="true"
      >
        {/* Cinematic gradient placeholder */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              "radial-gradient(ellipse 80% 60% at 70% 40%, rgba(232, 99, 28, 0.08) 0%, transparent 70%)",
              "radial-gradient(ellipse 60% 80% at 30% 60%, rgba(20, 20, 20, 0.9) 0%, transparent 60%)",
              "linear-gradient(180deg, rgba(10, 10, 10, 0.3) 0%, rgba(10, 10, 10, 0.7) 60%, #0A0A0A 100%)",
            ].join(", "),
          }}
        />
      </div>

      {/* Overlay for text contrast */}
      <div
        className="absolute inset-0 bg-[rgba(10,10,10,0.55)]"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 w-full pb-16 pt-24 lg:py-0">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll direction="up">
            <div className="max-w-4xl">
              {/* Headline */}
              <h1
                className={[
                  "font-[family-name:var(--font-display)]",
                  "text-[length:var(--text-hero)]",
                  "leading-[var(--leading-hero)]",
                  "tracking-[var(--tracking-tight)]",
                  "font-extrabold text-text",
                  "uppercase",
                ].join(" ")}
              >
                HAZ TUYO
                <br />
                <span className="text-brand">EL RITMO</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-6 lg:mt-8 text-[length:var(--text-body)] lg:text-[length:var(--text-h4)] leading-[var(--leading-body)] text-text-muted max-w-xl">
                Clases de batería y cajón impartidas por un percusionista
                profesional en activo. Aprende tocando desde el primer día.
              </p>

              {/* CTAs */}
              <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-start gap-4">
                <Button href="/contacto" variant="primary">
                  Quiero probar una clase
                </Button>
                {/* TODO: Enlazar a WhatsApp cuando el número esté confirmado */}
                <Button
                  href="#"
                  variant="secondary"
                  ariaLabel="Hablar con Malex por WhatsApp (próximamente)"
                >
                  Hablar con Malex
                </Button>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
