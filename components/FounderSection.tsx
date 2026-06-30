"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import founderPortrait from "@/assets/founder img.png";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative min-h-screen lg:h-screen w-full bg-[#eef1f6] overflow-y-auto lg:overflow-hidden"
    >
      <div className="mx-auto grid min-h-screen lg:h-full grid-cols-1 lg:grid-cols-2">
        {/* Left: Content */}
        <div className="flex flex-col justify-center px-8 py-12 sm:px-14 lg:px-20 xl:px-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          >
            <p className="mb-4 inline-flex items-center text-xs sm:text-sm font-black uppercase tracking-[0.2em]">
              <span className="rounded-md bg-[#1a1a2e] px-3 py-1.5 text-white">The Founder</span>
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase leading-[0.85] tracking-tight text-[#1a1a2e]">
              Arunkumar
              <br />
              Visweswaran
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
            className="mt-6 max-w-xl space-y-4"
          >
            <p className="text-sm sm:text-base font-medium leading-relaxed text-neutral-700">
              I founded BrandMonk to build businesses with monk-like focus, clarity, and integrity. Our journey began in F&amp;B with <span className="font-bold text-[#1a1a2e]">BOCS Pizza</span>, scaled fast, then rebounded from a 2019 trademark setback that closed 15 restaurants.
            </p>

            <p className="text-sm sm:text-base font-medium leading-relaxed text-neutral-700">
              Today, BrandMonk Group is a Coimbatore-based ecosystem spanning education (<span className="font-bold text-[#1a1a2e]">BrandMonk Academy</span>), hospitality (<span className="font-bold text-[#1a1a2e]">Creamy Crush</span>), consulting, and real estate. We put people first, never compromise quality for speed, and build value that outlasts trends.
            </p>

            <p className="text-sm sm:text-base font-medium leading-relaxed text-neutral-700">
              If this resonates, let&apos;s connect.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <a
                href="https://www.linkedin.com/in/arunbrandmonk/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#0A66C2] px-5 text-[11px] font-black uppercase tracking-[0.12em] text-white transition-all hover:bg-[#0842a0] hover:scale-105"
              >
                Connect on LinkedIn
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border-2 border-[#1a1a2e] px-5 text-[11px] font-black uppercase tracking-[0.12em] text-[#1a1a2e] transition-all hover:bg-[#1a1a2e] hover:text-white hover:scale-105 cursor-pointer"
              >
                Connect
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Large Portrait Framed Card */}
        <div className="hidden lg:flex items-center justify-center h-full px-12 xl:px-24 bg-gradient-to-b from-[#eef1f6] to-[#e4e7ec]">
          <div className="relative w-full max-w-[520px] aspect-[3/4] rounded-[32px] overflow-hidden bg-white p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] border border-neutral-200/50">
            <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-neutral-100">
              <Image
                src={founderPortrait}
                alt="Arunkumar Visweswaran, Founder of BrandMonk Group"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
