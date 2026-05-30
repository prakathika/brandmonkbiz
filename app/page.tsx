"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import DomeGallery, { ImageItem } from "@/components/DomeGallery";
import CustomCursor, { CursorMode } from "@/components/CustomCursor";
import FounderSection from "@/components/FounderSection";
import FutureCyclingWord from "@/components/FutureCyclingWord";
import AboutUsSection from "@/components/AboutUsSection";

const galleryImages: ImageItem[] = [
  { src: "/gallery/img  (1).webp", alt: "Brandmonk Identity 1" },
  { src: "/gallery/img  (2).webp", alt: "Brandmonk Identity 2" },
  { src: "/gallery/img  (3).webp", alt: "Brandmonk Identity 3" },
  { src: "/gallery/img  (4).webp", alt: "Brandmonk Identity 4" },
  { src: "/gallery/img  (5).webp", alt: "Brandmonk Identity 5" },
  { src: "/gallery/img  (6).webp", alt: "Brandmonk Identity 6" },
  { src: "/gallery/img  (7).webp", alt: "Brandmonk Identity 7" },
  { src: "/gallery/img  (8).webp", alt: "Brandmonk Identity 8" },
  { src: "/gallery/img  (9).webp", alt: "Brandmonk Identity 9" },
  { src: "/gallery/img  (10).webp", alt: "Brandmonk Identity 10" },
  { src: "/gallery/img  (11).webp", alt: "Brandmonk Identity 11" },
  { src: "/gallery/img  (12).webp", alt: "Brandmonk Identity 12" },
  { src: "/gallery/img  (13).webp", alt: "Brandmonk Identity 13" },
  { src: "/gallery/img  (14).webp", alt: "Brandmonk Identity 14" },
  { src: "/gallery/img  (15).webp", alt: "Brandmonk Identity 15" },
  { src: "/gallery/img  (16).webp", alt: "Brandmonk Identity 16" },
  { src: "/gallery/img  (17).webp", alt: "Brandmonk Identity 17" },
  { src: "/gallery/img  (18).webp", alt: "Brandmonk Identity 18" },
  { src: "/gallery/img  (19).webp", alt: "Brandmonk Identity 19" },
  { src: "/gallery/img  (20).webp", alt: "Brandmonk Identity 20" },
  { src: "/gallery/img  (21).webp", alt: "Brandmonk Identity 21" },
  { src: "/gallery/img  (22).webp", alt: "Brandmonk Identity 22" },
  { src: "/gallery/img  (23).webp", alt: "Brandmonk Identity 23" },
  { src: "/gallery/img  (24).webp", alt: "Brandmonk Identity 24" },
  { src: "/gallery/img  (25).webp", alt: "Brandmonk Identity 25" },
  { src: "/gallery/img  (26).webp", alt: "Brandmonk Identity 26" },
  { src: "/gallery/img  (27).webp", alt: "Brandmonk Identity 27" },
  { src: "/gallery/img  (28).webp", alt: "Brandmonk Identity 28" },
  { src: "/gallery/img  (29).webp", alt: "Brandmonk Identity 29" },
  { src: "/gallery/img  (30).webp", alt: "Brandmonk Identity 30" },
  { src: "/gallery/img  (31).webp", alt: "Brandmonk Identity 31" },
  { src: "/gallery/img  (32).webp", alt: "Brandmonk Identity 32" },
  { src: "/gallery/img  (33).webp", alt: "Brandmonk Identity 33" }
];

const images = [
  { src: "/images/BMA.png", name: "BMA", category: "Brand Identity" },
  { src: "/images/DLH.png", name: "DLH", category: "Retail & Commerce" },
  { src: "/images/F%20and%20B.png", name: "F & B", category: "Food & Beverage" },
  { src: "/images/REAL%20ESTATE.png", name: "Real Estate", category: "Property Solutions" },
  { src: "/images/RESTAURANT%20CONSULT.png", name: "Restaurant Consult", category: "Hospitality" },
  { src: "/images/VT.png", name: "VT", category: "Technology Platform" },
  { src: "/images/ZIKA%20designs.png", name: "Zika Designs", category: "Creative Studio" },
  { src: "/images/ZUTAIL.png", name: "Zutail", category: "Fashion & Retail" },
  { src: "/images/consult.png", name: "Consulting", category: "Strategic Growth" },
  { src: "/images/gradeze.png", name: "Gradeze", category: "Education Platform" },
];

