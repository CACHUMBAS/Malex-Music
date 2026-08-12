import Link from "next/link";

const quickLinks = [
  { label: "Clases de Batería", href: "/clases/bateria" },
  { label: "Clases de Cajón", href: "/clases/cajon" },
  { label: "Producción Musical", href: "/produccion-musical" },
  { label: "Grabación de Percusión", href: "/grabacion-percusion" },
  { label: "Sobre Malex", href: "/malex" },
  { label: "Galería", href: "/galeria" },
  { label: "Contacto", href: "/contacto" },
];

const legalLinks = [
  { label: "Aviso Legal", href: "/legal/aviso-legal" },
  { label: "Privacidad", href: "/legal/privacidad" },
  { label: "Cookies", href: "/legal/cookies" },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

/* TODO: Confirmar handles oficiales de redes sociales */
const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/malexdiaz_",
    Icon: InstagramIcon,
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@malexdiaz80",
    Icon: YoutubeIcon,
  },
];

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border" role="contentinfo">
      <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-4 gap-8 sm:grid-cols-8 lg:grid-cols-12">
          {/* Brand column */}
          <div className="col-span-4 sm:col-span-8 lg:col-span-4">
            <Link
              href="/"
              className="text-xl font-bold text-text tracking-tight"
            >
              MALEX MUSIC
            </Link>
            <p className="mt-4 text-[length:var(--text-body-sm)] leading-[var(--leading-body)] text-text-muted max-w-xs">
              Percusionista profesional con más de 20 años de experiencia.
              Clases de batería y cajón, producción musical y grabación.
            </p>

            {/* Social links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Seguir a MALEX MUSIC en ${social.label}`}
                  className={[
                    "flex items-center justify-center",
                    "w-11 h-11 rounded-lg",
                    "bg-background text-text-muted",
                    "hover:text-brand hover:bg-brand-subtle",
                    "transition-colors duration-[var(--duration-fast)]",
                  ].join(" ")}
                >
                  <social.Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <h3 className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--tracking-widest)] text-text-muted mb-4">
              Navegación
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[length:var(--text-body-sm)] text-text-muted hover:text-brand transition-colors duration-[var(--duration-fast)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div className="col-span-2 sm:col-span-4 lg:col-span-4">
            <h3 className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--tracking-widest)] text-text-muted mb-4">
              Legal
            </h3>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[length:var(--text-body-sm)] text-text-muted hover:text-brand transition-colors duration-[var(--duration-fast)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-[length:var(--text-caption)] text-text-subtle text-center">
            © MALEX MUSIC. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
