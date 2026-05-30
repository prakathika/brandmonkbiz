"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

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

export default function BusinessPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const activeArea = businessAreas[activeIndex];

  useEffect(() => {
    const timers = businessAreas.map((_, index) =>
      window.setTimeout(() => {
        setVisibleCount((count) => Math.max(count, index + 1));
      }, 180 * index)
    );

    return () => timers.forEach(window.clearTimeout);
  }, []);

  const progress = useMemo(
    () => `${String(activeIndex + 1).padStart(2, "0")} / ${String(businessAreas.length).padStart(2, "0")}`,
    [activeIndex]
  );

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? businessAreas.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % businessAreas.length);
  };

  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <header className="fixed left-0 top-0 z-40 flex w-full items-center justify-between border-b border-white/[0.06] bg-[#0b0b0b]/80 px-6 py-5 backdrop-blur md:px-10">
        <Link href="/" className="text-xs font-black uppercase tracking-[0.2em] text-white">
          BM.BIZ
        </Link>
        <Link
          href="/"
          className="rounded-full border border-white/10 px-5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
        >
          Back Home
        </Link>
      </header>

      <section className="flex min-h-screen items-center px-6 pb-10 pt-28 md:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[320px_1fr]">
          <aside className="flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-neutral-500"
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
                  <span className="text-xs font-bold uppercase tracking-[0.12em]">{area.title}</span>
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
                <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-neutral-400">{activeArea.eyebrow}</p>
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-neutral-500">{progress}</p>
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
                    <h1 className="font-sans text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl lg:text-6xl">
                      {activeArea.title}
                    </h1>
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
    </main>
  );
}
