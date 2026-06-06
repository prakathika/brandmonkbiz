"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Vertical {
  id: string;
  name: string;
  description: string;
  gradient: string;
  imageSrc?: string;
}

interface Category {
  id: string;
  name: string;
  verticals: Vertical[];
}

const categories: Category[] = [
  {
    id: "education-learning",
    name: "Education & Learning",
    verticals: [
      {
        id: "brandmonk-academy",
        name: "Brandmonk Academy",
        description:
          "A sanctuary of mastery where curious minds are shaped into skilled artisans of the digital age. With the patience of a teacher and the precision of a craftsman, we guide seekers through Digital Marketing, UI/UX Design, and Video Editing — not merely to earn a living, but to discover their true creative potential.",
        gradient: "from-amber-950/80 via-orange-950/60 to-neutral-950",
        imageSrc: "/images/BMA.png",
      },
      {
        id: "digital-learners-hub",
        name: "Digital Learners Hub",
        description:
          "Knowledge is the eternal flame. At Digital Learners Hub, we believe every learner is a pilgrim on a journey of self-discovery. We offer career-ready skills not as mere credentials, but as tools for transformation — helping seekers grow from where they are to who they are meant to become.",
        gradient: "from-teal-950/80 via-emerald-950/60 to-neutral-950",
        imageSrc: "/images/DLH.png",
      },
      {
        id: "gradeze",
        name: "Gradeze",
        description:
          "Choosing one's path requires both introspection and guidance. Gradeze exists as a wise counselor in the journey of education — helping students find the right course, secure their place, access scholarships, and prepare for a future built on purpose rather than pressure.",
        gradient: "from-violet-950/80 via-purple-950/60 to-neutral-950",
        imageSrc: "/images/gradeze.png",
      },
    ],
  },
  {
    id: "consulting-strategy",
    name: "Consulting & Strategy",
    verticals: [
      {
        id: "brandmonk-consulting",
        name: "Brandmonk Consulting",
        description:
          "True growth begins with clarity. We enter the marketplace as mindful strategists, illuminating the path for businesses through SEO, social presence, paid reach, and brand storytelling. With a monk's focus and a warrior's execution, we help enterprises find their voice and amplify it across the digital landscape.",
        gradient: "from-blue-950/80 via-slate-900/60 to-neutral-950",
        imageSrc: "/images/consult.png",
      },
      {
        id: "restaurant-consulting",
        name: "Restaurant Consulting",
        description:
          "Like a master preparing a temple feast, we understand that a restaurant is more than a place to eat — it is an experience of nourishment, memory, and connection. From the first blueprint to the final plating, we guide restaurateurs with ancient wisdom and modern precision to build spaces that feed both body and soul.",
        gradient: "from-rose-950/80 via-red-950/60 to-neutral-950",
        imageSrc: "/images/RESTAURANT CONSULT.png",
      },
    ],
  },
  {
    id: "food-trade",
    name: "Food & Trade",
    verticals: [
      {
        id: "vision-traders",
        name: "Vision Traders",
        description:
          "Behind every great creation lies the science of ingredients and the art of vision. Vision Traders is the alchemist's workshop — supplying the foundational knowledge of pizza craft, packaging, and recipes to those who dare to build food enterprises. We trade not just goods, but the wisdom of culinary mastery.",
        gradient: "from-yellow-950/80 via-amber-900/60 to-neutral-950",
        imageSrc: "/images/VT.png",
      },
    ],
  },
  {
    id: "lifestyle-spaces",
    name: "Lifestyle & Spaces",
    verticals: [
      {
        id: "zikadesigns",
        name: "ZikaDesigns",
        description:
          "A space is a reflection of the mind that inhabits it. Zika Designs crafts interiors not merely to impress, but to inspire — creating living environments that nurture creativity, restore balance, and honor the unique spirit of those who dwell within. We design spaces where life breathes easier.",
        gradient: "from-pink-950/80 via-rose-900/60 to-neutral-950",
        imageSrc: "/images/ZIKA designs.png",
      },
      {
        id: "zutail",
        name: "Zutail",
        description:
          "Compassion is the highest form of knowledge. At Zutail, we approach pet grooming with the gentleness of a guardian and the skill of a healer. Every dog and cat that enters our care receives not just a service, but a moment of peace, safety, and loving attention.",
        gradient: "from-cyan-950/80 via-sky-950/60 to-neutral-950",
        imageSrc: "/images/ZUTAIL.png",
      },
      {
        id: "real-estate-india",
        name: "Real Estate India",
        description:
          "A home is the foundation of a life well-lived. Real Estate India approaches property not as transactions, but as the art of matching people with spaces where their dreams can take root. With patience, integrity, and deep market wisdom, we guide every seeker to the place they are meant to call their own.",
        gradient: "from-green-950/80 via-emerald-900/60 to-neutral-950",
        imageSrc: "/images/REAL ESTATE.png",
      },
    ],
  },
  {
    id: "media-production",
    name: "Media & Production",
    verticals: [
      {
        id: "mps",
        name: "MPS",
        description:
          "The spoken word carries power. MPS is a sacred space for creators — a fully equipped podcast and video studio where ideas are captured with clarity and purpose. Whether you are beginning your journey or refining your craft, our studio exists to amplify your message and honor your voice.",
        gradient: "from-zinc-800/80 via-stone-900/60 to-neutral-950",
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
      <div
        ref={contentRef}
        className="w-full max-w-[92vw] md:max-w-[88vw] xl:max-w-[84vw] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start"
      >
        {/* Left Column: Category menu */}
        <div className="lg:col-span-4 xl:col-span-4 space-y-8 flex flex-col justify-center sticky top-24">
          <div>
            <h2 className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-tight tracking-tight text-white">
              Business Areas
            </h2>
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
                        src={v.imageSrc}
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
