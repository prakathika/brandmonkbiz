"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type CursorMode = "dot" | "view" | "chat" | "hidden";

interface CustomCursorProps {
  mode?: CursorMode;
}

export default function CustomCursor({ mode = "dot" }: CustomCursorProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dotPos, setDotPos] = useState({ x: 0, y: 0 });
  const [ringPos, setRingPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isInputHovered, setIsInputHovered] = useState(false);

  // Track raw mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Dot: fast lerp (snappy)
  useEffect(() => {
    let rId: number;
    const tick = () => {
      setDotPos((prev) => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.2,
          y: prev.y + dy * 0.2,
        };
      });
      rId = requestAnimationFrame(tick);
    };
    rId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rId);
  }, [mousePos]);

  // Ring: slow lerp (trailing follower effect)
  useEffect(() => {
    let rId: number;
    const tick = () => {
      setRingPos((prev) => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        return {
          x: prev.x + dx * 0.08,
          y: prev.y + dy * 0.08,
        };
      });
      rId = requestAnimationFrame(tick);
    };
    rId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rId);
  }, [mousePos]);

  // Detect interactive / input hover
  useEffect(() => {
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [role='button'], .cursor-pointer")) setIsHovered(true);
      if (t.closest("input, select, textarea")) setIsInputHovered(true);
    };
    const out = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("a, button, [role='button'], .cursor-pointer")) setIsHovered(false);
      if (t.closest("input, select, textarea")) setIsInputHovered(false);
    };
    window.addEventListener("mouseover", over);
    window.addEventListener("mouseout", out);
    return () => {
      window.removeEventListener("mouseover", over);
      window.removeEventListener("mouseout", out);
    };
  }, []);

  if (mode === "hidden") return null;

  const isViewPill = mode === "view" && !isInputHovered;
  const isChatPill = mode === "chat" && !isInputHovered;

  return (
    <>
      <style>{`
        body, button, a, [role='button'], .cursor-pointer {
          cursor: none !important;
        }
        input, select, textarea {
          cursor: auto !important;
        }
      `}</style>

      {/* Trailing Ring (follower) */}
      {!isViewPill && !isChatPill && !isInputHovered && (
        <motion.div
          style={{
            position: "fixed",
            left: ringPos.x,
            top: ringPos.y,
            pointerEvents: "none",
            zIndex: 99998,
          }}
          animate={{
            width: isHovered ? 48 : 36,
            height: isHovered ? 48 : 36,
            x: isHovered ? -24 : -18,
            y: isHovered ? -24 : -18,
            opacity: isInputHovered ? 0 : isHovered ? 0.9 : 0.7,
            scale: 1,
          }}
          transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.5 }}
          className="fixed rounded-full border border-white/60 mix-blend-difference"
        />
      )}

      {/* Inner Dot */}
      {!isViewPill && !isChatPill && !isInputHovered && (
        <motion.div
          style={{
            position: "fixed",
            left: dotPos.x,
            top: dotPos.y,
            pointerEvents: "none",
            zIndex: 99999,
          }}
          animate={{
            width: isHovered ? 10 : 8,
            height: isHovered ? 10 : 8,
            x: isHovered ? -5 : -4,
            y: isHovered ? -5 : -4,
            opacity: 1,
            scale: 1,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 25, mass: 0.2 }}
          className="fixed rounded-full bg-white mix-blend-difference"
        />
      )}

      {/* Input hide state */}
      {isInputHovered && (
        <motion.div
          style={{
            position: "fixed",
            left: dotPos.x,
            top: dotPos.y,
            pointerEvents: "none",
            zIndex: 99999,
          }}
          animate={{ width: 8, height: 8, x: -4, y: -4, opacity: 0, scale: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 25, mass: 0.2 }}
          className="fixed rounded-full bg-white"
        />
      )}

      {/* VIEW Pill (gallery only) */}
      <AnimatePresence>
        {isViewPill && (
          <motion.div
            key="view-pill"
            style={{
              position: "fixed",
              left: dotPos.x,
              top: dotPos.y,
              pointerEvents: "none",
              zIndex: 99999,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 400, damping: 25, mass: 0.2 }}
            className="fixed flex items-center justify-center bg-white text-black rounded-[20px] shadow-2xl"
          >
            <span className="text-[10px] font-black tracking-widest uppercase flex items-center gap-1 whitespace-nowrap px-3">
              VIEW
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="3">
                <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CHAT Pill (footer CTA only) */}
      <AnimatePresence>
        {isChatPill && (
          <motion.div
            key="chat-pill"
            style={{
              position: "fixed",
              left: dotPos.x,
              top: dotPos.y,
              pointerEvents: "none",
              zIndex: 99999,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 400, damping: 25, mass: 0.2 }}
            className="fixed flex items-center justify-center bg-white text-black rounded-[22px] shadow-2xl"
          >
            <span className="text-[11px] font-black tracking-widest uppercase flex items-center gap-1.5 whitespace-nowrap px-3">
              LET'S CHAT
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 stroke-current fill-none" strokeWidth="3">
                <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
