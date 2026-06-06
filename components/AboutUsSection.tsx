"use client";

import { useEffect, useRef, useState } from "react";

interface AboutUsSectionProps {
  isDrawerOpen: boolean;
  onDrawerClose: () => void;
}

const principles = ["Wisdom", "Discipline", "Purpose"];

const journeyItems = [
  {
    year: "2010",
    title: "Hospitality beginnings",
    text: "BrandMonk began with a vision to build sustainable Indian brands, starting in hospitality by creating food concepts shaped for local tastes.",
  },
  {
    year: "Digital era",
    title: "Marketing and education",
    text: "The group expanded into digital marketing, helping brands grow while training aspiring marketers through practical programs.",
  },
  {
    year: "100+",
    title: "Design and real estate clients",
    text: "BrandMonk entered real estate and interior design, serving residential and commercial clients across South India.",
  },
  {
    year: "2023",
    title: "Tech marketing growth",
    text: "The group launched automated marketing solutions and learning platforms to keep businesses and learners ahead of digital trends.",
  },
];

const cultureItems = [
  "We believe people grow best when their unique potential is valued.",
  "We create space for continued learning, development, and high performance.",
  "We welcome differences because stronger teams are built through different perspectives.",
  "We care for our people, our communities, and the planet we work within.",
];

