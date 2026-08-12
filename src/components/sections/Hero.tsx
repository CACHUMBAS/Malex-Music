"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import Button from "@/components/ui/Button";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import { SITE_CONFIG } from "@/config/site";

/**
 * Hero Section — Homepage
 *
 * Background: Vídeo real de Malex tocando cajón (`Cajo_n 2.0_4K.mp4`).
 * Poster/fallback: `IMG_0266.JPG` (fotografía B/N de Malex en batería).
 *
 * The video is background-only: autoplay, muted, loop, playsInline, no controls.
 * Respects prefers-reduced-motion — falls back to static poster.
 *
 * Layout analysis:
 * - The cajón video (16:9) shows Malex center-right playing the cajón.
 * - Text positioned LEFT to avoid covering Malex.
 * - Lateral gradient overlay protects text while preserving video visibility.
 * - Mobile: object-position adjusted to keep Malex and cajón in frame.
 *
 * Performance:
 * - Poster image loads immediately (priority).
 * - Video loads lazily via preload="none" — starts loading after mount.
 * - TODO: Replace original 507MB 4K file with optimized 720p variant (~5-15MB).
 */

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  // Start video load after component mounts (deferred loading)
  useEffect(() => {
    if (shouldReduceMotion) return;

    const video = videoRef.current;
    if (!video) return;

    const handleCanPlay = () => {
      setVideoReady(true);
    };

    video.addEventListener("canplay", handleCanPlay);

    // Trigger load — video has preload="none" so this starts the fetch
    video.load();

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
    };
  }, [shouldReduceMotion]);

  return (
    <section
      className="relative w-full min-h-dvh flex items-center pt-20 pb-16 lg:pt-24 lg:pb-20"
      aria-label="Hero principal"
    >
      {/* ── Background Layer ── */}
      <div
        className="absolute inset-0 bg-background overflow-hidden"
        aria-hidden="true"
      >
        {/* Poster image — loads immediately, acts as fallback */}
        <Image
          src="/IMG_0266.JPG"
          alt=""
          fill
          priority
          sizes="100vw"
          className={[
            "object-cover",
            /*
             * Desktop: Malex is center-right in the B/N photo.
             * Mobile: shift slightly right to keep face/body visible.
             */
            "object-[65%_center] md:object-[75%_center]",
            /* Fade out poster when video is playing */
            videoReady && !shouldReduceMotion ? "opacity-0" : "opacity-80",
            "transition-opacity duration-1000",
          ].join(" ")}
        />

        {/* Video background — only if motion is allowed */}
        {!shouldReduceMotion && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            className={[
              "absolute inset-0 w-full h-full object-cover",
              /*
               * Cajón video focal point analysis:
               * Malex is positioned center-to-right in the 16:9 frame,
               * with the cajón slightly left of center.
               *
               * Desktop (landscape): 60% horizontal centers Malex naturally.
               * Mobile (portrait): 55% keeps Malex + cajón visible in the
               * narrow vertical crop without cutting hands/instrument.
               */
              "object-[55%_center] md:object-[60%_center]",
              videoReady ? "opacity-80" : "opacity-0",
              "transition-opacity duration-1000",
            ].join(" ")}
            aria-hidden="true"
          >
            {/*
             * TODO: Replace with optimized variant when available:
             * src="/cajon_hero_720p.mp4"
             * Current file: Cajo_n 2.0_4K.mp4 (507 MB, 4K)
             * This is TOO HEAVY for web. Generate with:
             * ffmpeg -i "Cajo_n 2.0_4K.mp4" -vf scale=1280:720
             *   -c:v libx264 -crf 28 -preset slow -an
             *   -movflags +faststart "cajon_hero_720p.mp4"
             */}
            <source
              src="/Cajo_n 2.0_4K.mp4"
              type="video/mp4"
            />
          </video>
        )}

        {/* ── Overlays ── */}
        {/*
         * Layered overlay strategy:
         * 1. Strong lateral gradient (left) — protects headline text
         * 2. Subtle bottom gradient — protects CTAs
         * 3. Global vignette — cinematic depth
         *
         * Goal: Keep the right side of the video (Malex) visible while
         * guaranteeing WCAG AA contrast on left-aligned text.
         */}

        {/* Left lateral gradient — strong protection for text zone */}
        <div
          className="absolute inset-0"
          style={{
            background: [
              "linear-gradient(90deg, rgba(10, 10, 10, 0.92) 0%, rgba(10, 10, 10, 0.7) 40%, rgba(10, 10, 10, 0.2) 65%, transparent 100%)",
            ].join(", "),
          }}
        />

        {/* Bottom gradient — CTAs readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 50%, rgba(10, 10, 10, 0.6) 80%, #0A0A0A 100%)",
          }}
        />

        {/* Subtle orange accent glow from Malex's position */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 50% 60% at 65% 50%, rgba(232, 99, 28, 0.3) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full">
        <div className="mx-auto max-w-[var(--container-max)] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll direction="up">
            <div className="max-w-3xl lg:max-w-4xl">
              {/* Badge */}
              <span className="inline-block mb-4 text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-brand bg-brand-subtle rounded-full px-3.5 py-1">
                Percusión & Docencia Profesional
              </span>

              {/* Headline — HAZ TUYO EL RITMO */}
              <h1
                className={[
                  "font-[family-name:var(--font-display)]",
                  "text-[clamp(3.5rem,7vw,7.5rem)]",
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

              {/* Subtitle */}
              <p className="mt-6 text-[length:var(--text-body)] lg:text-[length:var(--text-h4)] leading-[var(--leading-body)] text-text-muted max-w-2xl">
                Clases personalizadas de batería y cajón flamenco impartidas por
                un percusionista profesional en activo con más de 20 años de
                trayectoria.
              </p>

              {/* CTAs */}
              <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Button href="/contacto" variant="primary">
                  Quiero probar una clase
                </Button>

                <Button
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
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
