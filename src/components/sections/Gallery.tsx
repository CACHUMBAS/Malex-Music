"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import VideoPlayer from "@/components/ui/VideoPlayer";
import AudioPlayer from "@/components/ui/AudioPlayer";
import { MediaProvider } from "@/components/media/MediaContext";

/**
 * Gallery / Media Section — Homepage
 *
 * Editorial multimedia section featuring:
 * 1. Cajón video (hero piece — large)
 * 2. Batería video (secondary piece)
 * 3. OTRAMIX.mp3 (audio track)
 * 4. Negri.wav (audio track)
 *
 * Layout: asymmetric grid
 * - Row 1: Large cajón video (span-2) + batería video (span-1)
 * - Row 2: Two audio players in a stacked column
 *
 * All playback coordinated via MediaContext:
 * only one piece plays at a time.
 */

export default function Gallery() {
  return (
    <section
      className="w-full bg-surface border-t border-border"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Galería multimedia"
      id="galeria"
    >
      <div className="mx-auto max-w-[var(--container-wide)] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeading
            overline="Escucha & Mira"
            title="Vive la música de Malex"
            subtitle="Cajón, batería, estudio. Cada pieza cuenta una historia."
            centered
          />
        </RevealOnScroll>

        <MediaProvider>
          <div className="mt-12 lg:mt-16 space-y-6">
            {/* ── Row 1: Videos ── */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Cajón video — primary piece (larger, 3/5 of grid) */}
              <RevealOnScroll
                delay={0}
                className="lg:col-span-3"
              >
                <VideoPlayer
                  src="/Cajo_n 2.0_4K.mp4"
                  poster="/ale6.jpg"
                  posterAlt="Malex tocando el cajón flamenco en directo"
                  label="Cajón Flamenco"
                  duration="1:02"
                  category="Cajón"
                  className="aspect-video"
                />
              </RevealOnScroll>

              {/* Batería video — secondary piece (2/5 of grid) */}
              <RevealOnScroll
                delay={0.08}
                className="lg:col-span-2"
              >
                <VideoPlayer
                  src="/Malex_Bateria.mp4"
                  poster="/IMG_0266.JPG"
                  posterAlt="Malex tocando la batería con energía"
                  label="Batería"
                  duration="0:49"
                  category="Batería"
                  className="aspect-video"
                />
              </RevealOnScroll>
            </div>

            {/* ── Row 2: Audio tracks ── */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <RevealOnScroll delay={0.12}>
                <AudioPlayer
                  src="/OTRAMIX.mp3"
                  artwork="/Dversa 01-10-22-184.jpg"
                  artworkAlt="Malex en directo con la banda"
                  title="OTRAMIX"
                  duration="0:56"
                />
              </RevealOnScroll>

              <RevealOnScroll delay={0.16}>
                <AudioPlayer
                  src="/Negri.wav"
                  artwork="/L1076627-2.jpg"
                  artworkAlt="Malex tocando percusión en concierto"
                  title="Negri"
                  duration="0:59"
                />
              </RevealOnScroll>
            </div>
          </div>
        </MediaProvider>

        {/* Provisional notice */}
        <p className="mt-8 text-center text-[length:var(--text-caption)] text-text-subtle">
          {/* TODO: Sustituir títulos provisionales por títulos definitivos cuando estén confirmados */}
          Títulos de pistas provisionales — pendientes de confirmación.
        </p>
      </div>
    </section>
  );
}
