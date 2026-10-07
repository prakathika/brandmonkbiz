"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Instantiate Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential out
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    if (typeof window !== "undefined") {
      (window as unknown as Record<string, unknown>).lenis = lenis;
    }

    // If on homepage and in splash phase (where overflow is hidden), stop Lenis immediately
    if (typeof document !== "undefined" && document.body.style.overflow === "hidden") {
      lenis.stop();
    }

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    // Override Element.prototype.scrollIntoView to route via Lenis for smooth transitions
    const originalScrollIntoView = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = function (options) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(this as HTMLElement);
      } else {
        originalScrollIntoView.call(this, options);
      }
    };

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      lenisRef.current = null;
      Element.prototype.scrollIntoView = originalScrollIntoView;
      if (typeof window !== "undefined") {
        delete (window as unknown as Record<string, unknown>).lenis;
      }
    };
  }, []);

  return <>{children}</>;
}
