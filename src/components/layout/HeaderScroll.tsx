"use client";

import { useState, useEffect } from "react";

/**
 * Client-side wrapper that detects scroll position
 * and applies sticky header background styles.
 */
export default function HeaderScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 right-0 z-50",
        "transition-[background-color,backdrop-filter] duration-[var(--duration-normal)]",
        scrolled
          ? "bg-[rgba(10,10,10,0.85)] backdrop-blur-[12px]"
          : "bg-transparent",
      ].join(" ")}
    >
      {children}
    </header>
  );
}
