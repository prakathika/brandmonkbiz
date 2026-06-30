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

// Animated counter — counts up when in view, resets when out of view
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView.current) {
          inView.current = true;
          setCount(0);
          const duration = 1500;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        } else if (!entry.isIntersecting) {
          inView.current = false;
          setCount(0);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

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
      if (typeof window !== "undefined") {
        (window as any).lenis?.stop();
      }
    } else {
      document.body.style.overflow = "auto";
      html.classList.add("snap-container");
      if (typeof window !== "undefined") {
        (window as any).lenis?.start();
      }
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
                      className="relative overflow-hidden bg-white border border-black/[0.05] aspect-square w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={img.src}
                        alt={img.name}
                        className="w-full h-full object-contain p-4 transition-all duration-300"
                      />
                      <div className="absolute inset-0 border border-black/[0.05] pointer-events-none" />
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
  bgImage?: string;
  description: string;
  link?: string;
  linkLabel?: string;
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
    image: "/images/bma-academy-bg.jpg",
    description:
      "Building the future of learning in India. From agency-integrated digital marketing academies to multilingual EdTech platforms and college guidance systems.",
    brands: [
      {
        title: "Brandmonk Academy",
        image: "/images/BMA.png",
        bgImage: "/images/bg_bma_academy.png",
        description:
          "India's pioneering agency-integrated digital marketing & creative skills institute. Students learn by working on live client projects from Day 1 — mastering SEO, ads, design, AI tools, video editing, and more. Real skills. Real outcomes. 100% placement focus.",
        link: "https://brandmonkacademy.com/",
        linkLabel: "Learn More about the Academy",
      },
      {
        title: "Digital Learners Hub",
        image: "/images/DLH.png",
        bgImage: "/images/bg_dlh.jpg",
        description:
          "India's multilingual EdTech platform delivering practical, job-ready courses in the language you think in. From digital skills to career development, we make quality education accessible across Tier 2 and Tier 3 India — so every learner can compete, regardless of background.",
        link: "https://digitallearnershub.com/",
        linkLabel: "Explore the Hub",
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
        bgImage: "/images/bg_brandmonk_consulting.jpg",
        description:
          "Full-service digital marketing and brand growth partner. We combine data-driven strategies with deep human insights to deliver ROI-focused results for ambitious businesses.",
        link: "https://brandmonkconsulting.com/",
        linkLabel: "Explore Consulting Services",
      },
      {
        title: "Restaurant Consulting",
        image: "/images/RESTAURANT CONSULT.png",
        bgImage: "/images/bg_restaurant_consult.jpg",
        description:
          "End-to-end restaurant development — vendor sourcing, SOPs, staff recruitment, interior and kitchen design, menu engineering, branding, and launch marketing.",
        link: "https://restaurantconsulting.in/",
        linkLabel: "Consult With Our Experts",
      },
      {
        title: "Bocs",
        image: "/images/BOCS.png",
        bgImage: "/images/bg_bocs_pizza.png",
        description:
          "A distinctive F&B concept built on bold flavors and memorable dining experiences. Every dish tells a story, every visit leaves an impression.",
        linkLabel: "View Menu & Details",
      },
      {
        title: "Creamy Crush",
        image: "/images/Creamy.png",
        bgImage: "/images/bg_creamy_crush.png",
        description:
          "A premium dessert and ice cream brand that turns simple moments into delightful memories. Crafted with the finest ingredients and served with love.",
        linkLabel: "Explore Creamy Crush",
      },
    ],
  },
  {
    id: "pet-care",
    name: "Pet Care",
    image: "/images/pet-care.jpg",
    description:
      "Innovative digital-first ventures redefining service delivery across South India. Technology-driven solutions built for real-world impact.",
    brands: [
      {
        title: "BrandMonk Pet Care",
        image: "/images/ZUTAIL.png",
        bgImage: "/images/bg_pet_care.png",
        description:
          "Premium, compassionate solutions for pet owners — because every family member deserves the best. Ready to build something meaningful?",
        link: "https://zutail.com/",
        linkLabel: "Explore Collaboration Opportunities",
      },
      {
        title: "Zutail",
        image: "/images/ZUTAIL.png",
        bgImage: "/images/bg_pet_care.png",
        description:
          "South India's most loved pet grooming brand — 85,000+ happy customers and doorstep care delivered with expertise and genuine love for animals.",
        link: "https://zutail.com/",
        linkLabel: "Book Doorstep Grooming",
      },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate & Interiors",
    image: "/images/real-estate.jpg",
    description:
      "Premium residential and commercial real estate development alongside custom interior design and craftsmanship. Building and styling homes of distinction.",
    brands: [
      {
        title: "Real Estate Development",
        image: "/images/REAL ESTATE.png",
        bgImage: "/images/bg_real_estate.png",
        description:
          "Strategic residential and commercial real estate acquisition and development, crafting state-of-the-art living spaces and premium business hubs.",
        linkLabel: "Explore Properties",
      },
      {
        title: "Zika Design",
        image: "/images/ZIKA designs.png",
        bgImage: "/images/zika-bg.jpg",
        description:
          "Premium interior design across South India — bedrooms, modular kitchens, false ceilings, and full-home projects. Always custom, always considered.",
        link: "https://zikadesigns.com/",
        linkLabel: "Explore Interior Work",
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
        title: "Vision Traders",
        image: "/images/VT.png",
        bgImage: "/images/bg_vision_traders.png",
        description:
          "Vision Traders is a prominent name involved in the business of trading and wholesaling of quality tested products. We commenced as a sole proprietorship entity.",
        link: "https://thevisiontraders.com/",
        linkLabel: "Explore Vision Traders",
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
  const lastClosedTime = useRef(0);
  const aboutDrawerOpenRef = useRef(false);
  const drawerOpenedFromRef = useRef<string>("");
  const isTransitioningRef = useRef(false);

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

    const ids = ["hero-section", "founder", "business", "gallery", "contact-form-section"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [active]);

  // Sync drawer open state to ref and global flag for LenisProvider
  useEffect(() => {
    aboutDrawerOpenRef.current = aboutDrawerOpen;
    (window as any).aboutDrawerOpen = aboutDrawerOpen;
  }, [aboutDrawerOpen]);

  // Stop/start Lenis when drawer opens/closes
  useEffect(() => {
    if (aboutDrawerOpen) {
      (window as any).lenis?.stop();
    } else if (active) {
      (window as any).lenis?.start();
    }
  }, [aboutDrawerOpen, active]);

  // Intercept scroll on hero to open About Us drawer, and close at drawer boundaries
  useEffect(() => {
    if (!active) return;

    const handleWheel = (e: WheelEvent) => {
      const onHero = activeSectionRef.current === "hero-section";
      const drawerOpen = aboutDrawerOpenRef.current;

      // Scroll down from hero → open drawer (with cooldown after manual close)
      if (onHero && !drawerOpen && e.deltaY > 0 && !isTransitioningRef.current) {
        if (Date.now() - lastClosedTime.current < 800) return;
        e.preventDefault();
        e.stopImmediatePropagation();
        isTransitioningRef.current = true;
        drawerOpenedFromRef.current = "hero-section";
        setAboutDrawerOpen(true);
        setTimeout(() => { isTransitioningRef.current = false; }, 700);
        return;
      }

      // Drawer is open — let the drawer content scroll freely; do not close on boundaries
      if (drawerOpen) {
        const drawerContent = document.querySelector('.about-drawer-content') as HTMLElement | null;
        if (!drawerContent) return;

        // Always stop Lenis from processing
        e.preventDefault();
        e.stopImmediatePropagation();

        // Manually scroll the drawer content
        drawerContent.scrollTop += e.deltaY;
      }
    };

    // Touch support for mobile
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 50) return;

      const onHero = activeSectionRef.current === "hero-section";
      const drawerOpen = aboutDrawerOpenRef.current;

      if (onHero && !drawerOpen && deltaY > 0 && !isTransitioningRef.current) {
        if (Date.now() - lastClosedTime.current < 800) return;
        isTransitioningRef.current = true;
        drawerOpenedFromRef.current = "hero-section";
        setAboutDrawerOpen(true);
        setTimeout(() => { isTransitioningRef.current = false; }, 700);
        return;
      }

      // Drawer is open — let native touch scrolling handle the drawer content; do not close on boundaries
    };

    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", handleWheel, { capture: true } as EventListenerOptions);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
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
        <div className="flex w-full items-center justify-center relative">
          {/* Desktop Navbar Links */}
          <div className="hidden md:flex items-center gap-6 text-[13px] font-black uppercase tracking-[0.22em]">
            <button type="button" onClick={() => document.getElementById("hero-section")?.scrollIntoView({ behavior: "smooth" })} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>Home</button>
            <span className={theme === "light" ? "text-black/15" : "text-white/15"}>|</span>
            <button type="button" onClick={() => { drawerOpenedFromRef.current = activeSectionRef.current; setAboutDrawerOpen(true); }} className={`bg-transparent p-0 font-sans text-[13px] font-black uppercase tracking-[0.22em] ${theme === "light" ? "text-neutral-600 hover:text-black" : "text-neutral-400 hover:text-white"} transition-colors cursor-pointer`}>About Us</button>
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

      {/* SECTION 1: HERO WITH PROFESSIONAL DARK BACKGROUND */}
      <section
        id="hero-section"
        className="relative h-screen w-full overflow-hidden bg-black text-white select-none snap-section"
      >
        {/* Professional dark corporate background */}
        <HeroBackground />

        {/* Light overlay — background image already darkened */}
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        {/* Hero content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 sm:px-12 md:px-16 lg:px-24 pointer-events-none">
          <div className="max-w-3xl text-center">
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1], delay: 0.5 }}
              className="mb-2 font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-[1.05]"
            >
              BrandMonk Group
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.2, ease: [0.32, 0.72, 0, 1], delay: 0.6 }}
              className="mb-6 font-black text-xl sm:text-2xl md:text-3xl tracking-tight text-white/90 uppercase leading-[1.1]"
            >
              Building Enduring Legacies
            </motion.h2>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.8 }}
              className="mx-auto mb-5 max-w-xl text-sm sm:text-base font-medium leading-relaxed text-white/75"
            >
              We create, scale, and nurture ventures rooted in clarity, discipline, and genuine purpose. Six industries. One philosophy. Built to last generations.
            </motion.p>

            {/* Highlighted Stat Boxes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={active ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.1 }}
              className="mx-auto mb-6 grid grid-cols-4 gap-2 sm:gap-3 max-w-xl pointer-events-auto"
            >
              {[
                { label: "Years", target: 15, suffix: "+" },
                { label: "Industries", target: 6, suffix: "" },
                { label: "Ventures", target: 6, suffix: "+" },
                { label: "Philosophy", target: 1, suffix: "" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-white/10 bg-white/5 backdrop-blur-sm px-2 py-2.5 sm:px-3 sm:py-3 text-center"
                >
                  <p className="text-base sm:text-lg font-black text-white">
                    <Counter target={stat.target} suffix={stat.suffix} />
                  </p>
                  <p className="text-[8px] sm:text-[10px] font-semibold uppercase tracking-wider text-white/50">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={active ? { opacity: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.4 }}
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
                onClick={() => { drawerOpenedFromRef.current = activeSectionRef.current; setAboutDrawerOpen(true); }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/60 px-6 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-white hover:text-black cursor-pointer"
              >
                About Us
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
                drawerOpenedFromRef.current = activeSectionRef.current;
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
        <p className="mt-1 text-xs font-black uppercase tracking-[0.25em] text-neutral-500">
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
      <div id="contact-form-section" className="snap-section min-h-screen h-[100dvh] flex flex-col justify-between px-6 md:px-10 lg:px-16 pt-8 pb-6 w-full overflow-y-auto no-scrollbar">
        <div className="mx-auto max-w-7xl w-full flex-grow flex flex-col justify-center py-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="mb-8 shrink-0"
          >
            <p className="mb-2 text-xs font-black uppercase tracking-[0.25em] text-neutral-500">
              Get in Touch
            </p>
            <h2 className="text-3xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-4xl md:text-5xl">
              Start a Conversation.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16 items-start">
            {/* Left: Contact Form */}
            <div>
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
                    className="grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2 md:gap-y-5"
                  >
                    <input placeholder="First name" aria-label="First name" value={form.firstName} onChange={(e) => handleChange("firstName", e.target.value)} className={inputClass} />
                    <input placeholder="Last name" aria-label="Last name" value={form.lastName} onChange={(e) => handleChange("lastName", e.target.value)} className={inputClass} />
                    <input placeholder="Company" aria-label="Company" value={form.company} onChange={(e) => handleChange("company", e.target.value)} className={inputClass} />
                    <input placeholder="Title" aria-label="Title" value={form.title} onChange={(e) => handleChange("title", e.target.value)} className={inputClass} />
                    <input type="tel" placeholder="Phone" aria-label="Phone" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} className={inputClass} />
                    <input type="email" placeholder="Email" aria-label="Email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} className={inputClass} />
                    <input placeholder="Pincode" aria-label="Pincode" value={form.pincode} onChange={(e) => handleChange("pincode", e.target.value)} className={inputClass} />
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsAboutOpen((prev) => !prev)}
                        className="w-full flex items-center justify-between border-b border-white/20 text-white text-xl md:text-2xl lg:text-3xl py-4 outline-none transition-colors text-left font-bold cursor-pointer"
                      >
                        <span className={!form.about ? "text-neutral-500" : "text-white"}>
                          {form.about || "What would you like to build with us?"}
                        </span>
                        <svg
                          viewBox="0 0 24 24"
                          className={`h-5 w-5 stroke-current fill-none text-white transition-transform duration-300 ${isAboutOpen ? "rotate-180" : ""}`}
                          strokeWidth="2.5"
                        >
                          <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>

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

            {/* Right: Address & Contact Info */}
            <div className="flex flex-col justify-center space-y-6 text-lg text-neutral-300 md:text-xl lg:text-2xl pt-2">
              <h3 className="text-2xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-3xl lg:text-4xl">
                Let&apos;s{" "}
                <FutureCyclingWord
                  words={["build", "create", "innovate", "transform"]}
                  color="#ffffff"
                />{" "}
                <br />
                new futures together.
              </h3>
              <div className="h-px w-16 bg-white/20" />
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
              <p>Mon–Sat · 9:00 AM – 6:30 PM IST</p>
            </div>
          </div>
        </div>

        <footer className="border-t border-white/10 pt-4 w-full">
          <div className="mx-auto flex max-w-7xl items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              &copy; 2026 BrandMonk Group. All rights reserved. Made in India.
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

    const timer = window.setTimeout(() => {
      const currentCategory = businessCategories[activeIndex];
      if (activeBrandIndex + 1 < currentCategory.brands.length) {
        setActiveBrandIndex(activeBrandIndex + 1);
      } else {
        setActiveIndex((current) => (current + 1) % businessCategories.length);
        setActiveBrandIndex(0);
      }
    }, 6500); // Slower auto-slide (6.5s stay duration per slide)

    return () => window.clearTimeout(timer);
  }, [activeIndex, activeBrandIndex, isFlowPaused, isSectionInView]);

  const handleCategoryClick = (index: number) => {
    setActiveIndex(index);
    setActiveBrandIndex(0);
  };

  const handlePrev = () => {
    if (activeBrandIndex > 0) {
      setActiveBrandIndex(activeBrandIndex - 1);
    } else {
      const prevIndex = activeIndex === 0 ? businessCategories.length - 1 : activeIndex - 1;
      setActiveIndex(prevIndex);
      setActiveBrandIndex(businessCategories[prevIndex].brands.length - 1);
    }
  };

  const handleNext = () => {
    if (activeBrandIndex + 1 < activeCategory.brands.length) {
      setActiveBrandIndex(activeBrandIndex + 1);
    } else {
      setActiveIndex((current) => (current + 1) % businessCategories.length);
      setActiveBrandIndex(0);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="business"
      className="flex min-h-[100dvh] lg:h-[100dvh] items-center bg-[#0b0b0b] px-6 py-12 lg:py-16 text-white snap-section"
    >
      <div className="mx-auto grid w-full max-w-7xl gap-6 lg:gap-10 lg:grid-cols-[420px_1fr] items-center">
        {/* Left: Heading + Category Pills */}
        <aside className="flex flex-col justify-center">
          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
            className="mb-6 lg:mb-10 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white"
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
                className={`rounded-2xl px-6 py-3 text-base md:px-8 md:py-4 md:text-lg lg:px-10 lg:py-5 lg:text-lg transition-all duration-300 ${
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
        <div className="relative h-[50vh] md:h-[55vh] lg:h-[75vh] w-full overflow-hidden rounded-[20px] bg-neutral-900">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBrand ? (activeBrand.bgImage || activeCategory.image) : activeCategory.image}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
              className="absolute inset-0"
            >
              <img
                src={activeBrand ? (activeBrand.bgImage || activeCategory.image) : activeCategory.image}
                alt={activeBrand ? activeBrand.title : activeCategory.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Bottom-left Overlay Card */}
          <div className="absolute inset-0 z-10 flex items-end p-6 md:p-8">
            <AnimatePresence mode="wait">
              {activeCategory.brands.length > 0 ? (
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
                    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl bg-white p-2.5 shadow-md">
                      <img
                        src={activeBrand.image}
                        alt={activeBrand.title}
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>
                  <h3 className="text-2xl font-black leading-snug tracking-tight text-white sm:text-3xl">
                    {activeBrand.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200 md:text-[15px]">
                    {activeBrand.description}
                  </p>
                  {activeBrand.link ? (
                    <a
                      href={activeBrand.link}
                      target={activeBrand.link.startsWith("#") ? undefined : "_blank"}
                      rel={activeBrand.link.startsWith("#") ? undefined : "noopener noreferrer"}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-black transition-transform hover:scale-105"
                    >
                      {activeBrand.linkLabel || "MORE"}
                      <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-current" strokeWidth="2.5">
                        <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ) : (
                    <button className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-black transition-transform hover:scale-105">
                      {activeBrand.linkLabel || "MORE"}
                      <svg viewBox="0 0 24 24" className="h-3 w-3 fill-none stroke-current" strokeWidth="2.5">
                        <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  )}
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
                  <h3 className="text-2xl font-black leading-snug tracking-tight text-white sm:text-3xl">
                    {activeCategory.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-200 md:text-[15px]">
                    {activeCategory.description}
                  </p>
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
              onClick={handlePrev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white backdrop-blur-sm transition-all hover:bg-white hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.5">
                <path d="M15 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next"
              onClick={handleNext}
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
