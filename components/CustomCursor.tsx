"use client";

import { useEffect, useState, useRef } from "react";

const TRAIL_COUNT = 4;
const TRAIL_LERPS = [0.45, 0.28, 0.18, 0.12, 0.06];
const TRAIL_OPACITIES = [1, 0.5, 0.32, 0.18, 0.08];
const TRAIL_SIZES = [14, 10, 8, 6, 4];
const GLITCH_RADIUS = 8;

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [visible, setVisible] = useState(false);
  const trailRefs = useRef(
    Array.from({ length: TRAIL_COUNT + 1 }, () => ({ x: -100, y: -100 }))
  );
  const glitchRefs = useRef(
    Array.from({ length: TRAIL_COUNT + 1 }, () => ({ x: 0, y: 0 }))
  );
  const targetGlitchRefs = useRef(
    Array.from({ length: TRAIL_COUNT + 1 }, () => ({ x: 0, y: 0 }))
  );
  const [, tick] = useState(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [visible]);

  useEffect(() => {
    let raf: number;
    const loop = () => {
      const trail = trailRefs.current;
      const glitch = glitchRefs.current;
      const targetGlitch = targetGlitchRefs.current;
      const target = { x: mousePos.x, y: mousePos.y };

      trail[0].x += (target.x - trail[0].x) * TRAIL_LERPS[0];
      trail[0].y += (target.y - trail[0].y) * TRAIL_LERPS[0];

      for (let i = 1; i <= TRAIL_COUNT; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * TRAIL_LERPS[i];
        trail[i].y += (trail[i - 1].y - trail[i].y) * TRAIL_LERPS[i];

        glitch[i].x += (targetGlitch[i].x - glitch[i].x) * 0.08;
        glitch[i].y += (targetGlitch[i].y - glitch[i].y) * 0.08;
      }

      tick((t) => t + 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mousePos]);

  useEffect(() => {
    const interval = setInterval(() => {
      const tg = targetGlitchRefs.current;
      for (let i = 1; i <= TRAIL_COUNT; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * GLITCH_RADIUS;
        tg[i].x = Math.cos(angle) * dist;
        tg[i].y = Math.sin(angle) * dist;
      }
    }, 180);
    return () => clearInterval(interval);
  }, []);

  const trail = trailRefs.current;
  const glitch = glitchRefs.current;

  return (
    <>
      <style>{`
        body, button, a, [role='button'], .cursor-pointer, label {
          cursor: none !important;
        }
        input, select, textarea {
          cursor: auto !important;
        }
      `}</style>

      {Array.from({ length: TRAIL_COUNT + 1 }).map((_, i) => {
        const left = i === 0 ? trail[i].x : trail[i].x + glitch[i].x;
        const top = i === 0 ? trail[i].y : trail[i].y + glitch[i].y;
        return (
          <div
            key={i}
            style={{
              position: "fixed",
              left,
              top,
              width: TRAIL_SIZES[i],
              height: TRAIL_SIZES[i],
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              backgroundColor: "white",
              opacity: visible ? TRAIL_OPACITIES[i] : 0,
              pointerEvents: "none",
              zIndex: 99999 - i,
              mixBlendMode: "difference",
              transition: "opacity 0.15s ease",
            }}
          />
        );
      })}
    </>
  );
}
