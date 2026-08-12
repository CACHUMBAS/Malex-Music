"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

/**
 * TODO: Sustituir por testimonios reales de alumnos confirmados.
 * Estos son placeholders provisionales claramente identificados.
 */
const testimonials = [
  {
    id: 1,
    quote:
      "Desde la primera clase sentí que podía tocar. Malex tiene una forma de enseñar que te engancha y te hace disfrutar del ritmo desde el minuto uno.",
    name: "Alumno/a de batería",
    context: "Nivel principiante — placeholder provisional",
  },
  {
    id: 2,
    quote:
      "Llevaba años queriendo aprender cajón y no me decidía. Las clases con Malex son todo lo que esperaba: prácticas, cercanas y muy musicales.",
    name: "Alumno/a de cajón",
    context: "Nivel intermedio — placeholder provisional",
  },
  {
    id: 3,
    quote:
      "Lo que más valoro es que Malex es músico de verdad. Cada clase es diferente, y siempre terminas tocando algo que suena bien.",
    name: "Alumno/a de batería",
    context: "Nivel avanzado — placeholder provisional",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const goTo = (index: number) => {
    setCurrent(
      ((index % testimonials.length) + testimonials.length) %
        testimonials.length
    );
  };

  return (
    <section
      className="w-full"
      style={{ paddingBlock: "var(--section-padding-y)" }}
      aria-label="Testimonios de alumnos"
    >
      <div className="mx-auto max-w-[var(--container-narrow)] px-4 sm:px-6 lg:px-8 text-center">
        {/* Decorative quote */}
        <Quote
          size={48}
          className="mx-auto text-brand opacity-40 mb-8"
          aria-hidden="true"
          strokeWidth={1}
        />

        {/* Testimonial content */}
        <div className="relative min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={testimonials[current].id}
              initial={
                shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <p className="text-[length:var(--text-h3)] font-medium text-text leading-[var(--leading-heading)] italic max-w-2xl">
                &ldquo;{testimonials[current].quote}&rdquo;
              </p>
              <footer className="mt-6">
                <cite className="not-italic">
                  <span className="block text-[length:var(--text-body-sm)] font-semibold text-text">
                    {testimonials[current].name}
                  </span>
                  <span className="block text-[length:var(--text-caption)] text-text-muted mt-1">
                    {testimonials[current].context}
                  </span>
                </cite>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Manual navigation controls */}
        <div
          className="mt-8 flex items-center justify-center gap-4"
          role="group"
          aria-label="Controles de testimonios"
        >
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            className="flex items-center justify-center w-11 h-11 rounded-full border border-border text-text-muted hover:text-brand hover:border-brand transition-colors duration-[var(--duration-fast)]"
            aria-label="Testimonio anterior"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2" role="tablist">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => goTo(i)}
                className={[
                  "w-2 h-2 rounded-full transition-all duration-[var(--duration-fast)]",
                  i === current
                    ? "bg-brand w-6"
                    : "bg-border hover:bg-text-subtle",
                ].join(" ")}
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonio ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(current + 1)}
            className="flex items-center justify-center w-11 h-11 rounded-full border border-border text-text-muted hover:text-brand hover:border-brand transition-colors duration-[var(--duration-fast)]"
            aria-label="Testimonio siguiente"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
