const fs = require('fs');
const path = require('path');

const fileContent = `"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import CustomCursor from "@/components/CustomCursor";

interface BusinessArea {
  id: string;
  name: string;
  description: string;
  gradient: string; // fallback visual representation
  imageSrc?: string; // path to the user's images when added
}

const businessAreas: BusinessArea[] = [
  {
    id: "building-products",
    name: "Building Products Industry",
    description: "Innovative construction materials, sustainable supply chains, and advanced manufacturing systems for modern architectural designs.",
    gradient: "from-amber-950/80 via-orange-950/60 to-neutral-950",
    imageSrc: "/images/business/building_products.png"
  },
  {
    id: "electronics-infrastructure",
    name: "Electronics & Infrastructure Systems",
    description: "A full-cycle cluster for household appliances, electronic devices, and engineering systems for urban and industrial environments.",
    gradient: "from-blue-950/80 via-slate-900/60 to-neutral-950",
    imageSrc: "/images/business/electronics_infrastructure.png"
  },
  {
    id: "construction-development",
    name: "Construction & Development",
    description: "End-to-end residential, commercial, and industrial engineering and infrastructure solutions for tomorrow's sustainable cities.",
    gradient: "from-zinc-800/80 via-stone-900/60 to-neutral-950",
    imageSrc: "/images/business/construction_development.png"
  },
  {
    id: "education-healthcare",
    name: "Education & Healthcare",
    description: "Next-generation academic platforms and advanced clinical healthcare facilities designed to accelerate learning and elevate patient care.",
    gradient: "from-teal-950/80 via-emerald-950/60 to-neutral-950",
    imageSrc: "/images/business/education_healthcare.png"
  },
  {
    id: "tourism-hospitality",
    name: "Tourism & Hospitality",
    description: "Bespoke travel experiences, luxury hotel operations, and premium culinary consultation services setting international hospitality standards.",
    gradient: "from-rose-950/80 via-red-950/60 to-neutral-950",
    imageSrc: "/images/business/tourism_hospitality.png"
  },
  {
    id: "financial-services",
    name: "Financial Services",
    description: "Secure digital banking ecosystems, custom wealth management tools, and fintech innovations driving global corporate growth.",
    gradient: "from-cyan-950/80 via-sky-950/60 to-neutral-950",
    imageSrc: "/images/business/financial_services.png"
  },
  {
    id: "consumer-goods-media",
    name: "Consumer Goods & Media",
    description: "Creative media production houses, high-impact retail experiences, and essential consumer goods brands distributing value worldwide.",
    gradient: "from-violet-950/80 via-purple-950/60 to-neutral-950",
    imageSrc: "/images/business/consumer_goods_media.png"
  }
];

export default function BusinessPage() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for prev, 1 for next
  const [isImageLoaded, setIsImageLoaded] = useState<Record<string, boolean>>({});

  const activeArea = businessAreas[activeIndex];

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % businessAreas.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + businessAreas.length) % businessAreas.length);
  };

  const selectIndex = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  // Listen to keyboard arrow keys for cycling through items
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        handleNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white font-sans overflow-x-hidden relative flex flex-col justify-between">
      {/* Custom Cursor */}
      <CustomCursor mode="dot" />

      {/* Header / Nav */}
      <header className="w-full z-40 px-6 py-5 md:px-10 flex items-center justify-between border-b border-white/[0.05] bg-[#0d0d0d]/80 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => router.push("/")}>
          <span className="font-black text-lg tracking-[0.25em] uppercase">
            BM.BIZ
          </span>
        </div>

        <Link 
          href="/" 
          className="flex items-center gap-2.5 text-xs font-semibold tracking-widest uppercase border border-white/[0.08] hover:border-white/20 text-neutral-400 hover:text-white px-5 py-3 rounded-full bg-neutral-900/40 backdrop-blur transition-all duration-300"
        >
          <svg 
            viewBox="0 0 24 24" 
            strokeWidth="2.5" 
            stroke="currentColor" 
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Home
        </Link>
      </header>

      {/* Main content grid */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Sidebar menu */}
        <div className="lg:col-span-4 space-y-8 flex flex-col h-full justify-center">
          <div>
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-neutral-500 block mb-2">Our Segments</span>
            <h1 className="font-sans font-black text-4xl sm:text-5xl lg:text-[45px] leading-tight tracking-tight text-white">
              Business Areas
            </h1>
          </div>

          {/* Staggered Vertical Menu List */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1, // Sidebar items appear one-by-one!
                }
              }
            }}
            className="flex flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none flex-row lg:flex-col"
          >
            {businessAreas.map((area, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={area.id}
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
                  }}
                  onClick={() => selectIndex(idx)}
                  className={\`px-5 py-4 rounded-xl text-sm font-semibold tracking-wide text-left transition-all duration-300 whitespace-nowrap lg:whitespace-normal cursor-pointer select-none border border-transparent \${
                    isActive
                      ? "text-[#e55c5c] bg-white/[0.07] border-white/[0.03] shadow-md shadow-black/30"
                      : "text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.05]"
                  }\`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  {area.name}
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column: Dynamic showcase card */}
        <div className="lg:col-span-8 w-full">
          <div className="relative aspect-[4/3] md:aspect-[16/10] w-full rounded-3xl overflow-hidden bg-neutral-900 border border-white/[0.05] group">
            
            {/* Background image & gradient overlay container */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeArea.id}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className={\`absolute inset-0 bg-gradient-to-tr \${activeArea.gradient} flex items-center justify-center\`}
              >
                {activeArea.imageSrc && (
                  <img
                    src={activeArea.imageSrc}
                    alt={activeArea.name}
                    className={\`w-full h-full object-cover transition-opacity duration-700 \${
                      isImageLoaded[activeArea.id] ? "opacity-100" : "opacity-0"
                    }\`}
                    onLoad={() => {
                      setIsImageLoaded((prev) => ({ ...prev, [activeArea.id]: true }));
                    }}
                    onError={() => {
                      // Handled by showing fallback gradient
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

            {/* Glassmorphic Description Card (Bottom Left / Left Side) */}
            <div className="absolute left-6 bottom-6 right-6 md:right-auto md:top-6 md:bottom-6 md:left-6 flex items-end md:items-stretch md:w-[48%] pointer-events-none">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeArea.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:p-8 flex flex-col justify-between w-full h-fit md:h-auto pointer-events-auto"
                >
                  <div className="space-y-4">
                    <h3 className="font-sans font-black text-xl md:text-2xl lg:text-3xl leading-snug tracking-tight text-white">
                      {activeArea.name}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-medium">
                      {activeArea.description}
                    </p>
                  </div>

                  <div className="pt-6 md:pt-4">
                    <button
                      onClick={() => router.push(\`/contact?interest=\${encodeURIComponent(activeArea.name)}\`)}
                      className="px-6 py-3 bg-white text-black hover:bg-neutral-200 transition-colors duration-300 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer select-none"
                    >
                      MORE
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation buttons: Prev and Next (Bottom Right) */}
            <div className="absolute right-6 bottom-6 flex items-center gap-3 z-10">
              <button
                onClick={handlePrev}
                aria-label="Previous business segment"
                className="w-12 h-12 rounded-xl bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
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
                className="w-12 h-12 rounded-xl bg-white text-black hover:bg-neutral-200 flex items-center justify-center transition-all duration-300 cursor-pointer shadow-lg shadow-black/20"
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
      </main>

      {/* Footer copyright */}
      <footer className="w-full px-6 py-6 md:px-10 border-t border-white/[0.05] bg-[#0d0d0d] z-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-semibold tracking-widest uppercase text-neutral-500">
          <div>
            © {new Date().getFullYear()} Brandmonk Agency. All Rights Reserved.
          </div>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </Link>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors cursor-pointer">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
`;

fs.writeFileSync(path.join(__dirname, 'app', 'business', 'page.tsx'), fileContent, 'utf8');
console.log('Successfully restored original app/business/page.tsx!');
