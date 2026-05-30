"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BusinessArea {
  id: string;
  name: string;
  description: string;
  gradient: string;
  imageSrc?: string;
}

const businessAreas: BusinessArea[] = [
  {
    id: "building-products",
    name: "Building Products Industry",
    description: "Innovative construction materials, sustainable supply chains, and advanced manufacturing systems for modern architectural designs.",
    gradient: "from-amber-950/80 via-orange-950/60 to-neutral-950",
    imageSrc: "/images/business/building_products.png",
  },
  {
    id: "electronics-infrastructure",
    name: "Electronics & Infrastructure Systems",
    description: "A full-cycle cluster for household appliances, electronic devices, and engineering systems for urban and industrial environments.",
    gradient: "from-blue-950/80 via-slate-900/60 to-neutral-950",
    imageSrc: "/images/business/electronics_infrastructure.png",
  },
  {
    id: "construction-development",
    name: "Construction & Development",
    description: "End-to-end residential, commercial, and industrial engineering and infrastructure solutions for tomorrow's sustainable cities.",
    gradient: "from-zinc-800/80 via-stone-900/60 to-neutral-950",
    imageSrc: "/images/business/construction_development.png",
  },
  {
    id: "education-healthcare",
    name: "Education & Healthcare",
    description: "Universities, research centers, and medical institutions shaping next-generation talent and healthcare standards.",
    gradient: "from-teal-950/80 via-emerald-950/60 to-neutral-950",
    imageSrc: "/images/business/education_healthcare.png",
  },
  {
    id: "tourism-hospitality",
    name: "Tourism & Hospitality",
    description: "Bespoke travel experiences, luxury hotel operations, and premium culinary consultation services setting international hospitality standards.",
    gradient: "from-rose-950/80 via-red-950/60 to-neutral-950",
    imageSrc: "/images/business/tourism_hospitality.png",
  },
  {
    id: "financial-services",
    name: "Financial Services",
    description: "Secure digital banking ecosystems, custom wealth management tools, and fintech innovations driving global corporate growth.",
    gradient: "from-cyan-950/80 via-sky-950/60 to-neutral-950",
    imageSrc: "/images/business/financial_services.png",
  },
  {
    id: "consumer-goods-media",
    name: "Consumer Goods & Media",
    description: "Creative media production houses, high-impact retail experiences, and essential consumer goods brands distributing value worldwide.",
    gradient: "from-violet-950/80 via-purple-950/60 to-neutral-950",
    imageSrc: "/images/business/consumer_goods_media.png",
  },
];

export default function BusinessSection() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isImageLoaded, setIsImageLoaded] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeArea = businessAreas[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % businessAreas.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + businessAreas.length) % businessAreas.length);
  };

  const selectIndex = (index: number) => {
    setActiveIndex(index);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="business"
      className="min-h-screen w-full bg-[#0d0d0d] text-white overflow-hidden relative flex items-center border-t border-white/[0.05] py-12 md:py-24"
    >
      {/* Main content grid - covering the page (using max-w-[90vw] or max-w-none with padding for massive cover display) */}
      <div
        ref={contentRef}
        className="w-full max-w-[92vw] md:max-w-[88vw] xl:max-w-[84vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
      >
        {/* Left Column: Sidebar menu */}
        <div className="lg:col-span-4 xl:col-span-4 space-y-8 flex flex-col justify-center">
          <div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight text-white">
              Business Areas
            </h2>
          </div>

          {/* Staggered Vertical Menu List */}
          <div className="flex flex-col gap-2.5 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none flex-row lg:flex-col">
            {businessAreas.map((area, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={area.id}
                  onClick={() => selectIndex(idx)}
                  className={`px-6 py-4 rounded-xl text-sm xl:text-base font-bold tracking-wide text-left transition-all duration-300 whitespace-nowrap lg:whitespace-normal cursor-pointer select-none border border-transparent ${
                    isActive
                      ? "text-[#e55c5c] bg-white/[0.07] border-white/[0.03] shadow-md shadow-black/30"
                      : "text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.05]"
                  }`}
                >
                  {area.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Dynamic showcase card - covering the full height and width nicely */}
        <div className="lg:col-span-8 xl:col-span-8 w-full">
          <div className="relative aspect-[4/3] md:aspect-[16/9] w-full rounded-3xl overflow-hidden bg-neutral-900 border border-white/[0.05] group shadow-2xl shadow-black/80">
            
            {/* Background image & gradient overlay container */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeArea.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={`absolute inset-0 bg-gradient-to-tr ${activeArea.gradient} flex items-center justify-center`}
              >
                {activeArea.imageSrc && (
                  <img
                    src={activeArea.imageSrc}
                    alt={activeArea.name}
                    className={`w-full h-full object-cover transition-opacity duration-700 ${
                      isImageLoaded[activeArea.id] ? "opacity-100" : "opacity-0"
                    }`}
                    onLoad={() => {
                      setIsImageLoaded((prev) => ({ ...prev, [activeArea.id]: true }));
                    }}
                    onError={() => {
                      setIsImageLoaded((prev) => ({ ...prev, [activeArea.id]: false }));
                    }}
                  />
                )}

                {/* Abstract geometric graphic as placeholder when image is not loaded */}
                {!isImageLoaded[activeArea.id] && (
                  <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-[50%] h-[50%] text-white animate-pulse">
                      <polygon points="50,15 90,85 10,85" stroke="currentColor" strokeWidth="1" fill="none" />
                      <circle cx="50" cy="55" r="20" stroke="currentColor" strokeWidth="1" fill="none" />
                    </svg>
                  </div>
                )}

                <div className="absolute inset-0 bg-black/40 pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Glassmorphic Description Card (Bottom Left) */}
            <div className="absolute left-6 bottom-6 right-6 md:right-auto md:bottom-8 md:left-8 flex items-end md:w-[60%] lg:w-[50%] xl:w-[45%] pointer-events-none">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeArea.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between w-full h-fit pointer-events-auto shadow-2xl"
                >
                  <div className="space-y-4">
                    <h3 className="font-sans font-black text-xl md:text-2xl lg:text-3xl leading-snug tracking-tight text-white">
                      {activeArea.name}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-semibold">
                      {activeArea.description}
                    </p>
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => router.push(`/contact?interest=${encodeURIComponent(activeArea.name)}`)}
                      className="px-6 py-3 bg-white text-black hover:bg-[#F5A800] hover:text-white transition-all duration-300 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer select-none"
                    >
                      MORE
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation buttons: Prev and Next (Bottom Right) */}
            <div className="absolute right-6 bottom-6 md:right-8 md:bottom-8 flex items-center gap-2.5 z-10">
              <button
                onClick={handlePrev}
                aria-label="Previous business segment"
                className="w-11 h-11 rounded-xl bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 stroke-current fill-none"
                  strokeWidth="2.5"
                >
                  <path d="M15 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <button
                onClick={handleNext}
                aria-label="Next business segment"
                className="w-11 h-11 rounded-xl bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-5 h-5 stroke-current fill-none"
                  strokeWidth="2.5"
                >
                  <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
