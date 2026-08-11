import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Syne } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/**
 * Fuente Display PROVISIONAL para Homepage V1.
 * Selección: Syne — fuerte personalidad editorial, soporte completo español,
 * variable font eficiente, buen contraste con Geist Sans.
 * TODO: Ratificar o sustituir tras revisión artística (ver DESIGN_SYSTEM.md §3.1).
 */
const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MALEX MUSIC | Clases de Batería, Cajón y Producción Musical",
  description:
    "Aprende batería y cajón con Malex, percusionista profesional con más de 20 años de experiencia. Clases personalizadas y servicios de estudio.",
  openGraph: {
    title: "MALEX MUSIC | Clases de Batería y Cajón",
    description:
      "Siente el ritmo. Aprende batería y cajón con un percusionista profesional en activo.",
    siteName: "MALEX MUSIC",
    locale: "es_ES",
    type: "website",
    /* TODO: url — Dominio de producción por confirmar */
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} antialiased`}
    >
      <body className="min-h-dvh flex flex-col">{children}</body>
    </html>
  );
}
