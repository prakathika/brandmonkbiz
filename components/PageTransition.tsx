"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitioning, setTransitioning] = useState(false);
  const displayChildrenPropsRef = useRef(pathname);

  useEffect(() => {
    if (pathname !== displayChildrenPropsRef.current) {
      setTransitioning(true);
      
      // Lock scroll while transitioning
      if (typeof window !== "undefined") {
        (window as any).lenis?.stop();
      }

      // Swap page content when curtain fully covers the viewport
      const swapTimer = setTimeout(() => {
        setDisplayChildren(children);
        displayChildrenPropsRef.current = pathname;
      }, 450);

      // Finish transition and unlock scroll
      const finishTimer = setTimeout(() => {
        setTransitioning(false);
        if (typeof window !== "undefined") {
          (window as any).lenis?.start();
        }
      }, 900);

      return () => {
        clearTimeout(swapTimer);
        clearTimeout(finishTimer);
      };
    } else {
      // In case children update but path remains same (e.g. dynamic page data hydration)
      setDisplayChildren(children);
    }
  }, [pathname, children]);

  return (
    <div className="relative w-full">
      {/* Page Content Fade In */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1], delay: 0.15 }}
      >
        {displayChildren}
      </motion.div>

      {/* Full-screen Curtain Wipe Transition */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: ["100%", "0%", "0%", "-100%"] }}
            exit={{ y: "-100%" }}
            transition={{
              times: [0, 0.45, 0.55, 1],
              duration: 0.9,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0a0a0a]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.95, 1, 1, 0.95] }}
              transition={{
                times: [0, 0.35, 0.65, 1],
                duration: 0.9,
                ease: "easeInOut",
              }}
              className="text-center font-sans text-xs font-black uppercase tracking-[0.4em] text-white"
            >
              BrandMonk Group
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
