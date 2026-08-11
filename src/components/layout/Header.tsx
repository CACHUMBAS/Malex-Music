import Link from "next/link";
import HeaderScroll from "@/components/layout/HeaderScroll";
import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.66 1.434 5.168L2 22l4.975-1.398A9.957 9.957 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.61 0-3.116-.435-4.41-1.19l-.316-.184-2.955.83.83-2.883-.207-.328A7.954 7.954 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z" />
    </svg>
  );
}

const navLinks = [
  { label: "Clases", href: "/clases" },
  { label: "Producción Musical", href: "/produccion-musical" },
  { label: "Grabación", href: "/grabacion-percusion" },
  { label: "Sobre Malex", href: "/malex" },
  { label: "Galería", href: "/galeria" },
];

export default function Header() {
  return (
    <HeaderScroll>
      <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo — Discreto, tipografía semibold elegante */}
          <Link
            href="/"
            className="text-base lg:text-lg font-bold text-text tracking-tight shrink-0 hover:text-brand transition-colors"
          >
            MALEX MUSIC
          </Link>

          {/* Desktop nav — center, amplio spacing y opacidad suave */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Navegación principal"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "px-3.5 py-2 rounded-md",
                  "text-[length:var(--text-body-sm)] font-medium",
                  "text-text-muted hover:text-text hover:bg-surface-elevated/50",
                  "transition-all duration-[var(--duration-fast)]",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp button — circular, reconocible, accesible */}
            {/* TODO: Sustituir href por enlace directo wa.me cuando el número oficial esté confirmado */}
            <a
              href="#"
              aria-label="Hablar con Malex por WhatsApp"
              className={[
                "flex items-center justify-center",
                "w-10 h-10 rounded-full",
                "bg-surface border border-border text-text-muted",
                "hover:text-[#25D366] hover:border-[#25D366]/40 hover:bg-[#25D366]/10",
                "transition-all duration-[var(--duration-fast)]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              ].join(" ")}
            >
              <WhatsAppIcon />
            </a>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button href="/contacto" variant="primary">
                Quiero probar una clase
              </Button>
            </div>

            {/* Mobile hamburger menu */}
            <MobileMenu />
          </div>
        </div>
      </div>
    </HeaderScroll>
  );
}
