import Button from "@/components/ui/Button";
import RevealOnScroll from "@/components/motion/RevealOnScroll";

export default function Hero() {
  return (
    <section
      className="relative w-full min-h-dvh flex items-center pt-20 pb-16 lg:pt-24 lg:pb-20"
      aria-label="Hero principal"
    >
      {/* Background cinematic gradient placeholder */}
      {/* TODO: Sustituir por fotografía real de alto contraste o vídeo de fondo */}
      <div className="absolute inset-0 bg-background overflow-hidden" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background: [
              "radial-gradient(ellipse 60% 50% at 75% 35%, rgba(232, 99, 28, 0.1) 0%, transparent 70%)",
              "radial-gradient(ellipse 50% 60% at 20% 70%, rgba(20, 20, 20, 0.95) 0%, transparent 60%)",
              "linear-gradient(180deg, rgba(10, 10, 10, 0.4) 0%, rgba(10, 10, 10, 0.8) 70%, #0A0A0A 100%)",
            ].join(", "),
          }}
        />
        {/* Subtle grid pattern for texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(#F5F5F5 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      {/* Content container */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll direction="up">
            <div className="max-w-3xl lg:max-w-4xl">
              {/* Badge */}
              <span className="inline-block mb-4 text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-brand bg-brand-subtle rounded-full px-3.5 py-1">
                Percusión & Docencia Profesional
              </span>

              {/* Headline */}
              <h1
                className={[
                  "font-[family-name:var(--font-display)]",
                  "text-[length:var(--text-hero)]",
                  "leading-[1.02]",
                  "tracking-[var(--tracking-tight)]",
                  "font-extrabold text-text",
                  "uppercase",
                ].join(" ")}
              >
                HAZ TUYO
                <br />
                <span className="text-brand">EL RITMO</span>
              </h1>

              {/* Subtitle — Safe copy (no unconfirmed claims) */}
              <p className="mt-6 text-[length:var(--text-body)] lg:text-[length:var(--text-h4)] leading-[var(--leading-body)] text-text-muted max-w-2xl">
                Clases personalizadas de batería y cajón flamenco impartidas por un percusionista profesional en activo con más de 20 años de trayectoria.
              </p>

              {/* CTAs */}
              <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button href="/contacto" variant="primary">
                  Quiero probar una clase
                </Button>

                {/* TODO: Enlace real wa.me cuando esté confirmado el número */}
                <Button
                  href="#"
                  variant="secondary"
                  ariaLabel="Hablar con Malex por WhatsApp"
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
