"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

interface Vertical {
  title: string;
  eyebrow: string;
  image: string;
  prompt?: string;
  description: string;
}

interface Category {
  id: string;
  name: string;
  verticals: Vertical[];
  description?: string;
}

const categories: Category[] = [
  {
    id: "education",
    name: "Education",
    verticals: [
      {
        title: "Brandmonk Academy",
        eyebrow: "Train like a professional. Think like an agency.",
        image: "/images/BMA.png",
        description:
          "India's first agency-integrated digital marketing institute. Students here don't study marketing — they practice it. On real brands, real campaigns, and real outcomes. Because the Indian job market doesn't need more graduates. It needs people who can do the work from Day 1.",
      },
      {
        title: "Digital Learners Hub",
        eyebrow: "Quality education in the language you think in.",
        image: "/images/DLH.png",
        description:
          "Great learning shouldn't require you to think in someone else's language. Digital Learners Hub offers skill-based courses in multiple Indian languages — making practical, employment-ready education accessible to every ambitious learner across Tier 2 and Tier 3 India.",
      },
      {
        title: "Gradezze",
        eyebrow: "The right college changes everything. We help you find it.",
        image: "/images/gradeze.png",
        description:
          "College selection is one of the most consequential decisions a young Indian will make — and most make it with incomplete information and zero guidance. Gradezze changes that. Expert counselors, transparent career pathway data, and a process that puts the student's future first.",
      },
    ],
  },
  {
    id: "hospitality-fnb",
    name: "Hospitality & F&B",
    verticals: [
      {
        title: "Brandmonk Consulting",
        eyebrow: "The hospitality consultancy that actually runs restaurants.",
        image: "/images/consult.png",
        description:
          "Founded in Bengaluru in 2017, Brandmonk Consulting brings operational expertise to the most challenging industry in India — food and beverage. From menu engineering and kitchen design to vendor supply chains and staff training, we build sustainable restaurants, not just beautiful ones.",
      },
      {
        title: "Restaurant Consulting",
        eyebrow: "From concept to opening day. Every decision, handled.",
        image: "/images/RESTAURANT CONSULT.png",
        description:
          "Opening a restaurant is a hundred decisions before the first guest walks in. We manage all of them — vendor sourcing, SOP development, staff recruitment, interior and kitchen design, menu engineering, branding, and launch marketing. We build restaurants that open strong and stay profitable.",
      },
    ],
  },
  {
    id: "digital-innovation",
    name: "Digital Innovation",
    verticals: [
      {
        title: "Zutail",
        eyebrow: "South India's most loved pet grooming brand — now at your doorstep.",
        image: "/images/ZUTAIL.png",
        description:
          "With 8+ years of experience, 85,000+ happy customers, and a growing network of branches across South India, Zutail has redefined what doorstep pet care looks like. Every grooming session is delivered with care, expertise, and a genuine love for animals.",
      },
    ],
  },
  {
    id: "real-estate",
    name: "Real Estate & Interiors",
    verticals: [
      {
        title: "Zika Design",
        eyebrow: "Interiors that feel like you — not like everyone else.",
        image: "/images/ZIKA designs.png",
        description:
          "A premium interior design firm with 5 years of project delivery across South India. We design spaces that carry the personality, comfort, and aesthetic of the people who live in them — not spaces copied from a trend report. Always custom, always considered.",
      },
    ],
  },
  {
    id: "global-trading",
    name: "Global Trading",
    verticals: [
      {
        title: "VT",
        eyebrow: "Connecting markets with integrity and speed.",
        image: "/images/VT.png",
        description:
          "Connecting global supply chains with integrity and speed. Specialized in diverse market commodities and strategic trading operations across international markets.",
      },
    ],
  },
];

