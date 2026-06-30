"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { StaticImageData } from "next/image";
import gradezeLogo from "@/assets/logo/gradeze.png";
import dlhBg from "@/assets/business page/dlh.jpg";

interface LinkAction {
  label: string;
  url: string;
}

interface Vertical {
  title: string;
  eyebrow: string;
  image: string | StaticImageData;
  bgImage?: string | StaticImageData;
  prompt?: string;
  description: string;
  link?: string;
  links?: LinkAction[];
}

interface Category {
  id: string;
  name: string;
  verticals: Vertical[];
  description?: string;
}

const resolveImageSrc = (src: string | StaticImageData): string =>
  typeof src === "string" ? src : src.src;

const categories: Category[] = [
  {
    id: "education",
    name: "Education",
    verticals: [
      {
        title: "Brandmonk Academy",
        eyebrow: "Train like a professional. Think like an agency.",
        image: "/images/BMA.png",
        bgImage: "/images/bma-academy-bg.jpg",
        description:
          "India's pioneering agency-integrated digital marketing & creative skills institute. Students learn by working on live client projects from Day 1 — mastering SEO, ads, design, AI tools, video editing, and more. Real skills. Real outcomes. 100% placement focus.",
        link: "https://brandmonkacademy.com/",
      },
      {
        title: "Digital Learners Hub",
        eyebrow: "Learn in your language. Earn in the real world.",
        image: "/images/DLH.png",
        bgImage: "/images/bg_dlh.jpg",
        description:
          "India's multilingual EdTech platform delivering practical, job-ready courses in the language you think in. From digital skills to career development, we make quality education accessible across Tier 2 and Tier 3 India — so every learner can compete, regardless of background.",
        link: "https://digitallearnershub.com/",
      },
      {
        title: "Gradezze",
        eyebrow: "Innovative learning solutions for real-world success.",
        image: gradezeLogo,
        bgImage: dlhBg,
        description:
          "Reimagining education through innovative learning solutions that bridge the gap between knowledge and real-world success.",
      },
    ],
  },
  {
    id: "hospitality-fnb",
    name: "Hospitality & F&B",
    verticals: [
      {
        title: "Brandmonk Consulting",
        eyebrow: "Data-driven strategy. Human insight. Real ROI.",
        image: "/images/consult.png",
        bgImage: "/images/bg_brandmonk_consulting.jpg",
        description:
          "Full-service digital marketing and brand growth partner. We combine data-driven strategies with deep human insights to deliver ROI-focused results for ambitious businesses.",
        link: "https://brandmonkconsulting.com/",
      },
      {
        title: "BOCS Pizza",
        eyebrow: "Crafting more than just pizza — we build memorable moments and scalable F&B brands.",
        image: "/images/BOCS.png",
        bgImage: "/images/bg_bocs_pizza.png",
        description:
          "Crafting more than just pizza — we build memorable moments and scalable F&B brands. With deep expertise from years in the pizza industry in India and the USA, BOCS Pizza stands for quality ingredients, innovative flavors, and consistent excellence.\n\nFrom thoughtfully designed outlets to franchise opportunities, BOCS is redefining accessible premium pizza for the masses while maintaining operational discipline and customer delight.\n\nWhy BOCS? Real flavors. Strong systems. Built for growth.",
        links: [
          { label: "Explore BOCS Pizza", url: "/contact?interest=BOCS%20Pizza" },
          { label: "Franchise Opportunities", url: "/contact?interest=BOCS%20Franchise" },
        ],
      },
      {
        title: "Creamy Crush",
        eyebrow: "A delightful destination for snacks, beverages, and desserts.",
        image: "/images/Creamy.png",
        bgImage: "/images/bg_creamy_crush.png",
        description:
          "A delightful destination for snacks, beverages, and desserts that bring joy in every bite. Located in vibrant Coimbatore neighborhoods like Saravanampatti, Creamy Crush offers a warm, friendly experience with a menu designed for all ages — from quick refreshments to indulgent treats.\n\nWe focus on quality ingredients, consistent service, and creating everyday happy moments that turn customers into loyal fans.\n\nSimple pleasures, elevated. Perfect for families, friends, and quick cravings.",
        link: "/contact?interest=Creamy%20Crush",
      },
      {
        title: "Restaurant Consulting",
        eyebrow: "Turning restaurant dreams into profitable realities.",
        image: "/images/RESTAURANT CONSULT.png",
        bgImage: "/images/bg_restaurant_consult.jpg",
        description:
          "Turning restaurant dreams into profitable realities. Our expert team supports aspiring and existing F&B entrepreneurs with end-to-end guidance — concept development, kitchen design, menu engineering, operations setup, team training, and scaling strategies. We have helped projects go from 18 lakh budgets to successful launches, with reach extending to global markets including the USA and Australia. Whether it is Indian flavors going international or global cuisines localized, we bring clarity, systems, and execution excellence. Build smarter. Launch stronger. Scale sustainably.",
        link: "https://restaurantconsulting.in/",
      },
    ],
  },
  {
    id: "interiors",
    name: "Interiors",
    verticals: [
      {
        title: "Zika Design",
        eyebrow: "Interiors that feel like you — not like everyone else.",
        image: "/images/ZIKA designs.png",
        bgImage: "/images/zika-bg.jpg",
        description:
          "A premium interior design firm with 5 years of project delivery across South India. We design spaces that carry the personality, comfort, and aesthetic of the people who live in them — not spaces copied from a trend report. Always custom, always considered.",
        link: "https://zikadesigns.com/",
      },
    ],
  },
  {
    id: "trading-real-estate",
    name: "Trading & Real Estate",
    verticals: [
      {
        title: "Vision Traders India",
        eyebrow: "Empowering businesses and individuals through reliable trading solutions.",
        image: "/images/VT.png",
        bgImage: "/images/bg_vision_traders.png",
        description:
          "Empowering businesses and individuals through reliable trading solutions. Vision Traders deals in quality industrial, consumer, and specialty products, serving diverse sectors with integrity and efficiency.\n\nRooted in discipline and trust, this vertical supports the broader BrandMonk ecosystem by delivering dependable trade partnerships and creating opportunities for sustainable growth.\n\nPractical solutions. Enduring value.",
        link: "https://thevisiontraders.com/",
      },
    ],
  },
];

