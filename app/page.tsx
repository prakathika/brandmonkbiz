"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import DomeGallery, { ImageItem } from "@/components/DomeGallery";
import CustomCursor from "@/components/CustomCursor";
import FounderSection from "@/components/FounderSection";
import FutureCyclingWord from "@/components/FutureCyclingWord";
import AboutUsSection from "@/components/AboutUsSection";
import Aurora from "@/components/Aurora";
import HeroBackground from "@/components/HeroBackground";

const galleryImages: ImageItem[] = [
  { src: "/gallery/img  (1).webp", alt: "Brandmonk Academy students in digital marketing training session, Coimbatore" },
  { src: "/gallery/img  (2).webp", alt: "BrandMonk Group team at corporate event, Coimbatore" },
  { src: "/gallery/img  (3).webp", alt: "Zutail professional pet grooming at customer doorstep, South India" },
  { src: "/gallery/img  (4).webp", alt: "Brandmonk Academy graduation ceremony with digital marketing certificates" },
  { src: "/gallery/img  (5).webp", alt: "Zika Design luxury interior bedroom project, Coimbatore" },
  { src: "/gallery/img  (6).webp", alt: "BrandMonk hospitality consulting team at restaurant planning session" },
  { src: "/gallery/img  (7).webp", alt: "Arunkumar Visweswaran, Founder of BrandMonk Group, Coimbatore" },
  { src: "/gallery/img  (8).webp", alt: "Digital Learners Hub online education platform launch event" },
  { src: "/gallery/img  (9).webp", alt: "Zutail pet care branch opening with team, Madurai" },
  { src: "/gallery/img  (10).webp", alt: "Zika Design modular kitchen interior project, South India" },
  { src: "/gallery/img  (11).webp", alt: "Brandmonk Academy classroom with AI marketing tools, Coimbatore" },
  { src: "/gallery/img  (12).webp", alt: "Gradezze college admission guidance session with counselors" },
  { src: "/gallery/img  (13).webp", alt: "BrandMonk Group office interior at R.S. Puram, Coimbatore" },
  { src: "/gallery/img  (14).webp", alt: "Restaurant consulting kitchen design review with chefs" },
  { src: "/gallery/img  (15).webp", alt: "Zutail happy pet customer after doorstep grooming service" },
  { src: "/gallery/img  (16).webp", alt: "Brandmonk Academy student portfolio showcase event" },
  { src: "/gallery/img  (17).webp", alt: "Zika Design full home interior project living room, Coimbatore" },
  { src: "/gallery/img  (18).webp", alt: "BrandMonk Group team building workshop, Coimbatore" },
  { src: "/gallery/img  (19).webp", alt: "Digital Learners Hub students in multilingual online class" },
  { src: "/gallery/img  (20).webp", alt: "Brandmonk Consulting restaurant menu engineering session" },
  { src: "/gallery/img  (21).webp", alt: "Zutail pet groomer with happy dog client, South India" },
  { src: "/gallery/img  (22).webp", alt: "Gradezze students celebrating college admission success" },
  { src: "/gallery/img  (23).webp", alt: "Zika Design false ceiling work in residential project" },
  { src: "/gallery/img  (24).webp", alt: "Brandmonk Academy faculty conducting digital marketing workshop" },
  { src: "/gallery/img  (25).webp", alt: "BrandMonk Group brand launch event, Coimbatore" },
  { src: "/gallery/img  (26).webp", alt: "Restaurant consulting team at new restaurant opening" },
  { src: "/gallery/img  (27).webp", alt: "Zutail pet care donation drive for rescue shelters" },
  { src: "/gallery/img  (28).webp", alt: "Arunkumar Visweswaran speaking at business conference, Tamil Nadu" },
  { src: "/gallery/img  (29).webp", alt: "Zika Design bedroom interior with custom furnishings" },
  { src: "/gallery/img  (30).webp", alt: "Brandmonk Academy AI-integrated marketing lab, Coimbatore" },
  { src: "/gallery/img  (31).webp", alt: "BrandMonk Group diverse team meeting at headquarters" },
  { src: "/gallery/img  (32).webp", alt: "Digital Learners Hub certificate distribution ceremony" },
  { src: "/gallery/img  (33).webp", alt: "BrandMonk Group culture and workplace celebration, Coimbatore" }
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

  useEffect(() => {
    const html = document.documentElement;
    if (phase !== "homepage") {
      document.body.style.overflow = "hidden";
      html.classList.remove("snap-container");
    } else {
      document.body.style.overflow = "auto";
      html.classList.add("snap-container");
    }

    return () => {
      html.classList.remove("snap-container");
    };
  }, [phase]);

  const letters = "BRANDMONK.BIZ".split("");

  return (
    <div className="relative min-h-screen bg-[#0d0d0d] overflow-x-hidden font-sans text-white">
      {/* UNIFIED CUSTOM CURSOR */}
      <CustomCursor />

      {/* 1. HOMEPAGE CONTENT */}
      <Homepage 
        active={phase === "homepage"}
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

interface Brand {
  title: string;
  image: string;
  description: string;
}

interface BusinessCategory {
  id: string;
  name: string;
  image: string;
  description: string;
  brands: Brand[];
}

const businessCategories: BusinessCategory[] = [
  {
    id: "education",
    name: "Education",
    image: "https://content3.jdmagicbox.com/comp/coimbatore/k6/0422px422.x422.211227183034.e6k6/catalogue/brand-monk-academy-r-s-puram-coimbatore-digital-marketing-courses-v9heiodl11.jpg",
    description:
      "Building the future of learning in India. From agency-integrated digital marketing academies to multilingual EdTech platforms and college guidance systems.",
    brands: [
      {
        title: "Brandmonk Academy",
        image: "/images/BMA.png",
        description:
          "India's first agency-integrated digital marketing institute. Students don't study marketing — they practice it on real brands, real campaigns, and real outcomes from Day 1.",
      },
      {
        title: "Digital Learners Hub",
        image: "/images/DLH.png",
        description:
          "Skill-based courses in multiple Indian languages — making practical, employment-ready education accessible across Tier 2 and Tier 3 India.",
      },
      {
        title: "Gradezze",
        image: "/images/gradeze.png",
        description:
          "Expert counselors, transparent career pathway data, and a streamlined application process so every student walks into their future with confidence.",
      },
    ],
  },
  {
    id: "hospitality-fnb",
    name: "Hospitality & F&B",
    image: "/images/f-and-b.jpg",
    description:
      "End-to-end restaurant consulting and operational expertise for India's most challenging industry. From menu engineering to kitchen design and launch marketing.",
    brands: [
      {
        title: "Brandmonk Consulting",
        image: "/images/consult.png",
        description:
          "Founded in Bengaluru in 2017 — menu engineering, kitchen design, vendor supply chains and staff training for restaurants that actually work.",
      },
      {
        title: "Restaurant Consulting",
        image: "/images/RESTAURANT CONSULT.png",
        description:
          "End-to-end restaurant development — vendor sourcing, SOPs, staff recruitment, interior and kitchen design, menu engineering, branding, and launch marketing.",
      },
    ],
  },
  {
    id: "digital-innovation",
    name: "Digital Innovation",
    image: "/images/pet-care.jpg",
    description:
      "Innovative digital-first ventures redefining service delivery across South India. Technology-driven solutions built for real-world impact.",
    brands: [
      {
        title: "Zutail",
        image: "/images/ZUTAIL.png",
        description:
          "South India's most loved pet grooming brand — 85,000+ happy customers and doorstep care delivered with expertise and genuine love for animals.",
      },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate & Interiors",
    image: "/images/real-estate.jpg",
    description:
      "Premium residential and commercial interior design with custom, considered craftsmanship. Bedrooms, modular kitchens, false ceilings, and full-home projects.",
    brands: [
      {
        title: "Zika Design",
        image: "/images/ZIKA designs.png",
        description:
          "Premium interior design across South India — bedrooms, modular kitchens, false ceilings, and full-home projects. Always custom, always considered.",
      },
    ],
  },
  {
    id: "global-trading",
    name: "Global Trading",
    image: "https://content3.jdmagicbox.com/comp/coimbatore/k6/0422px422.x422.211227183034.e6k6/catalogue/brand-monk-academy-r-s-puram-coimbatore-digital-marketing-courses-v9heiodl11.jpg",
    description:
      "Strategic international trading connecting global supply chains with integrity. Specialized in diverse market commodities and cross-border operations.",
    brands: [
      {
        title: "Bocs",
        image: "/images/VT.png",
        description:
          "Bocs drives smart commodity trading with speed, transparency, and strategic market intelligence across borders.",
      },
      {
        title: "Zomibi",
        image: "/images/VT.png",
        description:
          "Zomibi connects buyers and sellers across international markets with reliable supply chain solutions and competitive pricing.",
      },
      {
        title: "Creamy",
        image: "/images/VT.png",
        description:
          "Creamy specializes in premium goods trading, delivering quality products and consistent value to global partners.",
      },
    ],
  },
];

interface HomepageProps {
  active: boolean;
}

// Typewriter effect component
function TypewriterLine({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowCursor(false), 600);
      }
    }, 55);
    return () => clearInterval(interval);
  }, [started, text]);

  return (
    <span className="text-white">
      {displayed}
      {showCursor && <span className="inline-block w-[3px] h-[1em] bg-white ml-0.5 align-middle animate-pulse" />}
    </span>
  );
}

