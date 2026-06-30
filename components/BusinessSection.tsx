"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { StaticImageData } from "next/image";
import gradezeLogo from "@/assets/logo/gradeze.png";

interface Vertical {
  id: string;
  name: string;
  description: string;
  gradient: string;
  imageSrc?: string | StaticImageData;
  logoSrc?: StaticImageData;
}

interface Category {
  id: string;
  name: string;
  verticals: Vertical[];
}

const resolveSrc = (src?: string | StaticImageData): string | undefined =>
  src ? (typeof src === "string" ? src : src.src) : undefined;

const categories: Category[] = [
  {
    id: "education",
    name: "Education",
    verticals: [
      {
        id: "brandmonk-academy",
        name: "01 · Brandmonk Academy",
        description:
          "India's first agency-integrated digital marketing institute. Students here don't study marketing — they practice it. On real brands, real campaigns, and real outcomes. Because the Indian job market doesn't need more graduates. It needs people who can do the work from Day 1.",
        gradient: "from-amber-950/80 via-orange-950/60 to-neutral-950",
        imageSrc: "/images/BMA.png",
      },
      {
        id: "digital-learners-hub",
        name: "02 · Digital Learners Hub",
        description:
          "Great learning shouldn't require you to think in someone else's language. Digital Learners Hub offers skill-based courses in multiple Indian languages — making practical, employment-ready education accessible to every ambitious learner across Tier 2 and Tier 3 India.",
        gradient: "from-teal-950/80 via-emerald-950/60 to-neutral-950",
        imageSrc: "/images/DLH.png",
      },
      {
        id: "gradeze",
        name: "03 · Gradezze",
        description:
          "Reimagining education through innovative learning solutions that bridge the gap between knowledge and real-world success.",
        gradient: "from-violet-950/80 via-purple-950/60 to-neutral-950",
        imageSrc: "/images/gradeze.png",
        logoSrc: gradezeLogo,
      },
    ],
  },
  {
    id: "hospitality-fnb",
    name: "Hospitality & F&B",
    verticals: [
      {
        id: "restaurant-consulting",
        name: "04 · Restaurant Consulting",
        description:
          "Opening a restaurant is a hundred decisions before the first guest walks in. We manage all of them — vendor sourcing, SOP development, staff recruitment, interior and kitchen design, menu engineering, branding, and launch marketing. We build restaurants that open strong and stay profitable.",
        gradient: "from-rose-950/80 via-red-950/60 to-neutral-950",
        imageSrc: "/images/RESTAURANT CONSULT.png",
      },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate & Interiors",
    verticals: [
      {
        id: "zika-design",
        name: "05 · Zika Design",
        description:
          "Five years. 100+ projects. One obsession: interiors that carry the personality, comfort, and taste of the people who live in them. Zika Design creates custom residential and commercial spaces across South India — bedrooms, modular kitchens, false ceilings, and full-home projects — always considered, never generic.",
        gradient: "from-pink-950/80 via-rose-900/60 to-neutral-950",
        imageSrc: "/images/ZIKA designs.png",
      },
    ],
  },
  {
    id: "global-trading",
    name: "Global Trading",
    verticals: [
      {
        id: "brandmonk-consulting",
        name: "06 · Brandmonk Consulting",
        description:
          "Born in Bengaluru in 2017 from a decade of operational experience, Brandmonk Consulting brings ground-level expertise to the food and beverage industry. Menu engineering, kitchen design, vendor supply chain, staff training — we don't just advise. We build systems that keep restaurants profitable long after the launch excitement fades.",
        gradient: "from-blue-950/80 via-slate-900/60 to-neutral-950",
        imageSrc: "/images/consult.png",
      },
    ],
  },
];

export default function BusinessSection() {
  const router = useRouter();
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [isImageLoaded, setIsImageLoaded] = useState<Record<string, boolean>>({});
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];

  return (
    <section
      ref={sectionRef}
      id="business"
      className="min-h-screen w-full bg-[#0d0d0d] text-white overflow-hidden relative flex items-center border-t border-white/[0.05] py-12 md:py-24"
    >
      <div
        ref={contentRef}
        className="w-full max-w-[92vw] md:max-w-[88vw] xl:max-w-[84vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
      >
        {/* Left Column: Category menu */}
        <div className="lg:col-span-4 xl:col-span-4 space-y-8 flex flex-col justify-center sticky top-24">
          <div>
            <div>
              <p className="mb-4 text-[10px] font-black uppercase tracking-[0.36em] text-neutral-500">
                Our Ventures
              </p>
              <h2 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight text-white">
                Seven businesses.
                <br />
                Each one built to lead.
                <br />
                Not follow.
              </h2>
              <p className="mt-4 text-sm font-semibold leading-relaxed text-neutral-400 max-w-sm">
                Every venture inside BrandMonk Group was born from a real gap in a real market — and built with the same standard: category leadership or nothing.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 scrollbar-none flex-row lg:flex-col">
            {categories.map((cat) => {
              const isActive = cat.id === activeCategoryId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`px-6 py-4 rounded-xl text-sm xl:text-base font-bold tracking-wide text-left transition-all duration-300 whitespace-nowrap lg:whitespace-normal cursor-pointer select-none border border-transparent flex items-center justify-between ${
                    isActive
                      ? "text-[#e55c5c] bg-white/[0.07] border-white/[0.03] shadow-md shadow-black/30"
                      : "text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.05]"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] font-black opacity-50 ml-3">
                    {String(cat.verticals.length).padStart(2, "0")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Vertical cards grid */}
        <div className="lg:col-span-8 xl:col-span-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="space-y-6"
            >
              <h3 className="font-sans font-black text-2xl md:text-3xl tracking-tight text-white">
                {activeCategory.name}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {activeCategory.verticals.map((v) => (
                  <div
                    key={v.id}
                    className="group relative rounded-2xl overflow-hidden bg-neutral-900 border border-white/[0.05] min-h-[320px] flex flex-col"
                  >
                    {/* Background layer */}
                    <div className={`absolute inset-0 bg-gradient-to-tr ${v.gradient}`} />
                    {v.imageSrc && (
                      <img
                        src={resolveSrc(v.imageSrc)}
                        alt={v.name}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                          isImageLoaded[v.id] ? "opacity-40" : "opacity-0"
                        }`}
                        onLoad={() => setIsImageLoaded((prev) => ({ ...prev, [v.id]: true }))}
                        onError={() => setIsImageLoaded((prev) => ({ ...prev, [v.id]: false }))}
                      />
                    )}
                    {!isImageLoaded[v.id] && v.imageSrc && (
                      <div className="absolute inset-0 opacity-20 pointer-events-none flex items-center justify-center">
                        <svg viewBox="0 0 100 100" className="w-[30%] h-[30%] text-white animate-pulse">
                          <polygon points="50,15 90,85 10,85" stroke="currentColor" strokeWidth="1" fill="none" />
                          <circle cx="50" cy="55" r="20" stroke="currentColor" strokeWidth="1" fill="none" />
                        </svg>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/50" />

                    {/* Content */}
                    <div className="relative z-10 p-6 flex flex-col justify-between h-full flex-1">
                      <div className="space-y-3">
                        {v.logoSrc && (
                          <div className="mb-2 flex h-20 items-center justify-start rounded-lg bg-white/10 p-2">
                            <img
                              src={resolveSrc(v.logoSrc)}
                              alt={v.name}
                              className="h-full w-auto object-contain max-w-[200px]"
                            />
                          </div>
                        )}
                        <h4 className="font-sans font-black text-lg md:text-xl text-white">
                          {v.name}
                        </h4>
                        <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-medium line-clamp-5">
                          {v.description}
                        </p>
                      </div>
                      <div className="pt-5">
                        <button
                          onClick={() => router.push(`/contact?interest=${encodeURIComponent(v.name)}`)}
                          className="px-5 py-2.5 bg-white text-black hover:bg-[#F5A800] hover:text-white transition-all duration-300 rounded-lg text-[10px] font-bold uppercase tracking-widest cursor-pointer select-none"
                        >
                          MORE
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
