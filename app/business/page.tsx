"use client";

import { useEffect, useMemo, useState } from "react";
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
}

const categories: Category[] = [
  {
    id: "education-learning",
    name: "Education & Learning",
    verticals: [
      {
        title: "Brandmonk Academy",
        eyebrow: "Education",
        image: "/images/BMA.png",
        prompt:
          "modern digital marketing academy classroom, students learning AI and marketing tools, futuristic education hub in India, warm cinematic lighting, professional photography, tech-savvy learning environment",
        description:
          "A sanctuary of mastery where curious minds are shaped into skilled artisans of the digital age. With the patience of a teacher and the precision of a craftsman, we guide seekers through Digital Marketing, UI/UX Design, and Video Editing — not merely to earn a living, but to discover their true creative potential.",
      },
      {
        title: "Digital Learners Hub",
        eyebrow: "EdTech",
        image: "/images/DLH.png",
        prompt:
          "diverse students learning online with laptops and tablets, multilingual digital education platform, modern virtual classroom, bright inspiring atmosphere, professional photography",
        description:
          "Knowledge is the eternal flame. At Digital Learners Hub, we believe every learner is a pilgrim on a journey of self-discovery. We offer career-ready skills not as mere credentials, but as tools for transformation — helping seekers grow from where they are to who they are meant to become.",
      },
      {
        title: "Gradeze",
        eyebrow: "Education",
        image: "/images/gradeze.png",
        prompt:
          "happy Indian students celebrating college admission success, university campus background, education guidance counseling, bright hopeful future, cinematic vibrant photography",
        description:
          "Choosing one's path requires both introspection and guidance. Gradeze exists as a wise counselor in the journey of education — helping students find the right course, secure their place, access scholarships, and prepare for a future built on purpose rather than pressure.",
      },
    ],
  },
  {
    id: "consulting-strategy",
    name: "Consulting & Strategy",
    verticals: [
      {
        title: "Brandmonk Consulting",
        eyebrow: "Consulting",
        image: "/images/consult.png",
        prompt:
          "modern digital marketing agency office, strategists planning SEO and social media campaigns, sleek professional workspace, warm golden tones, cinematic professional photography",
        description:
          "True growth begins with clarity. We enter the marketplace as mindful strategists, illuminating the path for businesses through SEO, social presence, paid reach, and brand storytelling. With a monk's focus and a warrior's execution, we help enterprises find their voice and amplify it across the digital landscape.",
      },
      {
        title: "Restaurant Consulting",
        eyebrow: "Restaurant Services",
        image: "/images/RESTAURANT CONSULT.png",
        prompt:
          "professional restaurant consulting team reviewing menu and kitchen design blueprints, modern culinary workspace, strategic business planning, elegant professional atmosphere",
        description:
          "Like a master preparing a temple feast, we understand that a restaurant is more than a place to eat — it is an experience of nourishment, memory, and connection. From the first blueprint to the final plating, we guide restaurateurs with ancient wisdom and modern precision to build spaces that feed both body and soul.",
      },
    ],
  },
  {
    id: "food-trade",
    name: "Food & Trade",
    verticals: [
      {
        title: "Vision Traders",
        eyebrow: "Manufacturing",
        image: "/images/VT.png",
        prompt:
          "modern food manufacturing facility producing pizza ingredients and packaging, industrial kitchen with quality ingredients, organized warehouse, professional food production photography",
        description:
          "Behind every great creation lies the science of ingredients and the art of vision. Vision Traders is the alchemist's workshop — supplying the foundational knowledge of pizza craft, packaging, and recipes to those who dare to build food enterprises. We trade not just goods, but the wisdom of culinary mastery.",
      },
    ],
  },
  {
    id: "lifestyle-spaces",
    name: "Lifestyle & Spaces",
    verticals: [
      {
        title: "ZikaDesigns",
        eyebrow: "Interior Design",
        image: "/images/ZIKA designs.png",
        prompt:
          "luxury elegant interior design living room and bedroom, premium residential space, sophisticated modern aesthetics, soft natural lighting, classy Indian home decor, professional architecture photography",
        description:
          "A space is a reflection of the mind that inhabits it. Zika Designs crafts interiors not merely to impress, but to inspire — creating living environments that nurture creativity, restore balance, and honor the unique spirit of those who dwell within. We design spaces where life breathes easier.",
      },
      {
        title: "Zutail",
        eyebrow: "Pet Care",
        image: "/images/ZUTAIL.png",
        prompt:
          "professional pet groomer caring for a happy golden retriever dog at home doorstep, cozy pet care service, warm friendly atmosphere, soft natural light, South India home setting",
        description:
          "Compassion is the highest form of knowledge. At Zutail, we approach pet grooming with the gentleness of a guardian and the skill of a healer. Every dog and cat that enters our care receives not just a service, but a moment of peace, safety, and loving attention.",
      },
      {
        title: "Real Estate India",
        eyebrow: "Real Estate",
        image: "/images/REAL ESTATE.png",
        prompt:
          "luxury modern Indian residential property, beautiful apartment complex with green gardens, premium real estate development, golden hour lighting, professional architectural photography",
        description:
          "A home is the foundation of a life well-lived. Real Estate India approaches property not as transactions, but as the art of matching people with spaces where their dreams can take root. With patience, integrity, and deep market wisdom, we guide every seeker to the place they are meant to call their own.",
      },
    ],
  },
  {
    id: "media-production",
    name: "Media & Production",
    verticals: [
      {
        title: "MPS",
        eyebrow: "Media Studio",
        image: "",
        prompt:
          "professional podcast and video recording studio with microphones and lighting, creative content production space, modern sleek interior, cinematic professional photography",
        description:
          "The spoken word carries power. MPS is a sacred space for creators — a fully equipped podcast and video studio where ideas are captured with clarity and purpose. Whether you are beginning your journey or refining your craft, our studio exists to amplify your message and honor your voice.",
      },
    ],
  },
];

