"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Instantiate Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth exponential out
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    if (typeof window !== "undefined") {
      (window as any).lenis = lenis;
    }

    // If on homepage and in splash phase (where overflow is hidden), stop Lenis immediately
    if (pathname === "/" && typeof document !== "undefined") {
      if (document.body.style.overflow === "hidden") {
        lenis.stop();
      }
    }

    // Scroll snap behavior for the homepage sections
    let isSnapping = false;
    let snapTimeoutId: ReturnType<typeof setTimeout>;
    
    // Declare handlers outside block so they are accessible in cleanup
    let onTouchEndOrMouseUp: () => void = () => {};

    if (pathname === "/") {
      const sections = ["hero-section", "founder", "business", "gallery", "contact-form-section"];
      
      const snap = () => {
        if (isSnapping) return;

        const scrollY = window.scrollY;
        const viewportHeight = window.innerHeight;
        if (viewportHeight <= 0) return;

        const f = scrollY / viewportHeight;
        let targetIndex = Math.round(f);
        
        const threshold = 0.05; // 5% of screen height scrolled triggers snap to next/prev
        const fraction = f - Math.floor(f);
        const direction = lenis.direction;

        if (direction === 1) { // scrolling down
          if (fraction > threshold) {
            targetIndex = Math.floor(f) + 1;
          } else {
            targetIndex = Math.floor(f);
          }
        } else if (direction === -1) { // scrolling up
          if ((1 - fraction) > threshold) {
            targetIndex = Math.ceil(f) - 1;
          } else {
            targetIndex = Math.ceil(f);
          }
        }

        // Clamp to array bounds
        targetIndex = Math.max(0, Math.min(sections.length - 1, targetIndex));

        const targetEl = document.getElementById(sections[targetIndex]);
        if (targetEl) {
          const currentOffset = Math.abs(targetEl.getBoundingClientRect().top);
          // Snap to the target section if not already aligned
          if (currentOffset > 5) {
            isSnapping = true;
            lenis.scrollTo(targetEl, {
              duration: 0.95,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth ease-out
              onComplete: () => {
                setTimeout(() => {
                  isSnapping = false;
                }, 50);
              }
            });
          }
        }
      };

      const onScroll = (e: any) => {
        if (isSnapping) return;
        // Suppress snap behavior when About Us drawer is open
        if ((window as any).aboutDrawerOpen) return;
        
        // Reset timeout on every scroll movement
        clearTimeout(snapTimeoutId);
        
        // Queue a snap only if the scroll velocity is slowing down
        if (Math.abs(e.velocity) < 0.3) {
          snapTimeoutId = setTimeout(snap, 120);
        }
      };

      onTouchEndOrMouseUp = () => {
        if (isSnapping) return;
        if ((window as any).aboutDrawerOpen) return;
        // User released touch or mouse, snap quickly
        clearTimeout(snapTimeoutId);
        snapTimeoutId = setTimeout(snap, 80);
      };

      lenis.on("scroll", onScroll);
      window.addEventListener("touchend", onTouchEndOrMouseUp, { passive: true });
      window.addEventListener("mouseup", onTouchEndOrMouseUp, { passive: true });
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
        isSnapping = true;
        lenisRef.current.scrollTo(this as HTMLElement, {
          onComplete: () => {
            setTimeout(() => {
              isSnapping = false;
            }, 50);
          }
        });
      } else {
        originalScrollIntoView.call(this, options);
      }
    };

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      clearTimeout(snapTimeoutId);
      lenisRef.current = null;
      Element.prototype.scrollIntoView = originalScrollIntoView;
      if (typeof window !== "undefined") {
        delete (window as any).lenis;
        window.removeEventListener("touchend", onTouchEndOrMouseUp);
        window.removeEventListener("mouseup", onTouchEndOrMouseUp);
      }
    };
  }, [pathname]);

  return <>{children}</>;
}
