"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import founderPortrait from "@/assets/founder img.png";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative h-screen w-full bg-[#eef1f6] overflow-hidden snap-section"
    >
      <div className="mx-auto grid h-full grid-cols-1 lg:grid-cols-2">
        {/* Left: Content */}
        <div className="flex flex-col justify-center px-8 py-6 sm:px-12 lg:px-16 xl:px-24">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
            className="text-4xl font-black uppercase leading-[0.9] tracking-tight text-[#1a1a2e] sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl"
          >
            THE
            <br />
            FOUNDER .
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.32, 0.72, 0, 1] }}
            className="mt-4 max-w-xl rounded-2xl bg-white p-5 sm:p-6 shadow-xl"
          >
            {/* Card header with small image and line */}
            <div className="flex items-center gap-4 mb-3">
              
              <div className="h-px flex-1 bg-neutral-200" />
            </div>

            <div className="space-y-3 text-sm font-medium leading-snug text-neutral-600">
              <p>Entrepreneurship, to me, has never been about starting businesses.</p>
              <p>It has always been about solving problems, creating opportunities, and building things that matter.</p>
              <p>Over the past 15+ years, that belief has led to the creation of ventures across education, consulting, hospitality, technology, design, and pet care. Each business was built with the same conviction—that long-term success is achieved through clarity, discipline, and purposeful execution.</p>
              <p>BrandMonk was born from this philosophy.</p>
              <p>Today, BrandMonk is more than a group of businesses. It is a platform for empowering entrepreneurs, developing leaders, and building ventures that create meaningful impact.</p>
              <p className="font-black text-neutral-800">
                The mission remains simple:
                <br />
                Create Value. Build Trust. Leave a Legacy.
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-neutral-100 pt-3">
              <div>
                <p className="text-sm font-black text-[#1a1a2e]">Arunkumar Visweswaran</p>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                  Founder, BrandMonk
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#1a1a2e] px-6 text-[11px] font-black uppercase tracking-[0.14em] text-white transition-all hover:bg-[#2d2d44] hover:scale-105 shrink-0"
              >
                Connect
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Large Portrait */}
        <div className="relative hidden lg:block">
          <Image
            src={founderPortrait}
            alt="Arunkumar Brandmonk, Founder of BrandMonk Group"
            fill
            className="object-contain object-bottom"
            sizes="50vw"
          />
        </div>
      </div>
    </section>
  );
}