type Phase = "grid" | "recede" | "text" | "homepage";

const getCharData = (char: string) => {
  if (char === "M") return { width: "w-[0.95em]", viewBox: "0 0 95 100", x: "47.5" };
  if (char === "I") return { width: "w-[0.45em]", viewBox: "0 0 45 100", x: "22.5" };
  if (char === ".") return { width: "w-[0.35em]", viewBox: "0 0 35 100", x: "17.5" };
  return { width: "w-[0.8em]", viewBox: "0 0 80 100", x: "40" };
};

export default function Home() {
  const [phase, setPhase] = useState<Phase>("grid");
  const [cursorMode, setCursorMode] = useState<CursorMode>("dot");

  useEffect(() => {
    // 1. Grid phase: Holds slightly longer to read before recede
    const t1 = setTimeout(() => {
      setPhase("recede");
    }, 550);

    // 2. Recede phase: compress and blur in 150ms
    const t2 = setTimeout(() => {
      setPhase("text");
    }, 700);

    // 3. Text animation phase
    const t3 = setTimeout(() => {
      setPhase("homepage");
    }, 3500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const letters = "BRANDMONK.BIZ".split("");

  return (
    <div className={`relative h-screen bg-[#0d0d0d] overflow-x-hidden font-sans text-white ${phase === "homepage" ? "overflow-y-auto snap-y snap-mandatory scroll-smooth" : "overflow-y-hidden"}`}>
      {/* UNIFIED CUSTOM CURSOR */}
      <CustomCursor mode={phase === "homepage" ? cursorMode : "hidden"} />

      {/* 1. HOMEPAGE CONTENT */}
      <Homepage 
        active={phase === "homepage"} 
        setCursorMode={setCursorMode}
      />

      {/* 2. SPLASH OVERLAY SCREEN */}
      <AnimatePresence>
        {phase !== "homepage" && (
          <motion.div
            exit={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden pointer-events-none"
          >
            {/* Left Curtain */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 1.1, ease: [0.85, 0, 0.15, 1] }}
              className="absolute left-0 top-0 w-[50.5vw] h-full bg-[#0d0d0d] pointer-events-auto border-r border-white/[0.02]"
            />

            {/* Right Curtain */}
            <motion.div
              initial={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 1.1, ease: [0.85, 0, 0.15, 1] }}
              className="absolute right-0 top-0 w-[50.5vw] h-full bg-[#0d0d0d] pointer-events-auto border-l border-white/[0.02]"
            />

            {/* Splash Grid & Text Contents */}
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center justify-center w-full h-full pointer-events-none"
            >
              {/* Background Image Grid */}
              <motion.div
                animate={{
                  opacity: phase === "grid" ? 1 : phase === "recede" ? 0.2 : 0.04,
                  scale: phase === "grid" ? 1 : phase === "recede" ? 0.55 : 0.15,
                  filter:
                    phase === "grid"
                      ? "blur(0px)"
                      : phase === "recede"
                      ? "blur(8px)"
                      : "blur(16px)",
                }}
                transition={{ duration: 0.15, ease: [0.33, 0.5, 0.38, 0.5] }}
                className="w-[92vw] md:w-[82vw] max-w-6xl grid grid-cols-5 gap-[4px] aspect-[5/2]"
              >
                {images.map((img, index) => {
                  const isSecondRow = index >= 5;
                  const shouldFlip = index === 0 || isSecondRow;
                  const delay = index * 0.038;

                  return (
                    <motion.div
                      key={index}
                      initial={
                        shouldFlip
                          ? { opacity: 0, rotateY: 90 }
                          : { opacity: 0, y: 15 }
                      }
                      animate={
                        shouldFlip
                          ? { opacity: 1, rotateY: 0 }
                          : { opacity: 1, y: 0 }
                      }
                      transition={{
                        duration: shouldFlip ? 0.28 : 0.2,
                        delay: delay,
                        ease: [0.12, 0.50, 0.26, 0.50],
                      }}
                      style={{ perspective: 800, transformStyle: "preserve-3d" }}
                      className="relative overflow-hidden bg-neutral-900 border border-white/[0.04] aspect-square w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={img.src}
                        alt={img.name}
                        className="w-full h-full object-contain p-4 transition-all duration-300"
                      />
                      <div className="absolute inset-0 border border-white/[0.04] pointer-events-none" />
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Title Overlay */}
              {phase !== "grid" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  <div className="flex justify-center items-center select-none font-sans font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight max-w-full gap-[0.03em]">
                    {letters.map((char, index) => {
                      const { width, viewBox, x } = getCharData(char);
                      return (
                        <svg
                          key={index}
                          viewBox={viewBox}
                          className={`${width} h-[1.1em] overflow-visible`}
                        >
                          <motion.text
                            x={x}
                            y="50%"
                            dominantBaseline="central"
                            textAnchor="middle"
                            className="font-sans font-black select-none uppercase"
                            stroke="#ffffff"
                            strokeWidth="1.5"
                            initial={{
                              strokeDasharray: "300 300",
                              strokeDashoffset: 300,
                              fill: "rgba(255, 255, 255, 0)",
                            }}
                            animate={
                              phase === "text"
                                ? {
                                    strokeDashoffset: 0,
                                    fill: "rgba(255, 255, 255, 1)",
                                  }
                                : {
                                    strokeDashoffset: 300,
                                    fill: "rgba(255, 255, 255, 0)",
                                  }
                            }
                            transition={{
                              strokeDashoffset: {
                                duration: 0.6,
                                delay: index * 0.08,
                                ease: "easeOut",
                              },
                              fill: {
                                duration: 0.45,
                                delay: 0.6 + index * 0.08 + 0.15,
                                ease: "easeInOut",
                              },
                            }}
                            style={{
                              fontSize: "64px",
                              fontFamily: "var(--font-geist-sans), sans-serif",
                            }}
                          >
                            {char}
                          </motion.text>
                        </svg>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CyclingWord({ words, intervalMs = 2000, delayMs = 0, minWidth = "12ch", color = "#F5A800" }: { words: string[], intervalMs?: number, delayMs?: number, minWidth?: string, color?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    const startTimer = () => {
      interval = setInterval(() => {
        setIndex((prev) => (prev + 1) % words.length);
      }, intervalMs);
    };

    const timeout = setTimeout(startTimer, delayMs);

    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, [words.length, intervalMs, delayMs]);

  return (
    <span className="inline-block relative overflow-hidden align-bottom" style={{ height: "1.15em", minWidth }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="block font-black"
          style={{ color }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const heroGroup1 = ["brands", "tech", "healthcare", "real estate", "hospitality", "education", "arts"];
const heroGroup2 = ["people.", "investors.", "patients.", "dwellers.", "explorers.", "learners.", "patrons."];

const businessAreas = [
  {
    title: "Guiding Process & Plans",
    eyebrow: "Advisory",
    image: "/images/consult.png",
    description:
      "Structured business guidance for founders, teams, and operators who need sharper planning, positioning, and execution paths.",
  },
  {
    title: "Electronics & Infrastructure Systems",
    eyebrow: "Systems",
    image: "/images/VT.png",
    description:
      "Integrated technology and infrastructure support for modern business environments, operations, and connected experiences.",
  },
  {
    title: "Construction & Development",
    eyebrow: "Built Environment",
    image: "/images/REAL ESTATE.png",
    description:
      "Development-led solutions for real estate, construction planning, project branding, and business growth across built spaces.",
  },
  {
    title: "Holidays & Homestays",
    eyebrow: "Hospitality",
    image: "/images/RESTAURANT CONSULT.png",
    description:
      "Experience-first hospitality strategies for stays, destinations, and local brands that need trust, discovery, and repeat demand.",
  },
  {
    title: "Events & Hospitality",
    eyebrow: "Experiences",
    image: "/images/F and B.png",
    description:
      "Event, restaurant, and hospitality concepts shaped through operations, brand experience, launch strategy, and audience connection.",
  },
  {
    title: "Product Houses",
    eyebrow: "Commerce",
    image: "/images/ZUTAIL.png",
    description:
      "Product-led business systems for retail, fashion, digital commerce, and venture-backed brand portfolios.",
  },
  {
    title: "Corporate Goods & Media",
    eyebrow: "Brand Network",
    image: "/images/BMA.png",
    description:
      "Media, brand assets, and corporate communication systems designed to make business offerings clearer, sharper, and easier to scale.",
  },
];

interface HomepageProps {
  active: boolean;
  setCursorMode: (mode: CursorMode) => void;
}

// 3. HOME PAGE - HERO SECTION WITH CENTERED LOGO + INTEGRATED GALLERY SECTION + MULTI-PAGE BLOG WEBSITE
function Homepage({ active, setCursorMode }: HomepageProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aboutDrawerOpen, setAboutDrawerOpen] = useState(false);
  const lastClosedTime = useRef(0);


  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={active ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className={`w-full flex flex-col relative transition-colors duration-500 ${theme === "light" ? "bg-stone-100 text-black" : "bg-[#0d0d0d] text-white"}`}
    >
      {/* Fixed top navigation */}
      <nav 
        onMouseEnter={() => setCursorMode("dot")}
        onMouseLeave={() => setCursorMode("dot")}
        className={`fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-10 flex items-center justify-center border-b transition-colors duration-500 ${theme === "light" ? "bg-stone-100/80 border-black/10 text-black" : "bg-[#0d0d0d]/80 border-white/[0.05] text-white"} backdrop-blur-md`}
      >
        <div className="flex w-full items-center justify-center">
          {/* Desktop Navbar Links */}
          <div className="hidden md:flex items-center gap-6 text-[13px] font-black uppercase tracking-[0.22em]">
            <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>HOME</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <button type="button" onClick={() => setAboutDrawerOpen(true)} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>ABOUT</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <a href="#founder" className={`font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors`}>FOUNDER</a>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <a href="#business" className={`font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors`}>BUSINESS</a>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <a href="#gallery" className={`font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors`}>GALLERY</a>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <a href="#contact" className={`font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors`}>CONTACT</a>
          </div>

          {/* Mobile Menu Toggle + Waveform Bars */}
          <div 
            onClick={() => setMobileMenuOpen(true)}
            className="flex md:hidden items-center gap-3 cursor-pointer group"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 group-hover:text-white transition-colors">
              Menu
            </span>
            {/* Animated Waveform Icon (5 bars) */}
            <div className="flex items-center gap-[3px] h-3.5">
              {[0, 1, 2, 3, 4].map((bar) => (
                <motion.span
                  key={bar}
                  animate={{
                    scaleY: [0.35, 1, 0.35],
                  }}
                  transition={{
                    duration: 0.65 + bar * 0.12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`w-[2.5px] h-full origin-bottom rounded-full ${theme === "light" ? "bg-black" : "bg-white"}`}
                />
              ))}
            </div>
          </div>

          {/* Theme Pill Toggle */}
          <button 
            onClick={() => setTheme(prev => prev === "dark" ? "light" : "dark")}
            className={`absolute right-6 md:right-10 w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer border ${theme === "light" ? "bg-stone-200 border-black/10" : "bg-neutral-900 border-white/10"}`}
          >
            <motion.div 
              layout
              className={`w-[18px] h-[18px] rounded-full shadow-md ${theme === "light" ? "bg-black" : "bg-white"}`}
              animate={{ x: theme === "light" ? 22 : 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>
        </div>
      </nav>

      {/* SECTION 1: HERO CONTAINER */}
      <section className="h-screen w-full flex flex-col justify-between relative p-8 md:p-16 lg:p-24 select-none overflow-hidden bg-black text-white snap-start snap-always">
        {/* Background Soft Glow */}
        <div className="absolute inset-0 bg-black pointer-events-none" />

        {/* Top spacer */}
        <div />

        {/* Giant Headline */}
        <div className="relative z-10 max-w-7xl mx-auto w-full text-left py-12">
          <h1 className="font-sans font-black text-4xl sm:text-6xl md:text-7xl lg:text-[6.2vw] leading-[1.08] tracking-tight text-white break-words">
            <span className="inline-block md:whitespace-nowrap">
              Connecting <CyclingWord words={heroGroup1} intervalMs={2000} delayMs={0} minWidth="12ch" color="#ffffff" />
            </span> <br />
            <span className="inline-block md:whitespace-nowrap">
              with <CyclingWord words={heroGroup2} intervalMs={2000} delayMs={400} minWidth="10ch" color="#ffffff" />
            </span>
          </h1>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8 pt-8 border-t border-white/10">
          <div className="max-w-xl">
            <button
              onClick={() => setAboutDrawerOpen(true)}
              className="group flex items-center gap-4 cursor-pointer text-left bg-transparent border-0 p-0 focus:outline-none"
            >
              <span className="text-white text-base sm:text-lg font-bold tracking-wide transition-colors group-hover:text-[#F5A800]">
                About Us
              </span>
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 flex items-center justify-center text-white transition-all duration-300 group-hover:border-[#F5A800] group-hover:bg-[#F5A800]/10">
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 stroke-current fill-none transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth="2.5"
                >
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </section>

      <AboutUsSection
        isDrawerOpen={aboutDrawerOpen}
        onDrawerClose={() => {
          setAboutDrawerOpen(false);
          lastClosedTime.current = Date.now();
        }}
      />

      <FounderSection />

      <BusinessHomeSection />

      <GalleryHomeSection theme={theme} setCursorMode={setCursorMode} />

      <ContactHomeSection setCursorMode={setCursorMode} />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-0 z-50 flex flex-col justify-center items-center gap-8 ${theme === "light" ? "bg-stone-100 text-black" : "bg-[#0d0d0d] text-white"}`}
          >
            {/* Close button top right */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className={`absolute top-6 right-6 p-2 cursor-pointer ${theme === "light" ? "text-neutral-500 hover:text-black" : "text-neutral-400 hover:text-white"}`}
            >
              <svg viewBox="0 0 24 24" className="w-8 h-8 fill-none stroke-current" strokeWidth="2">
                <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {/* Links */}
            <Link 
              href="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setAboutDrawerOpen(true);
              }}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              About
            </button>
            <a 
              href="#founder" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              Founder
            </a>
            <a 
              href="#business" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              Business
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              Gallery
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              Contact
            </a>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}

function GalleryHomeSection({
  theme,
  setCursorMode,
}: {
  theme: "dark" | "light";
  setCursorMode: (mode: CursorMode) => void;
}) {
  return (
    <section
      id="gallery"
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden border-t border-white/[0.03] transition-colors duration-500 snap-start snap-always ${
        theme === "light" ? "bg-stone-100" : "bg-black"
      }`}
      onMouseEnter={() => setCursorMode("view")}
      onMouseLeave={() => setCursorMode("dot")}
    >
      <div className="relative z-10 pb-4 pt-20 text-center">
        <h2 className={`text-xl font-black uppercase tracking-[0.4em] md:text-2xl ${theme === "light" ? "text-black" : "text-white"}`}>
          Brandmonk Showcase
        </h2>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Drag to Rotate Dome | Click to Reveal Color
        </p>
      </div>

      <div className="relative z-0 h-[75vh] w-full md:h-[80vh]">
        <DomeGallery
          images={galleryImages}
          fit={0.6}
          minRadius={600}
          maxRadius={1300}
          imageBorderRadius="12px"
          openedImageBorderRadius="24px"
          grayscale={true}
          overlayBlurColor={theme === "light" ? "#f5f5f4" : "#000000"}
          openedImageWidth="350px"
          openedImageHeight="350px"
        />
      </div>

      <button
        onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 animate-bounce cursor-pointer flex-col items-center gap-1.5 text-neutral-500 transition duration-300 hover:text-white"
      >
        <span className="text-[8px] font-bold uppercase tracking-[0.25em]">Contact</span>
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.5">
          <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </section>
  );
}


function ContactHomeSection({ setCursorMode }: { setCursorMode: (mode: CursorMode) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setEmailSubmitted(true);
      window.setTimeout(() => {
        setEmailSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    company: "",
    title: "",
    phone: "",
    email: "",
    pincode: "",
    about: "",
  });

  const inputClass =
    "w-full bg-transparent border-b border-white/20 focus:border-white/60 text-white text-xl md:text-2xl lg:text-3xl py-4 outline-none transition-colors placeholder:text-neutral-500 placeholder:font-bold placeholder:tracking-tight font-medium";

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.company || !form.email) return;

    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setForm({
        firstName: "",
        lastName: "",
        company: "",
        title: "",
        phone: "",
        email: "",
        pincode: "",
        about: "",
      });
    }, 2500);
  };

  return (
    <section
      id="contact"
      className="bg-[#0d0d0d] text-white"
      onMouseEnter={() => setCursorMode("chat")}
      onMouseLeave={() => setCursorMode("dot")}
    >
      {/* SCREEN 1: HERO BANNER */}
      <div className="bg-black px-6 py-24 text-white md:px-10 md:py-32 lg:px-16 h-screen flex flex-col justify-center relative overflow-hidden border-b border-white/[0.05] snap-start snap-always">
        <div className="mx-auto flex w-full max-w-7xl flex-col justify-center gap-12">
          <h2 className="font-sans text-[8vw] sm:text-[9vw] lg:text-[10vw] font-black leading-[0.95] tracking-tight text-white uppercase select-none flex flex-col">
            <span className="flex items-center gap-4 sm:gap-6 flex-wrap">
              <span>Let&apos;s</span>
              <button
                type="button"
                onClick={() => {
                  document.getElementById("contact-form-section")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-1.5 bg-white hover:bg-neutral-200 text-black text-[11px] sm:text-[13px] md:text-[15px] font-black px-4 py-1.5 sm:px-5 sm:py-2.5 rounded-full uppercase tracking-[0.18em] transition-colors duration-200 cursor-pointer shadow-md select-none h-fit"
              >
                Let&apos;s Chat &rarr;
              </button>
            </span>
            <span>
              <FutureCyclingWord color="#ffffff" />
            </span>
            <span>
              new futures together.
            </span>
          </h2>
          
          {/* Email rounded pill form */}
          <div className="max-w-2xl">
            <form onSubmit={handleEmailSubmit} className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={emailSubmitted ? "✓ You're in!" : "Send cool stuff to my inbox"}
                className="w-full h-16 rounded-full border border-white/10 focus:border-white/35 bg-[#121212]/40 backdrop-blur px-8 text-sm tracking-wider text-white placeholder-neutral-500 focus:outline-none transition duration-300 pr-20 cursor-text"
              />
              <button
                type="submit"
                className="absolute right-2.5 w-11 h-11 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 hover:scale-105 cursor-pointer border-0"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2.5">
                  <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* SCREEN 2: MULTI-FIELD CONTACT FORM */}
      <div id="contact-form-section" className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-16 scroll-mt-24 min-h-screen flex flex-col justify-center snap-start snap-always">
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-12"
            >
              <h3 className="text-3xl font-black text-white">Message sent successfully!</h3>
              <p className="mt-3 text-base text-neutral-400">We&apos;ll get back to you as soon as possible.</p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2 md:gap-y-10"
            >
              <input required placeholder="First name*" aria-label="First name" value={form.firstName} onChange={(e) => handleChange("firstName", e.target.value)} className={inputClass} />
              <input required placeholder="Last name*" aria-label="Last name" value={form.lastName} onChange={(e) => handleChange("lastName", e.target.value)} className={inputClass} />
              <input required placeholder="Company*" aria-label="Company" value={form.company} onChange={(e) => handleChange("company", e.target.value)} className={inputClass} />
              <input placeholder="Title" aria-label="Title" value={form.title} onChange={(e) => handleChange("title", e.target.value)} className={inputClass} />
              <input type="tel" placeholder="Phone" aria-label="Phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className={inputClass} />
              <input required type="email" placeholder="Email*" aria-label="Email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass} />
              <input required placeholder="Pincode*" aria-label="Pincode" value={form.pincode} onChange={(e) => handleChange("pincode", e.target.value)} className={inputClass} />
              <select
                value={form.about}
                onChange={(e) => handleChange("about", e.target.value)}
                aria-label="I'd like to chat about"
                className={`${inputClass} cursor-pointer appearance-none pr-8 ${!form.about ? "font-bold text-neutral-500" : ""}`}
              >
                <option value="" disabled className="bg-[#0d0d0d] text-neutral-500">
                  I&apos;d like to chat about
                </option>
                <option value="Brand Identity" className="bg-[#0d0d0d] text-white">Brand Identity</option>
                <option value="Digital Experience" className="bg-[#0d0d0d] text-white">Digital Experience</option>
                <option value="Marketing Strategy" className="bg-[#0d0d0d] text-white">Marketing Strategy</option>
                <option value="Web Development" className="bg-[#0d0d0d] text-white">Web Development</option>
                <option value="Other" className="bg-[#0d0d0d] text-white">Other</option>
              </select>

              <div className="pt-4 md:col-span-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                >
                  Let&apos;s Chat
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current transition-transform duration-300 group-hover:translate-x-1" strokeWidth="2.5">
                    <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* SCREEN 3: CONTACT INFO & FOOTER */}
      <div className="h-screen flex flex-col justify-between snap-start snap-always bg-[#0d0d0d] pt-24 pb-8">
        <div className="h-px w-full bg-white/10" />

        <div className="mx-auto max-w-7xl w-full px-6 md:px-10 lg:px-16 flex-grow flex flex-col justify-center">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
            <h2 className="font-sans text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Get in touch <span className="text-white">with our team</span>
            </h2>

            <div className="flex flex-col justify-end space-y-6 text-lg text-neutral-300 md:text-xl">
              <p className="leading-relaxed">
                3rd Floor, Door, 24,
                <br />
                E Venkatasamy Rd, R.S. Puram,
                <br />
                Coimbatore, Tamil Nadu 641002
              </p>
              <p>
                <a href="mailto:hello@brandmonk.in" className="transition-colors hover:text-white">
                  hello@brandmonk.in
                </a>
              </p>
              <p>+91 XXXXX XXXXX</p>
            </div>
          </div>
        </div>

        <footer className="border-t border-white/10 px-6 pt-4 md:px-10 lg:px-16 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              &copy; {new Date().getFullYear()} Brandmonk Agency. All rights reserved.
            </span>
            <button
              onClick={() => {
                const scrollContainer = document.querySelector(".snap-y");
                if (scrollContainer) {
                  scrollContainer.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="bg-transparent border-0 p-0 text-xs font-semibold uppercase tracking-widest text-neutral-500 transition-colors hover:text-white cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}

function BusinessHomeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const activeArea = businessAreas[activeIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || visibleCount > 0) return;

        businessAreas.forEach((_, index) => {
          window.setTimeout(() => {
            setVisibleCount((count) => Math.max(count, index + 1));
          }, 160 * index);
        });

        observer.disconnect();
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, [visibleCount]);

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? businessAreas.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % businessAreas.length);
  };

  return (
    <section
      ref={sectionRef}
      id="business"
      className="flex min-h-screen items-center bg-[#0b0b0b] px-6 py-24 text-white md:px-10 lg:px-16 snap-start snap-always"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[320px_1fr]">
        <aside className="flex flex-col justify-center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="mb-5 text-sm font-semibold tracking-normal text-neutral-400"
          >
            Business Areas
          </motion.p>

          <div className="space-y-2">
            {businessAreas.map((area, index) => (
              <motion.button
                key={area.title}
                type="button"
                initial={{ opacity: 0, x: -18 }}
                animate={index < visibleCount ? { opacity: 1, x: 0 } : { opacity: 0, x: -18 }}
                transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
                onClick={() => setActiveIndex(index)}
                className={`group flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition-all duration-300 ${
                  activeIndex === index
                    ? "border-white/25 bg-white text-black"
                    : "border-white/[0.07] bg-white/[0.03] text-neutral-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                <span className="text-sm font-black leading-tight tracking-tight">{area.title}</span>
                <span className="text-[10px] font-black opacity-50">{String(index + 1).padStart(2, "0")}</span>
              </motion.button>
            ))}
          </div>
        </aside>

        <section className="relative min-h-[560px] overflow-hidden rounded-lg border border-white/[0.08] bg-[#151515] shadow-2xl shadow-black/60">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArea.title}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-0"
            >
              <img
                src={activeArea.image}
                alt={activeArea.title}
                className="h-full w-full object-cover opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/65 to-black/5" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 flex min-h-[560px] flex-col justify-between p-6 md:p-10">
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-semibold tracking-normal text-neutral-400">{activeArea.eyebrow}</p>
              <p className="text-xs font-semibold tracking-normal text-neutral-500">
                {String(activeIndex + 1).padStart(2, "0")} / {String(businessAreas.length).padStart(2, "0")}
              </p>
            </div>

            <div className="max-w-xl">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeArea.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.42, ease: [0.32, 0.72, 0, 1] }}
                >
                  <h2 className="font-sans text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl">
                    {activeArea.title}
                  </h2>
                  <p className="mt-6 max-w-md text-sm font-medium leading-relaxed text-neutral-300 md:text-base">
                    {activeArea.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <button className="mt-8 rounded-full bg-white px-6 py-3 text-xs font-black uppercase tracking-[0.18em] text-black transition-transform hover:scale-105">
                More
              </button>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                aria-label="Previous business area"
                onClick={goToPrevious}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-black transition-colors hover:bg-neutral-200"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2.5">
                  <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Next business area"
                onClick={goToNext}
                className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-black transition-colors hover:bg-neutral-200"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2.5">
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}