export default function AboutUsSection({ isDrawerOpen, onDrawerClose }: AboutUsSectionProps) {
  const drawerScrollRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const [signatureVisible, setSignatureVisible] = useState(false);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen || signatureVisible) return;

    const signature = signatureRef.current;
    const scrollRoot = drawerScrollRef.current;
    if (!signature || !scrollRoot) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSignatureVisible(true);
          observer.disconnect();
        }
      },
      {
        root: scrollRoot,
        threshold: 0.45,
      }
    );

    observer.observe(signature);

    return () => observer.disconnect();
  }, [isDrawerOpen, signatureVisible]);

  return (
    <>
      <div
        className={`fixed inset-0 z-[100] transition-opacity duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isDrawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isDrawerOpen}
      >
        <button
          type="button"
          aria-label="Close About Us drawer"
          onClick={onDrawerClose}
          className="absolute inset-0 h-full w-full bg-black/65 cursor-pointer"
        />

        <aside
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-drawer-title"
          className={`fixed right-0 bottom-0 md:top-0 h-[85vh] md:h-screen w-full md:w-1/2 overflow-hidden bg-white text-black shadow-2xl transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isDrawerOpen ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-x-full md:translate-y-0"
          }`}
        >
          <div
            ref={drawerScrollRef}
            className="about-drawer-content relative h-full overflow-y-auto overscroll-contain px-6 py-6 md:px-12 md:py-10"
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close About Us drawer"
              onClick={onDrawerClose}
              className="sticky top-0 z-10 ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-xl font-black leading-none text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
            >
              ×
            </button>

            <div className="mt-10 space-y-12 pb-16">
              <span className="block text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">
                About BrandMonk
              </span>
              <section className="space-y-5">
                <h2 id="about-drawer-title" className="font-sans text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl">
                  Building purposeful brands that last.
                </h2>
                <p className="text-sm font-medium leading-relaxed md:text-base">
                  BrandMonk Group is a diversified organization delivering services across hospitality, digital marketing, automation, product innovation, design, education, pet care, and technology.
                </p>
                <p className="text-sm font-medium leading-relaxed md:text-base">
                  What began as a small initiative with six passionate people has grown into a group of companies led by Arunkumar, with digital entrepreneurship, customer experience, and scalable Indian brands at the core of its work.
                </p>
              </section>

              <section className="rounded-lg border border-black/10 bg-neutral-50 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                  Brand Philosophy
                </p>
                <p className="mt-4 text-sm font-medium leading-relaxed md:text-base">
                  The name BrandMonk comes from a deep inclination toward brand building and Buddhist philosophy. Monks represent wisdom, discipline, and purpose. That same spirit guides the group: to make every brand and business meaningful, useful, and future-ready.
                </p>
                <div className="mt-5 grid grid-cols-3 gap-2">
                  {principles.map((item) => (
                    <div key={item} className="rounded-md border border-black/10 bg-white px-3 py-3 text-center text-[11px] font-black uppercase tracking-[0.14em]">
                      {item}
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                    Our Journey
                  </p>
                  <h3 className="mt-3 font-sans text-2xl font-black leading-tight tracking-tight">
                    From hospitality roots to a multi-industry brand group.
                  </h3>
                </div>
                <div className="space-y-3">
                  {journeyItems.map((item) => (
                    <article key={`${item.year}-${item.title}`} className="grid gap-3 border-t border-black/10 pt-4 sm:grid-cols-[90px_1fr]">
                      <span className="text-sm font-black text-[#F5A800]">{item.year}</span>
                      <div>
                        <h4 className="text-sm font-black uppercase tracking-[0.12em]">{item.title}</h4>
                        <p className="mt-2 text-sm font-medium leading-relaxed text-neutral-700">{item.text}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="rounded-lg bg-black p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-400">
                  News
                </p>
                <h3 className="mt-4 font-sans text-2xl font-black leading-tight tracking-tight">
                  Zutail opens its 5th branch in Madurai.
                </h3>
                <p className="mt-4 text-sm font-medium leading-relaxed text-neutral-300 md:text-base">
                  On 14 November 2024, Zutail celebrated the grand opening of its 5th branch in Madurai with chief guest Madurai Muthu. The milestone reflects the brand&apos;s mission to bring quality care, products, and services to more pet families, with two new franchises already in the pipeline.
                </p>
              </section>

              <section className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                    Workplace and Culture
                  </p>
                  <h3 className="mt-3 font-sans text-2xl font-black leading-tight tracking-tight">
                    A culture built around people, growth, and excellence.
                  </h3>
                </div>
                <ul className="space-y-3 text-sm font-medium leading-relaxed md:text-base">
                  {cultureItems.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 text-[#F5A800]">-</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="text-sm font-bold leading-relaxed md:text-base">
                At BrandMonk, we are committed to creating a lasting impact in every connection we make.
              </p>

              <div ref={signatureRef} className="mt-20 border-t border-black/10 pt-10">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
                  Signed by
                </p>
                <div
                  className={`mt-5 w-full max-w-[520px] ${signatureVisible ? "is-signature-written" : ""}`}
                  aria-label="Arunkumar signature"
                >
                  <svg
                    viewBox="0 0 1000 220"
                    className="h-auto w-full"
                    fill="none"
                    role="img"
                    aria-labelledby="arunkumar-signature-title"
                  >
                    <title id="arunkumar-signature-title">Arunkumar handwritten signature</title>
                    <defs>
                      <clipPath id="arunkumar-signature-reveal">
                        <rect className="signature-reveal signature-reveal-name" x="0" y="0" width="1000" height="220" />
                      </clipPath>
                    </defs>
                    <text
                      clipPath="url(#arunkumar-signature-reveal)"
                      x="26"
                      y="130"
                      className="signature-word"
                    >
                      Arunkumar Visweswaran
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            <div className="pointer-events-none sticky bottom-4 ml-auto flex w-8 flex-col items-center gap-1 rounded-full border border-black/10 bg-white/90 py-2 text-[10px] font-black text-black shadow-sm">
              <span>^</span>
              <span>v</span>
            </div>
          </div>
        </aside>
      </div>

      <style>{`
        @font-face {
          font-family: "BrittanySignature";
          src: url("/BrittanySignature.ttf") format("truetype");
          font-weight: 400;
          font-style: normal;
          font-display: swap;
        }

        .signature-word {
          fill: #555555;
          font-family: "BrittanySignature", "Lucida Handwriting", "Segoe Script", "Brush Script MT", "Apple Chancery", cursive;
          font-size: 86px;
          font-style: normal;
          font-weight: 400;
          letter-spacing: 0;
          transform: rotate(-2deg);
          transform-origin: 28px 122px;
        }

        .signature-reveal {
          transform-box: fill-box;
          transform-origin: left center;
          transform: scaleX(0);
        }

        .is-signature-written .signature-reveal-name {
          animation: reveal-signature-word 2.65s cubic-bezier(0.32, 0.02, 0.12, 1) forwards;
        }

        @keyframes reveal-signature-word {
          0% {
            transform: scaleX(0);
          }
          22% {
            transform: scaleX(0.18);
          }
          48% {
            transform: scaleX(0.46);
          }
          72% {
            transform: scaleX(0.73);
          }
          100% {
            transform: scaleX(1);
          }
        }
      `}</style>
    </>
  );
}
