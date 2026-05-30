"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        text,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 70%",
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
      className="relative min-h-screen w-full bg-[#0d0d0d] overflow-hidden flex items-center justify-center border-t border-white/[0.05]"
    >
      {/* Subtle radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,168,0,0.06)_0%,rgba(0,0,0,0)_70%)] pointer-events-none" />

      <div ref={textRef} className="relative z-10 text-center px-6">
        <h2 className="font-sans font-black text-4xl sm:text-6xl md:text-7xl lg:text-[6rem] leading-[1.05] tracking-tight text-white mb-8">
          Let&apos;s Build our
          <br />
          Future Together
        </h2>
        <p className="text-neutral-400 text-base md:text-lg max-w-xl mx-auto mb-12">
          Ready to transform your brand? We&apos;re here to connect, create, and scale with you.
        </p>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-[#F5A800] hover:bg-[#F5A800]/10 text-white text-sm font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer"
        >
          Start a Conversation
          <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-current fill-none" strokeWidth="2.5">
            <path d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