export default function BusinessPage() {
  const [activeCategoryId, setActiveCategoryId] = useState(categories[0].id);
  const activeCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];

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
                  onClick={() => setActiveCategoryId(cat.id)}
                  className={`group flex w-full items-center justify-between rounded-md border px-4 py-3 text-left transition-all duration-300 ${
                    activeCategoryId === cat.id
                      ? "border-white/25 bg-white text-black"
                      : "border-white/[0.07] bg-white/[0.03] text-neutral-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <span className="text-xs font-bold uppercase tracking-[0.12em]">{cat.name}</span>
                  <span className="text-[10px] font-black opacity-50">
                    {String(cat.verticals.length).padStart(2, "0")}
                  </span>
                </motion.button>
              ))}
            </motion.div>
          </aside>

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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {activeCategory.verticals.map((v) => (
                    <div
                      key={v.title}
                      className="group relative overflow-hidden rounded-lg border border-white/[0.08] bg-[#151515] min-h-[320px] flex flex-col"
                    >
                      {/* Image / background */}
                      <div className="absolute inset-0">
                        <img
                          src={
                            v.prompt
                              ? `https://image.pollinations.ai/prompt/${encodeURIComponent(v.prompt)}?width=1200&height=800&nologo=true`
                              : v.image
                          }
                          alt={v.title}
                          className="h-full w-full object-cover opacity-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
                      </div>

                      {/* Content */}
                      <div className="relative z-10 flex flex-col justify-between h-full flex-1 p-6">
                        <div className="space-y-3">
                          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-neutral-400">
                            {v.eyebrow}
                          </p>
                          <h3 className="font-sans text-xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-2xl">
                            {v.title}
                          </h3>
                          <p className="max-w-md text-sm font-medium leading-relaxed text-neutral-300">
                            {v.description}
                          </p>
                        </div>
                        <div className="pt-5">
                          <button className="rounded-full bg-white px-5 py-2.5 text-[10px] font-black uppercase tracking-[0.18em] text-black transition-transform hover:scale-105">
                            More
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      </section>
    </main>
  );
}