const categoryBgs: Record<string, string> = {
  education: "/images/bma-academy-bg.jpg",
  "hospitality-fnb": "/images/f-and-b.jpg",
  interiors: "/images/real-estate.jpg",
  "trading-real-estate": "/images/real-estate.jpg",
};

export default function BusinessPage() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [verticalIndex, setVerticalIndex] = useState(0);

  const activeCategoryIdRef = useRef(activeCategoryId);
  const verticalIndexRef = useRef(verticalIndex);

  activeCategoryIdRef.current = activeCategoryId;
  verticalIndexRef.current = verticalIndex;

  const activeCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];
  const totalVerticals = activeCategory.verticals.length;
  const activeVertical = activeCategory.verticals[verticalIndex];

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const advanceSlide = useCallback(() => {
    const currentCat = categories.find((c) => c.id === activeCategoryIdRef.current)!;
    const currentIndex = verticalIndexRef.current;
    const nextIndex = currentIndex + 1;

    if (nextIndex >= currentCat.verticals.length) {
      const currentCatIndex = categories.findIndex((c) => c.id === activeCategoryIdRef.current);
      const nextCatIndex = (currentCatIndex + 1) % categories.length;
      setActiveCategoryId(categories[nextCatIndex].id);
      setVerticalIndex(0);
    } else {
      setVerticalIndex(nextIndex);
    }
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startTimer = useCallback(() => {
    clearTimer();
    timerRef.current = setTimeout(() => {
      advanceSlide();
    }, 8000);
  }, [clearTimer, advanceSlide]);

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [activeCategoryId, verticalIndex, startTimer, clearTimer]);

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
    setVerticalIndex(0);
  };

  const goNext = () => {
    if (totalVerticals > 1) {
      setVerticalIndex((prev) => (prev + 1) % totalVerticals);
    }
  };

  const goPrev = () => {
    if (totalVerticals > 1) {
      setVerticalIndex((prev) => (prev === 0 ? totalVerticals - 1 : prev - 1));
    }
  };

  const currentBg = activeVertical
    ? resolveImageSrc(activeVertical.bgImage || categoryBgs[activeCategory.id])
    : resolveImageSrc(categoryBgs[activeCategory.id]);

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

      <section className="flex h-[calc(100vh-80px)] items-center px-6 py-6 md:px-10 lg:px-16">
        <div className="mx-auto grid w-full items-center gap-6 lg:grid-cols-[220px_1fr]">
          {/* Sidebar */}
          <aside className="flex flex-col justify-center">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="mb-4 text-4xl font-light tracking-tight text-white lg:text-5xl"
            >
              Business Areas
            </motion.h1>

            <motion.div
              className="space-y-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.08,
                  },
                },
              }}
            >
              {categories.map((cat) => (
                <motion.button
                  key={cat.id}
                  type="button"
                  variants={{
                    hidden: { opacity: 0, x: -40 },
                    visible: { opacity: 1, x: 0 },
                  }}
                  transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`group flex w-full items-center justify-between rounded-full border px-5 py-3 text-left transition-all duration-300 ${
                    activeCategoryId === cat.id
                      ? "border-white/30 bg-white text-black"
                      : "border-white/[0.08] bg-white/[0.04] text-neutral-400 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  }`}
                >
                  <span className="text-xs font-medium uppercase tracking-[0.12em]">{cat.name}</span>
                  {cat.verticals.length > 0 && (
                    <span className="text-[10px] font-semibold opacity-50">
                      {String(cat.verticals.length).padStart(2, "0")}
                    </span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          </aside>

          {/* Main Content */}
          <section className="relative h-[480px] overflow-hidden rounded-2xl border border-white/[0.08] w-full lg:h-[520px]">
           {/* Background layer for the entire section */}
            <div className="absolute inset-0 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentBg}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={currentBg}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="relative z-10 flex h-full items-center p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {activeCategory.verticals.length > 0 && activeVertical ? (
                  <motion.div
                    key={`${activeCategory.id}-${verticalIndex}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="w-full"
                  >
                    <div className="relative max-w-[380px] overflow-hidden rounded-2xl border border-white/[0.15] bg-black/60 p-6 backdrop-blur-2xl sm:p-8">
                      {/* Top row: category pill + counter */}
                      <div className="mb-5 flex items-center gap-3">
                        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white">
                          {activeCategory.name}
                        </span>
                        {totalVerticals > 1 && (
                          <span className="text-[10px] font-semibold text-neutral-400">
                            {verticalIndex + 1} / {totalVerticals}
                          </span>
                        )}
                      </div>

                      {/* Logo */}
                      <div className="mb-5 flex h-36 w-auto items-center justify-start rounded-xl bg-white/10 p-3">
                        <img
                          src={resolveImageSrc(activeVertical.image)}
                          alt={activeVertical.title}
                          className="h-full w-auto object-contain max-w-[280px]"
                        />
                      </div>

                      {/* Eyebrow */}
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                        {activeVertical.eyebrow}
                      </p>

                      {/* Title */}
                      <h3 className="mt-2 text-2xl font-light leading-[1.15] tracking-tight text-white">
                        {activeVertical.title}
                      </h3>

                      {/* Description */}
                      <div className="mt-3 space-y-2 text-[13px] leading-relaxed text-neutral-300">
                        {activeVertical.description.split("\n\n").map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>

                      {/* Buttons */}
                      <div className="mt-5">
                        {activeVertical.links && activeVertical.links.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {activeVertical.links.map((linkAction) => (
                              <Link
                                key={linkAction.url}
                                href={linkAction.url}
                                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-black transition-transform hover:scale-105"
                              >
                                {linkAction.label}
                                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                                </svg>
                              </Link>
                            ))}
                          </div>
                        ) : activeVertical.link ? (
                          activeVertical.link.startsWith("http") ? (
                            <a
                              href={activeVertical.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-black transition-transform hover:scale-105"
                            >
                              {activeCategory.id === "education"
                                ? "Learn More About the Academy"
                                : activeCategory.id === "trading-real-estate"
                                ? "Learn More About Vision Traders"
                                : activeVertical.title === "Creamy Crush"
                                ? "Visit Creamy Crush"
                                : `Explore ${activeVertical.title}`}
                              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                              </svg>
                            </a>
                          ) : (
                            <Link
                              href={activeVertical.link}
                              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-black transition-transform hover:scale-105"
                            >
                              {activeCategory.id === "education"
                                ? "Learn More About the Academy"
                                : activeCategory.id === "trading-real-estate"
                                ? "Learn More About Vision Traders"
                                : activeVertical.title === "Creamy Crush"
                                ? "Visit Creamy Crush"
                                : activeVertical.title === "Restaurant Consulting"
                                ? "Work With Our Consulting Team"
                                : `Explore ${activeVertical.title}`}
                              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                              </svg>
                            </Link>
                          )
                        ) : (
                          <Link
                            href={`/contact?interest=${encodeURIComponent(activeVertical.title)}`}
                            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-black transition-transform hover:scale-105"
                          >
                            More
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Navigation Arrows */}
                    {totalVerticals > 1 && (
                      <div className="absolute bottom-8 right-8 z-20 flex items-center gap-3">
                        <button
                          onClick={goPrev}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-neutral-400 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                          </svg>
                        </button>
                        <button
                          onClick={goNext}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-neutral-400 transition-colors hover:border-white/40 hover:text-white cursor-pointer"
                        >
                          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                          </svg>
                        </button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeCategory.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="flex h-full items-center justify-center p-8"
                  >
                    <p className="max-w-xl text-center text-lg font-medium leading-relaxed text-neutral-300">
                      {activeCategory.description}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