export default function BusinessPage() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const [educationPanelOpen, setEducationPanelOpen] = useState(false);

  const activeCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];
  const educationCategory = categories.find((c) => c.id === "education")!;

  const handleCategoryChange = (id: string) => {
    setActiveCategoryId(id);
    if (id === "education") {
      setEducationPanelOpen(true);
    } else {
      setEducationPanelOpen(false);
    }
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

      <section className="flex min-h-screen items-start px-6 pb-10 pt-28 md:px-10 lg:px-16">
        <div className="mx-auto grid w-full max-w-7xl gap-8 lg:grid-cols-[320px_1fr]">
          {/* Sidebar */}
          <aside className="flex flex-col justify-center">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.32, 0.72, 0, 1] }}
              className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-neutral-500"
            >
              Business Areas
            </motion.p>

            <motion.div
              className="space-y-2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: 0.12,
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
                  className={`group flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition-all duration-300 ${
                    activeCategoryId === cat.id
                      ? "border-white/25 bg-white text-black"
                      : "border-white/[0.07] bg-white/[0.03] text-neutral-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.12em]">{cat.name}</span>
                  {cat.verticals.length > 0 && (
                    <span className="text-[10px] font-black opacity-50">
                      {String(cat.verticals.length).padStart(2, "0")}
                    </span>
                  )}
                </motion.button>
              ))}
            </motion.div>
          </aside>

          {/* Main Content */}
          <section className="relative min-h-[560px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                className="space-y-6"
              >
                <h2 className="font-sans text-2xl font-black uppercase tracking-tight text-white">
                  {activeCategory.name}
                </h2>

                {activeCategory.id !== "education" && activeCategory.verticals.length > 0 ? (
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {activeCategory.verticals.map((v) => (
                      <motion.div
                        key={v.title}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                        className="group flex flex-col overflow-hidden rounded-lg border border-white/[0.08] bg-[#151515]"
                      >
                        <div className="flex items-center justify-center border-b border-white/[0.06] bg-white/[0.02] p-6">
                          <img
                            src={v.image}
                            alt={v.title}
                            className="h-24 w-auto object-contain"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-neutral-500">
                            {v.eyebrow}
                          </p>
                          <h3 className="mt-2 font-sans text-xl font-black uppercase leading-[0.95] tracking-tight text-white">
                            {v.title}
                          </h3>
                          <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-neutral-300">
                            {v.description}
                          </p>
                          <div className="pt-5">
                            <button className="rounded-full bg-white px-6 py-3 text-[11px] font-black uppercase tracking-[0.18em] text-black transition-transform hover:scale-105">
                              More
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : activeCategory.id !== "education" ? (
                  <div className="flex min-h-[480px] items-center rounded-lg border border-white/[0.08] bg-[#151515] p-10">
                    <p className="max-w-xl text-lg font-medium leading-relaxed text-neutral-300">
                      {activeCategory.description}
                    </p>
                  </div>
                ) : null}
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </section>

      {/* Education Slide-in Panel */}
      <AnimatePresence>
        {educationPanelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
              onClick={() => setEducationPanelOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
              className="fixed right-0 top-0 z-50 h-full w-full max-w-md border-l border-white/[0.08] bg-[#0f0f0f] px-8 pb-10 pt-28 shadow-2xl"
            >
              <div className="mb-8 flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
                  Education
                </h3>
                <button
                  onClick={() => setEducationPanelOpen(false)}
                  className="rounded-full border border-white/10 p-2 text-neutral-400 transition-colors hover:border-white/30 hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                {educationCategory.verticals.map((v, i) => (
                  <motion.div
                    key={v.title}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.1 + i * 0.1,
                      ease: [0.32, 0.72, 0, 1],
                    }}
                    className="group cursor-pointer rounded-lg border border-white/[0.08] bg-[#151515] p-5 transition-colors hover:border-white/20 hover:bg-[#1a1a1a]"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.03]">
                        <img
                          src={v.image}
                          alt={v.title}
                          className="h-8 w-auto object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                          {v.eyebrow}
                        </p>
                        <h4 className="mt-0.5 text-sm font-black uppercase tracking-tight text-white">
                          {v.title}
                        </h4>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
