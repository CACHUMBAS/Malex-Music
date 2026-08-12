import { MessageCircle, Mail, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { SITE_CONFIG } from "@/config/site";

export default function Contact() {
  return (
    <section
      className="w-full"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Contacto"
      id="contacto-rapido"
    >
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column — info + channels */}
          <RevealOnScroll direction="left">
            <div>
              <SectionHeading
                overline="Contacto"
                title="Hablemos de música"
                subtitle="Envía tu mensaje o contacta directamente por WhatsApp."
              />

              <div className="mt-10 space-y-6">
                {/* WhatsApp */}
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group p-2 -m-2 rounded-lg hover:bg-surface transition-colors"
                >
                  <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-brand-subtle text-brand shrink-0 group-hover:bg-[#25D366]/20 group-hover:text-[#25D366] transition-colors">
                    <MessageCircle size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[length:var(--text-body)] font-semibold text-text group-hover:text-brand transition-colors">
                      WhatsApp
                    </h3>
                    <p className="text-[length:var(--text-body-sm)] text-text-muted mt-1">
                      Contacto directo y respuesta rápida.
                    </p>
                    <p className="text-[length:var(--text-body-sm)] font-medium text-brand mt-1">
                      {SITE_CONFIG.contact.phoneDisplay}
                    </p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-start gap-4 group p-2 -m-2 rounded-lg hover:bg-surface transition-colors"
                >
                  <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-brand-subtle text-brand shrink-0 group-hover:bg-brand/20 transition-colors">
                    <Mail size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[length:var(--text-body)] font-semibold text-text group-hover:text-brand transition-colors">
                      Email
                    </h3>
                    <p className="text-[length:var(--text-body-sm)] text-text-muted mt-1">
                      Para consultas detalladas y proyectos.
                    </p>
                    <p className="text-[length:var(--text-body-sm)] font-medium text-brand mt-1">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>

                {/* Location */}
                {/* TODO: Dirección/ciudad física definitiva */}
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-11 h-11 rounded-lg bg-brand-subtle text-brand shrink-0">
                    <MapPin size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-[length:var(--text-body)] font-semibold text-text">
                      Ubicación
                    </h3>
                    <p className="text-[length:var(--text-body-sm)] text-text-muted mt-1">
                      Clases presenciales en estudio.
                    </p>
                    <p className="text-[length:var(--text-caption)] text-text-subtle mt-1">
                      Dirección pendiente de confirmar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right column — visual contact form (non-functional V1) */}
          {/* TODO: Implementar backend de formulario en fase posterior. */}
          {/* No se instala React Hook Form, Zod ni Resend en V1. */}
          <RevealOnScroll direction="right">
            <form
              className="rounded-xl bg-surface border border-border p-6 lg:p-8 space-y-5"
              action="#"
              aria-label="Formulario de contacto (visual, no funcional en V1)"
              noValidate
            >
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[length:var(--text-label)] font-medium text-text-muted mb-2"
                >
                  Nombre
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Tu nombre"
                  className={[
                    "w-full rounded-lg px-4 py-3 min-h-[44px]",
                    "bg-background border border-border-strong",
                    "text-[length:var(--text-body)] text-text",
                    "placeholder:text-text-muted",
                    "focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-background",
                    "transition-colors duration-[var(--duration-fast)]",
                  ].join(" ")}
                />
              </div>

              {/* Email or Phone */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[length:var(--text-label)] font-medium text-text-muted mb-2"
                >
                  Email o teléfono
                </label>
                <input
                  id="contact-email"
                  type="text"
                  autoComplete="email"
                  placeholder="tu@email.com o teléfono"
                  className={[
                    "w-full rounded-lg px-4 py-3 min-h-[44px]",
                    "bg-background border border-border-strong",
                    "text-[length:var(--text-body)] text-text",
                    "placeholder:text-text-muted",
                    "focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-background",
                    "transition-colors duration-[var(--duration-fast)]",
                  ].join(" ")}
                />
              </div>

              {/* Instrument of interest */}
              <div>
                <label
                  htmlFor="contact-instrument"
                  className="block text-[length:var(--text-label)] font-medium text-text-muted mb-2"
                >
                  Instrumento de interés
                </label>
                <select
                  id="contact-instrument"
                  defaultValue=""
                  className={[
                    "w-full rounded-lg px-4 py-3 min-h-[44px]",
                    "bg-background border border-border-strong",
                    "text-[length:var(--text-body)] text-text",
                    "focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-background",
                    "transition-colors duration-[var(--duration-fast)]",
                    "appearance-none cursor-pointer",
                  ].join(" ")}
                >
                  <option value="" disabled className="text-text-muted">
                    Selecciona un instrumento
                  </option>
                  <option value="bateria">Batería</option>
                  <option value="cajon">Cajón</option>
                  <option value="produccion">Producción Musical</option>
                  <option value="grabacion">Grabación de Percusión</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[length:var(--text-label)] font-medium text-text-muted mb-2"
                >
                  Mensaje
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Cuéntanos qué te interesa..."
                  className={[
                    "w-full rounded-lg px-4 py-3 min-h-[44px]",
                    "bg-background border border-border-strong",
                    "text-[length:var(--text-body)] text-text",
                    "placeholder:text-text-muted",
                    "focus:outline-none focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-background",
                    "transition-colors duration-[var(--duration-fast)]",
                    "resize-y",
                  ].join(" ")}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled
                className={[
                  "w-full inline-flex items-center justify-center",
                  "rounded-lg px-6 py-3 min-h-[44px]",
                  "bg-brand text-[#0A0A0A] font-semibold",
                  "text-[length:var(--text-button)]",
                  "tracking-[var(--tracking-wide)]",
                  "opacity-60 cursor-not-allowed",
                ].join(" ")}
                aria-label="Enviar mensaje (formulario no funcional en esta versión)"
              >
                Enviar mensaje
              </button>
              <p className="text-[length:var(--text-caption)] text-text-subtle text-center">
                Formulario visual — funcionalidad en desarrollo
              </p>
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
