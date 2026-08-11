import Link from "next/link";
import { MessageCircle } from "lucide-react";
import HeaderScroll from "@/components/layout/HeaderScroll";
import MobileMenu from "@/components/layout/MobileMenu";
import Button from "@/components/ui/Button";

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
          {/* Logo */}
          <Link
            href="/"
            className="text-lg lg:text-xl font-bold text-text tracking-tight shrink-0"
          >
            MALEX MUSIC
          </Link>

          {/* Desktop nav — center */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Navegación principal"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  "px-3 py-2 rounded-md",
                  "text-[length:var(--text-body-sm)] font-medium",
                  "text-text-muted hover:text-brand",
                  "transition-colors duration-[var(--duration-fast)]",
                ].join(" ")}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right side: actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* WhatsApp — TODO: Enlace real cuando se confirme número */}
            <a
              href="#"
              aria-label="Contactar por WhatsApp (próximamente)"
              aria-disabled="true"
              className={[
                "flex items-center justify-center",
                "w-11 h-11 rounded-lg",
                "text-text-muted hover:text-brand",
                "transition-colors duration-[var(--duration-fast)]",
              ].join(" ")}
            >
              <MessageCircle size={20} aria-hidden="true" />
            </a>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Button href="/contacto" variant="primary">
                Quiero probar una clase
              </Button>
            </div>

            {/* Mobile hamburger */}
            <MobileMenu />
          </div>
        </div>
      </div>
    </HeaderScroll>
  );
}
