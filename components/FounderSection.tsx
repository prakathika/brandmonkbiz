"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import founderPortrait from "@/assets/founder-img.jpg";
import { arunSignaturePath, arunSignatureViewBox } from "@/data/signaturePath";

const [sigX, sigY, sigWidth, sigHeight] = arunSignatureViewBox.split(" ").map(Number);

export default function FounderSection() {
  const sigPathRef = useRef<SVGPathElement>(null);
  const sigMaskRef = useRef<SVGRectElement>(null);

  // Draw the handwritten signature once it scrolls into view
  useEffect(() => {
    const path = sigPathRef.current;
    const mask = sigMaskRef.current;
    if (!path || !mask) return;

    gsap.registerPlugin(DrawSVGPlugin);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      gsap.set(path, { drawSVG: "0% 100%", fillOpacity: 1 });
      gsap.set(mask, { attr: { width: sigWidth + 60 } });
      return;
    }

    gsap.set(path, { drawSVG: "0%" });
    gsap.set(mask, { attr: { width: 0 } });

    let tween: gsap.core.Timeline | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Replay the handwriting every time the signature scrolls into view.
        tween?.kill();
        tween = gsap.timeline()
          .to(mask, { attr: { width: sigWidth + 60 }, duration: 1.8, ease: "power1.inOut" })
          .to(path, { drawSVG: "0% 100%", duration: 1.8, ease: "power1.inOut" }, "<")
          .to(path, { fillOpacity: 1, duration: 0.5 }, "-=0.35");
      } else {
        // Reset so it can be drawn again on the next visit.
        tween?.kill();
        gsap.set(path, { drawSVG: "0%", fillOpacity: 0 });
        gsap.set(mask, { attr: { width: 0 } });
      }
    }, { threshold: 0.4 });

    observer.observe(path);
    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, []);

  return (
    <section
      id="founder"
      className="safe-full relative w-full bg-black border-t border-white/25 lg:h-[100svh] lg:overflow-hidden"
    >
      <div className="safe-full mx-auto grid grid-cols-1 lg:h-full lg:grid-cols-2">
        {/* Left: Content */}
        <div
          className="founder-left site-px flex flex-col lg:h-full py-8 lg:py-4"
        >
          <div className="my-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
          >
            <p className="mb-3 inline-flex items-center text-xs sm:text-sm font-black uppercase tracking-[0.2em]">
              <span className="rounded-md bg-white px-3 py-1.5 text-black">The Founder</span>
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-4xl lg:text-[2rem] xl:text-5xl font-black uppercase leading-[0.9] tracking-tight text-white">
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
            className="mt-3 max-w-xl space-y-3 lg:space-y-2"
          >
            <p className="text-[13px] sm:text-sm font-medium leading-relaxed lg:leading-normal text-neutral-400">
              I’ve always been someone who is willing to take a risk. And when I decide to do something, I’ve never waited for the right path. I’ve always built my way forward. I started my journey in marketing in 2002, with hospitality becoming part of it along the way, and over time that journey evolved into building businesses full time.
            </p>

            <p className="text-[13px] sm:text-sm font-medium leading-relaxed lg:leading-normal text-neutral-400">
              What began with just me has grown into a 100 people organisation across multiple businesses. But the scale has never been the part that excites me most. It is the process of figuring things out, experimenting, learning, and making things better.
            </p>

            <p className="text-[13px] sm:text-sm font-medium leading-relaxed lg:leading-normal text-neutral-400">
              Over the years, I’ve become more focused on creating value, delivering real outcomes, and becoming more valuable myself. I believe in staying humble, because there is always more to learn, while never settling for mediocrity. For me, business is ultimately about creating value for people, respecting the planet, and having a purpose bigger than profit. That is the thinking behind Brand Monk, staying grounded while continuing to grow.
            </p>

            <p className="text-[13px] sm:text-sm font-semibold leading-relaxed text-[#d4a62a]">
              Some things are worth the struggle. I’ve always been willing to take it.
            </p>

            <div className="pt-1">
              <svg
                viewBox={arunSignatureViewBox}
                className="founder-sig h-auto w-[min(180px,60vw)] overflow-visible"
                role="img"
                aria-label="Arun Brandmonk handwritten signature"
              >
                <defs>
                  <mask
                    id="arun-signature-mask"
                    maskUnits="userSpaceOnUse"
                    x={sigX}
                    y={sigY}
                    width={sigWidth}
                    height={sigHeight}
                  >
                    <rect
                      ref={sigMaskRef}
                      x={sigX}
                      y={sigY}
                      width={0}
                      height={sigHeight}
                      fill="#ffffff"
                    />
                  </mask>
                </defs>
                <path
                  ref={sigPathRef}
                  d={arunSignaturePath}
                  mask="url(#arun-signature-mask)"
                  fill="#ffffff"
                  fillOpacity={0}
                  stroke="#ffffff"
                  strokeWidth={30}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Founder, Brand Monk Group
              </p>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-3">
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
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border-2 border-white/70 px-5 text-[11px] font-black uppercase tracking-[0.12em] text-white transition-all hover:bg-white hover:text-black hover:scale-105 cursor-pointer"
              >
                Connect
              </a>
            </div>
          </motion.div>
          </div>
        </div>

        {/* Right: Large Portrait Framed Card */}
        <div className="flex items-center justify-center lg:h-full px-6 pb-10 sm:px-12 lg:px-12 lg:pb-0 xl:px-24">
          <div className="w-full max-w-sm rounded-[32px] bg-white p-3 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] lg:max-w-[520px]">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[24px]">
              <Image
                src={founderPortrait}
                alt="Arunkumar Visweswaran, Founder of BrandMonk Group"
                fill
                className="object-cover"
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