// 3. HOME PAGE - HERO SECTION WITH CENTERED LOGO + INTEGRATED GALLERY SECTION + MULTI-PAGE BLOG WEBSITE
function Homepage({ active }: HomepageProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-section");
  const activeSectionRef = useRef("hero-section");
  const [aboutDrawerOpen, setAboutDrawerOpen] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const lastClosedTime = useRef(0);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  // Close mobile menu when leaving hero section
  useEffect(() => {
    if (activeSection !== "hero-section" && mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  }, [activeSection, mobileMenuOpen]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    if (!active) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const ids = ["hero-section", "founder", "business", "gallery", "contact-form-section", "contact-footer-section"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [active]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={active ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8, delay: 0.15 }}
      className={`w-full flex flex-col relative transition-colors duration-500 ${theme === "light" ? "bg-stone-100 text-black" : "bg-[#0d0d0d] text-white"}`}
    >
      {/* Fixed top navigation — only visible on hero */}
      <nav
        className={`fixed top-0 left-0 w-full z-40 px-6 py-4 md:px-10 flex items-center justify-center border-b transition-all duration-500 ${activeSection === "hero-section" ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-full pointer-events-none"} ${theme === "light" ? "bg-stone-100/80 border-black/10 text-black" : "bg-[#0d0d0d]/80 border-white/[0.05] text-white"} backdrop-blur-md`}
      >
        <div className="flex w-full items-center justify-center">
          {/* Desktop Navbar Links */}
          <div className="hidden md:flex items-center gap-6 text-[13px] font-black uppercase tracking-[0.22em]">
            <button type="button" onClick={() => document.getElementById("hero-section")?.scrollIntoView({ behavior: "smooth" })} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>Home</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <button type="button" onClick={() => setAboutDrawerOpen(true)} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>About Us</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <button type="button" onClick={() => document.getElementById("founder")?.scrollIntoView({ behavior: "smooth" })} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>The Founder</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <button type="button" onClick={() => document.getElementById("business")?.scrollIntoView({ behavior: "smooth" })} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>Business</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <button type="button" onClick={() => document.getElementById("contact-form-section")?.scrollIntoView({ behavior: "smooth" })} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>Contact</button>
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

      {/* SECTION 1: HERO WITH ORB/THREADS BACKGROUND */}
      <section
        id="hero-section"
        className="relative h-screen w-full overflow-hidden bg-black text-white select-none snap-section"
        onMouseEnter={() => setHeroHovered(true)}
        onMouseLeave={() => setHeroHovered(false)}
        onTouchStart={() => setHeroHovered(true)}
      >
        {/* Orb / Threads animated background */}
        <HeroBackground hovered={heroHovered} />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none" />

        {/* Hero content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 sm:px-12 md:px-16 lg:px-24 pointer-events-none">
          <div className="max-w-3xl text-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, ease: [0.32, 0.72, 0, 1], delay: 0.3 }}
              className="mb-5 inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-6 py-3 backdrop-blur-sm"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-white px-3 py-1 rounded-full border border-white/30">
                Not everyone gets here, You did.
              </p>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1], delay: 0.5 }}
              className="mb-5 font-sans font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-[1.05]"
            >
              Building Businesses That Outlive Trends
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
              className="mx-auto mb-3 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-white/80"
            >
              In a world obsessed with short-term growth, BrandMonk was built on a different belief: the most valuable businesses are those that endure.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1 }}
              className="mx-auto mb-3 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-white/80"
            >
              We are a business ecosystem that creates, scales, and supports ventures across education, consulting, technology, hospitality, design, and pet care. While our industries may differ, our philosophy remains constant — build with clarity, execute with discipline, and create with purpose.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.2 }}
              className="mx-auto mb-3 max-w-2xl text-sm sm:text-base font-medium leading-relaxed text-white/80"
            >
              For over a decade, we have transformed ideas into enterprises, opportunities into industries, and ambition into meaningful impact.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.4 }}
              className="mx-auto mb-8 max-w-2xl text-sm sm:text-base font-black leading-relaxed text-white"
            >
              Because the goal is not simply to build businesses. The goal is to build legacies.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-3 pointer-events-auto"
            >
              <button
                onClick={() => document.getElementById("business")?.scrollIntoView({ behavior: "smooth" })}
                className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white px-6 text-xs font-bold uppercase tracking-widest text-black transition-all hover:bg-white/90 hover:scale-105 cursor-pointer"
              >
                Explore Our Ventures
                <svg
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
              <button
                onClick={() => document.getElementById("contact-form-section")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/60 px-6 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black cursor-pointer"
              >
                Work With Us
              </button>
            </motion.div>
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

      <GalleryHomeSection theme={theme} />

      <ContactHomeSection />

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
              About Us
            </button>
            <a 
              href="#founder" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              The Founder
            </a>
            <a 
              href="#business" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-black uppercase tracking-widest hover:text-[#F5A800] transition-colors"
            >
              Business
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
}: {
  theme: "dark" | "light";
}) {
  return (
    <section
      id="gallery"
      className={`relative flex h-screen h-[100dvh] w-full flex-col items-center border-t border-white/[0.03] transition-colors duration-500 snap-section ${
        theme === "light" ? "bg-stone-100" : "bg-black"
      }`}
    >
      <div className="relative z-10 pb-2 pt-16 text-center shrink-0">
        <h2 className={`text-xl font-black uppercase tracking-[0.4em] md:text-2xl ${theme === "light" ? "text-black" : "text-white"}`}>
          Moments That Made Us
        </h2>
        <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
          From branch openings to graduation days. The BrandMonk story, in pictures.
        </p>
      </div>

      <div className="relative z-0 flex-1 w-full min-h-0">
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
        onClick={() => document.getElementById("contact-form-section")?.scrollIntoView({ behavior: "smooth" })}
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


function ContactHomeSection() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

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
    >
      {/* SCREEN 2: MULTI-FIELD CONTACT FORM */}
      <div id="contact-form-section" className="mx-auto max-w-7xl px-6 pt-6 pb-12 md:px-10 lg:px-16 h-screen h-[100dvh] flex flex-col justify-center snap-section overflow-y-auto no-scrollbar">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
          className="mb-12 shrink-0"
        >
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
            Get in Touch
          </p>
          <h2 className="font-sans text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl">
            Start a Conversation.
          </h2>
        </motion.div>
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
              className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2 md:gap-y-8"
            >
              <input placeholder="First name" aria-label="First name" value={form.firstName} onChange={(e) => handleChange("firstName", e.target.value)} className={inputClass} />
              <input placeholder="Last name" aria-label="Last name" value={form.lastName} onChange={(e) => handleChange("lastName", e.target.value)} className={inputClass} />
              <input placeholder="Company" aria-label="Company" value={form.company} onChange={(e) => handleChange("company", e.target.value)} className={inputClass} />
              <input placeholder="Title" aria-label="Title" value={form.title} onChange={(e) => handleChange("title", e.target.value)} className={inputClass} />
              <input type="tel" placeholder="Phone" aria-label="Phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className={inputClass} />
              <input type="email" placeholder="Email" aria-label="Email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass} />
              <input placeholder="Pincode" aria-label="Pincode" value={form.pincode} onChange={(e) => handleChange("pincode", e.target.value)} className={inputClass} />
              <div className="relative">
                {/* Trigger Row */}
                <button
                  type="button"
                  onClick={() => setIsAboutOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between border-b border-white/20 text-white text-xl md:text-2xl lg:text-3xl py-4 outline-none transition-colors text-left font-bold cursor-pointer"
                >
                  <span className={!form.about ? "text-neutral-500" : "text-white"}>
                    {form.about || "What would you like to build with us?"}
                  </span>
                  {/* Straight downward-pointing custom arrow ↓ */}
                  <svg
                    viewBox="0 0 24 24"
                    className={`h-5 w-5 stroke-current fill-none text-white transition-transform duration-300 ${isAboutOpen ? "rotate-180" : ""}`}
                    strokeWidth="2.5"
                  >
                    <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {/* Inline/Layered list exactly like image */}
                <AnimatePresence>
                  {isAboutOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                      className="overflow-hidden flex flex-col pt-2"
                    >
                      {["Restaurant Consulting", "Digital Marketing Training", "Interior Design", "Pet Care Inquiry", "Partnership", "General Enquiry", "Something Else"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            handleChange("about", option);
                            setIsAboutOpen(false);
                          }}
                          className={`w-full text-left py-3 text-xl md:text-2xl lg:text-3xl font-bold transition-colors cursor-pointer ${
                            form.about === option
                              ? "text-white"
                              : "text-neutral-500 hover:text-white"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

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
      <div id="contact-footer-section" className="snap-section h-screen h-[100dvh] flex flex-col justify-between bg-[#0d0d0d] pb-8 pt-6 px-6 md:px-10 lg:px-16 border-t border-white/10 w-full">
        <div className="mx-auto max-w-7xl w-full flex-grow flex flex-col justify-center py-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20 items-center">
            {/* Left: Cycling Word Banner */}
            <div>
              <h3 className="font-sans text-4xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                Let&apos;s{" "}
                <FutureCyclingWord
                  words={["design", "build", "create", "innovate", "transform"]}
                  color="#ffffff"
                />{" "}
                <br />
                new futures together.
              </h3>
            </div>

            {/* Right: Address & Contact */}
            <div className="flex flex-col justify-center space-y-6 text-xl text-neutral-300 md:text-2xl">
              <p className="leading-relaxed">
                BrandMonk Group
                <br />
                3rd Floor, Door No. 24, E. Venkatasamy Road
                <br />
                R.S. Puram, Coimbatore — 641002
                <br />
                Tamil Nadu, India
              </p>
              <p>
                <a href="mailto:hello@brandmonk.in" className="transition-colors hover:text-white">
                  hello@brandmonk.in
                </a>
              </p>
              <p>Mon–Sat · 9:00 AM – 6:00 PM IST</p>
            </div>
          </div>
        </div>

        <footer className="border-t border-white/10 pt-4 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              &copy; 2026 BrandMonk Group. All rights reserved. Proudly Made in India.
            </span>
            <button
              onClick={() => {
                document.getElementById("hero-section")?.scrollIntoView({ behavior: "smooth" });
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
  const [activeBrandIndex, setActiveBrandIndex] = useState(0);
  const [isFlowPaused, setIsFlowPaused] = useState(false);
  const [isSectionInView, setIsSectionInView] = useState(false);
  const activeCategory = businessCategories[activeIndex];
  const activeBrand = activeCategory.brands[activeBrandIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSectionInView(entry.isIntersecting);
      },
      { threshold: 0.45 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isSectionInView || isFlowPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % businessCategories.length);
      setActiveBrandIndex(0);
    }, 4200);

    return () => window.clearInterval(timer);
  }, [isFlowPaused, isSectionInView]);

  const handleCategoryClick = (index: number) => {
    setIsFlowPaused(true);
    setActiveIndex(index);
    setActiveBrandIndex(0);
  };

  const goToPreviousBrand = () => {
    setActiveBrandIndex((current) =>
      current === 0 ? activeCategory.brands.length - 1 : current - 1
    );
  };

  const goToNextBrand = () => {
    setActiveBrandIndex((current) =>
      (current + 1) % activeCategory.brands.length
    );
  };

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? businessCategories.length - 1 : current - 1
    );
    setActiveBrandIndex(0);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % businessCategories.length);
    setActiveBrandIndex(0);
  };

  return (
    <section
      ref={sectionRef}
      id="business"
      className="flex h-[100dvh] items-start bg-[#0b0b0b] px-6 pt-16 pb-16 text-white md:px-10 lg:px-16 snap-section"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[420px_1fr] items-start">
        {/* Left: Heading + Category Pills */}
        <aside className="flex flex-col justify-start">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="mb-10 font-sans text-5xl font-light tracking-tight text-white sm:text-6xl lg:text-6xl"
          >
            Business Areas
          </motion.h2>

          <motion.div
            className="flex flex-col items-start gap-2"
            onMouseEnter={() => setIsFlowPaused(true)}
            onMouseLeave={() => setIsFlowPaused(false)}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.05 },
              },
            }}
          >
            {businessCategories.map((cat, index) => (
              <motion.button
                key={cat.id}
                type="button"
                variants={{
                  hidden: { opacity: 0, x: -16 },
                  visible: { opacity: 1, x: 0 },
                }}
                transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
                onClick={() => handleCategoryClick(index)}
                className={`rounded-2xl px-10 py-5 text-lg transition-all duration-300 ${
                  activeIndex === index
                    ? "bg-white text-black font-semibold"
                    : "bg-white/[0.04] text-neutral-300 hover:bg-white/[0.10] hover:text-white border border-white/[0.06] font-medium"
                }`}
              >
                {cat.name}
              </motion.button>
            ))}
          </motion.div>
        </aside>

        {/* Right: Image Card with Overlay */}
        <div className="relative h-[75vh] overflow-hidden rounded-[20px] bg-neutral-900">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-0"
            >
              <img
                src={activeCategory.image}
                alt={activeCategory.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Bottom-left Overlay Card */}
          <div className="absolute inset-0 z-10 flex items-end p-6 md:p-8">
            <AnimatePresence mode="wait">
              {activeCategory.brands.length > 1 ? (
                <motion.div
                  key={`${activeCategory.id}-${activeBrandIndex}`}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                  className="max-w-[420px] rounded-2xl bg-white/[0.06] p-6 backdrop-blur-xl md:p-8"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {activeCategory.name}
                    </span>
                    <span className="text-[10px] font-bold text-neutral-400">
                      {activeBrandIndex + 1} / {activeCategory.brands.length}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={activeBrand.image}
                      alt={activeBrand.title}
                      className="h-16 w-auto object-contain"
                    />
                  </div>
                  <h3 className="font-sans text-2xl font-light leading-snug tracking-tight text-white sm:text-3xl">
                    {activeBrand.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200 md:text-[15px]">
                    {activeBrand.description}
                  </p>
                  <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-black transition-transform hover:scale-105">
                    MORE
                    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-current" strokeWidth="2.5">
                      <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                  className="max-w-[420px] rounded-2xl bg-white/[0.06] p-6 backdrop-blur-xl md:p-8"
                >
                  <h3 className="font-sans text-2xl font-light leading-snug tracking-tight text-white sm:text-3xl">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200 md:text-[15px]">
                    {activeCategory.description}
                  </p>
                  {activeCategory.brands.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {activeCategory.brands.map((b) => (
                        <span
                          key={b.title}
                          className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white"
                        >
                          {b.title}
                        </span>
                      ))}
                    </div>
                  )}
                  <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-black transition-transform hover:scale-105">
                    MORE
                    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-current" strokeWidth="2.5">
                      <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom-right Navigation Arrows */}
          <div className="absolute bottom-6 right-6 z-10 flex items-center gap-2 md:bottom-8 md:right-8">
            <button
              type="button"
              aria-label="Previous"
              onClick={() => {
                if (activeCategory.brands.length > 1) {
                  goToPreviousBrand();
                } else {
                  goToPrevious();
                }
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.5">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={() => {
                if (activeCategory.brands.length > 1) {
                  goToNextBrand();
                } else {
                  goToNext();
                }
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.5">
                <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
