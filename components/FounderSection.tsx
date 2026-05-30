"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import founderPortrait from "@/assets/founder img.png";

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-black px-4 py-20 text-black sm:px-6 lg:px-10 snap-start snap-always"
    >
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
          className="relative min-h-[680px] overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-black/50 sm:rounded-[2.6rem] lg:min-h-[620px]"
        >
          <div className="absolute inset-y-0 left-0 w-[38%] bg-[linear-gradient(105deg,rgba(0,0,0,0.05)_0%,rgba(0,0,0,0.02)_45%,transparent_46%)]" />
          <div className="absolute inset-y-0 left-[50%] hidden w-px bg-black/[0.04] lg:block" />
          <div className="absolute inset-y-0 right-[34%] hidden w-[16%] bg-neutral-100 lg:block" />

          <div className="relative z-10 grid min-h-[680px] grid-cols-1 lg:min-h-[620px] lg:grid-cols-[1fr_0.9fr]">
            <div className="flex flex-col justify-between px-6 pb-8 pt-10 sm:px-10 sm:pb-12 sm:pt-14 lg:py-16 lg:pl-16 lg:pr-0">
              <div>
                <p className="mb-5 text-[10px] font-black uppercase tracking-[0.36em] text-neutral-500">
                  Founder
                </p>
                <h2 className="max-w-[760px] text-5xl font-black uppercase leading-[0.95] tracking-normal text-[#202432] sm:text-7xl md:text-8xl lg:text-[6.7rem]">
                  Disruptive
                  <br />
                  Wisdom
                </h2>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.55 }}
                transition={{ duration: 0.65, delay: 0.18, ease: [0.32, 0.72, 0, 1] }}
                className="relative mt-10 w-full max-w-[580px] rounded-2xl bg-white/95 p-4 shadow-[0_22px_70px_rgba(0,0,0,0.14)] ring-1 ring-black/[0.04] backdrop-blur sm:mt-12 sm:p-5"
              >
                <div className="grid gap-4 sm:grid-cols-[96px_1fr]">
                  <div className="relative h-28 overflow-hidden rounded-xl bg-neutral-100 sm:h-24">
                    <Image
                      src={founderPortrait}
                      alt="ARUNKUMAR, founder of Brandmonk"
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                      placeholder="blur"
                    />
                  </div>

                  <div className="relative">
                    <div className="absolute left-0 top-3 hidden h-px w-10 -translate-x-12 bg-black/70 sm:block" />
                    <p className="text-xs font-semibold leading-relaxed text-neutral-500 sm:text-[13px]">
                      <span className="font-black uppercase text-black">ARUNKUMAR</span> leads
                      Brandmonk with a sharp belief in useful strategy, clear design, and business systems
                      that connect brands with real people.
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[220px] text-sm font-bold leading-tight text-neutral-800">
                    Brand building, business thinking, and practical execution.
                  </p>
                  <a
                    href="#footer-section"
                    className="inline-flex h-12 items-center justify-center rounded-full bg-black px-6 text-xs font-black uppercase tracking-[0.16em] text-white transition-transform hover:scale-[1.03]"
                  >
                    Connect
                    <span className="ml-4 flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2.6">
                        <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </a>
                </div>
              </motion.div>
            </div>

            <div className="relative min-h-[390px] lg:min-h-full">
              <div className="absolute inset-x-0 bottom-0 top-10 mx-auto w-[90%] max-w-[520px] lg:inset-y-0 lg:left-auto lg:right-8 lg:w-[92%]">
                <Image
                  src={founderPortrait}
                  alt="ARUNKUMAR, founder of Brandmonk"
                  fill
                  priority={false}
                  sizes="(max-width: 1024px) 90vw, 520px"
                  className="object-contain object-bottom drop-shadow-[0_28px_35px_rgba(0,0,0,0.16)]"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
