import Link from "next/link";
import HeaderScroll from "@/components/layout/HeaderScroll";
import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";
import { SITE_CONFIG } from "@/config/site";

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
  { label: "Batería", href: "/clases/bateria" },
  { label: "Cajón", href: "/clases/cajon" },
  { label: "Producción", href: "/produccion-musical" },
  { label: "Grabación", href: "/grabacion-percusion" },
  { label: "Sobre Malex", href: "/malex" },
];

export default function Header() {
  return (
    <HeaderScroll>
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          className="text-lg sm:text-xl font-bold tracking-tight text-text hover:text-brand transition-colors duration-[var(--duration-fast)]"
        >
          MALEX<span className="text-brand font-medium ml-1">MUSIC</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={[
                "px-3 py-2 rounded-md text-[length:var(--text-nav)] font-medium",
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
          <a
            href={SITE_CONFIG.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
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
    </HeaderScroll>
  );
}
