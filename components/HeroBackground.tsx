"use client";

import { motion } from "framer-motion";

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#0a0a0a]">
      {/* Business office background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Business background"
          className="h-full w-full object-cover opacity-60"
        />
      </div>

      {/* Lighter tinted overlay for text readability with subtle warm color */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/35 to-black/50" />
      <div className="absolute inset-0 bg-amber-900/10 mix-blend-overlay" />

      {/* Subtle cityscape / horizon silhouette effect at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[35vh] opacity-20">
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
          <path
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
            d="M0,220 L60,200 L120,210 L180,190 L240,200 L300,180 L360,195 L420,175 L480,185 L540,165 L600,175 L660,155 L720,170 L780,150 L840,160 L900,140 L960,155 L1020,135 L1080,145 L1140,125 L1200,140 L1260,120 L1320,130 L1380,110 L1440,120"
          />
          <path
            fill="none"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="1"
            d="M0,260 L80,240 L160,250 L240,230 L320,240 L400,220 L480,235 L560,215 L640,225 L720,205 L800,215 L880,195 L960,205 L1040,185 L1120,195 L1200,175 L1280,185 L1360,165 L1440,175"
          />
        </svg>
      </div>

      {/* Window pane grid effect */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="h-full w-full" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '120px 80px'
        }} />
      </div>

      {/* Subtle glow spots */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-white/[0.015] blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-white/[0.01] blur-[100px]" />

      {/* Floating particles — deterministic positions to avoid hydration mismatch */}
      {[
        { left: 12, top: 15, dur: 5, del: 0 },
        { left: 28, top: 32, dur: 6, del: 1 },
        { left: 45, top: 8, dur: 5.5, del: 2 },
        { left: 63, top: 45, dur: 7, del: 0.5 },
        { left: 78, top: 22, dur: 6.5, del: 1.5 },
        { left: 92, top: 55, dur: 5, del: 3 },
        { left: 18, top: 68, dur: 7.5, del: 2.5 },
        { left: 35, top: 78, dur: 6, del: 0.8 },
        { left: 52, top: 12, dur: 5.2, del: 1.2 },
        { left: 70, top: 35, dur: 6.8, del: 3.5 },
        { left: 88, top: 72, dur: 5.5, del: 2.2 },
        { left: 5, top: 42, dur: 7, del: 1.8 },
        { left: 25, top: 58, dur: 6.2, del: 0.3 },
        { left: 42, top: 85, dur: 5.8, del: 2.8 },
        { left: 58, top: 25, dur: 6.5, del: 3.2 },
        { left: 75, top: 48, dur: 5, del: 0.6 },
        { left: 95, top: 18, dur: 7.2, del: 1.6 },
        { left: 8, top: 82, dur: 6, del: 2.4 },
        { left: 33, top: 5, dur: 5.5, del: 0.9 },
        { left: 67, top: 62, dur: 6.8, del: 3.8 },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-[2px] h-[2px] rounded-full bg-white/20"
          style={{ left: `${p.left}%`, top: `${p.top}%` }}
          animate={{ y: [0, -20, 0], opacity: [0.1, 0.4, 0.1] }}
          transition={{ duration: p.dur, repeat: Infinity, delay: p.del, ease: "easeInOut" }}
        />
      ))}

      {/* Subtle horizontal light streak */}
      <div className="absolute top-[45%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute top-[55%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />
    </div>
  );
}
