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
    let isTreeScrolling = false;
    let snapTimeoutId: ReturnType<typeof setTimeout>;
    let treeScrollTimeoutId: ReturnType<typeof setTimeout>;

    // Declare handlers outside block so they are accessible in cleanup
    let onWheel: (e: WheelEvent) => void = () => {};
    let onTouchStart: (e: TouchEvent) => void = () => {};
    let onTouchEnd: (e: TouchEvent) => void = () => {};
    let onMouseUp: () => void = () => {};

    if (pathname === "/") {
      const sections = ["hero-section", "about", "business", "social", "philosophy", "founder", "gallery", "contact-form-section"];

      const slideTo = (index: number) => {
        const targetIndex = Math.max(0, Math.min(sections.length - 1, index));
        const targetEl = document.getElementById(sections[targetIndex]);
        if (!targetEl || isSnapping) return;

        isSnapping = true;
        const release = () => {
          // Keep blocking input briefly so trackpad momentum can't chain slides
          setTimeout(() => {
            isSnapping = false;
          }, 350);
        };
        lenis.scrollTo(targetEl, {
          duration: 0.95,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth ease-out
          onComplete: release,
        });
        // Safety: if the scroll is interrupted (e.g. Lenis stopped during the
        // splash), never leave isSnapping stuck or all wheel input dies.
        setTimeout(release, 1600);
      };

      // Nearest section index for the current scroll position
      const currentIndex = () => {
        const y = window.scrollY;
        let idx = 0;
        sections.forEach((id, i) => {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y + window.innerHeight * 0.4) idx = i;
        });
        return idx;
      };

      const slide = (dir: 1 | -1) => slideTo(currentIndex() + dir);

      // Fallback snap for keyboard / scrollbar drags
      const snap = () => {
        if (isSnapping) return;
        // Small screens scroll freely — sections may be taller than a slide
        if (window.innerWidth < 1024) return;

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
            const release = () => {
              setTimeout(() => {
                isSnapping = false;
              }, 350);
            };
            lenis.scrollTo(targetEl, {
              duration: 0.95,
              easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // smooth ease-out
              onComplete: release,
            });
            setTimeout(release, 1600);
          }
        }
      };

      const markTreeScroll = () => {
        isTreeScrolling = true;
        clearTimeout(treeScrollTimeoutId);
        treeScrollTimeoutId = setTimeout(() => { isTreeScrolling = false; }, 900);
      };

      // One wheel gesture = one complete slide transition
      onWheel = (e: WheelEvent) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest?.("[data-family-tree-canvas]")) {
          markTreeScroll();
          return;
        }
        if (target?.closest?.("[data-lenis-prevent]")) return; // inner scrollable areas handle themselves
        // Small screens scroll natively — sections may be taller than a slide
        if (window.innerWidth < 1024) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (isSnapping || Math.abs(e.deltaY) < 8) return;
        slide(e.deltaY > 0 ? 1 : -1);
      };

      // Touch swipe = one complete slide transition
      let touchStartY = 0;
      onTouchStart = (e: TouchEvent) => {
        const target = e.target as HTMLElement | null;
        if (target?.closest?.("[data-family-tree-canvas]")) {
          markTreeScroll();
          return;
        }
        touchStartY = e.touches[0].clientY;
      };
      onTouchEnd = (e: TouchEvent) => {
        // Below lg, sections can be taller than the viewport — let native
        // touch scrolling handle them instead of slide-snapping.
        if (window.innerWidth < 1024) return;
        const target = e.target as HTMLElement | null;
        if (target?.closest?.("[data-family-tree-canvas]")) {
          markTreeScroll();
          return;
        }
        if (target?.closest?.("[data-lenis-prevent]")) return;
        const deltaY = touchStartY - e.changedTouches[0].clientY;
        if (isSnapping || Math.abs(deltaY) < 40) return;
        slide(deltaY > 0 ? 1 : -1);
      };

      onMouseUp = () => {
        if (isSnapping || isTreeScrolling) return;
        // User released the scrollbar, snap to nearest
        clearTimeout(snapTimeoutId);
        snapTimeoutId = setTimeout(snap, 80);
      };

      const onScroll = (e: any) => {
        if (isSnapping) return;

        clearTimeout(snapTimeoutId);
        if (isTreeScrolling) {
          if (Math.abs(e.velocity) < 0.3) {
            clearTimeout(treeScrollTimeoutId);
            treeScrollTimeoutId = setTimeout(() => { isTreeScrolling = false; }, 350);
          }
          return;
        }

        // Queue a snap only if the scroll velocity is slowing down
        if (Math.abs(e.velocity) < 0.3) {
          snapTimeoutId = setTimeout(snap, 120);
        }
      };

      lenis.on("scroll", onScroll);
      window.addEventListener("wheel", onWheel, { passive: false, capture: true });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchend", onTouchEnd, { passive: true });
      window.addEventListener("mouseup", onMouseUp, { passive: true });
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
        const release = () => {
          setTimeout(() => {
            isSnapping = false;
          }, 50);
        };
        lenisRef.current.scrollTo(this as HTMLElement, {
          onComplete: release,
        });
        setTimeout(release, 1600);
      } else {
        originalScrollIntoView.call(this, options);
      }
    };

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
      clearTimeout(snapTimeoutId);
      clearTimeout(treeScrollTimeoutId);
      lenisRef.current = null;
      Element.prototype.scrollIntoView = originalScrollIntoView;
      if (typeof window !== "undefined") {
        delete (window as any).lenis;
        window.removeEventListener("wheel", onWheel, { capture: true } as EventListenerOptions);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchend", onTouchEnd);
        window.removeEventListener("mouseup", onMouseUp);
      }
    };
  }, [pathname]);

  return <>{children}</>;
}
