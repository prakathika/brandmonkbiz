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
    title: "The Hunger to Build",
    text: "It started with a gap no one else wanted to fix. India's pizza market was owned entirely by international brands — and Indian consumers were paying foreign prices for food that didn't feel like home. BrandMonk entered the kitchen, ran hundreds of trials, failed repeatedly, and eventually built something that worked. Something Indian. Something that turned a luxury into a daily staple. That stubbornness — to build what doesn't yet exist — became our founding DNA.",
  },
  {
    year: "Digital Decade",
    title: "Marketing with Meaning",
    text: "As India went digital, BrandMonk went with it — but differently. We didn't just offer marketing services. We built Brandmonk Academy: India's first agency-based digital marketing institute. Because we believed the next generation of Indian marketers shouldn't just learn theory. They should learn by doing — on real brands, real budgets, real stakes.",
  },
  {
    year: "Design Era",
    title: "100+ Projects, Zero Compromises",
    text: "We entered interior design because we kept seeing the same problem: beautiful spaces that felt like nobody's home. Zika Design was our answer. Custom. Considered. Built around the personality of the people who live in the space — not the trends on Pinterest.",
  },
  {
    year: "Pet Revolution",
    title: "Love as a Business Model",
    text: "Our founder's love for animals became South India's most trusted pet care brand. Zutail was built on one belief: every pet family deserves access to quality care — not just in metro cities, but everywhere. 85,000+ families later, with five branches and two more in the pipeline, the love is clearly mutual.",
  },
  {
    year: "2023",
    title: "The Technology Chapter",
    text: "The most ambitious chapter yet. Automated marketing solutions. AI-powered learning platforms. Tools that give every Indian business owner access to strategies that once only the biggest companies could afford. BrandMonk's technology push is simple: make excellence accessible.",
  },
];

const cultureItems = [
  { title: "Potential First", text: "We don't judge people on where they have been. We invest in where they are going. Every team member at BrandMonk is given the space, the tools, and the trust to become the best version of their professional self." },
  { title: "Growth is the Standard", text: "The world changes fast. We change faster. Continuous learning is not a perk at BrandMonk — it is an expectation. We want every person on this team to be sharper, smarter, and more capable at the end of each year than they were at the beginning." },
  { title: "Different is Stronger", text: "We have built teams across industries, cities, and backgrounds — and the best ideas have always come from the collision of different perspectives. We don't just welcome differences. We build with them." },
  { title: "Care Without Limit", text: "For our people. For our clients. For our communities. For the planet. Care is not a value we display on a wall at BrandMonk — it is an operating principle that shows up in every decision, every interaction, and every brand we build." },
];

export default function AboutUsSection({ isDrawerOpen, onDrawerClose }: AboutUsSectionProps) {
  const drawerScrollRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const [signatureVisible, setSignatureVisible] = useState(false);
  const [signatureKey, setSignatureKey] = useState(0);

  useEffect(() => {
    if (!isDrawerOpen) {
      setSignatureVisible(false);
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const signature = signatureRef.current;
    const scrollRoot = drawerScrollRef.current;
    if (!signature || !scrollRoot) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setSignatureVisible((prev) => {
          if (!prev && entry.isIntersecting) {
            setSignatureKey((k) => k + 1);
          }
          return entry.isIntersecting;
        });
      },
      {
        root: scrollRoot,
        threshold: 0,
      }
    );

    observer.observe(signature);

    return () => observer.disconnect();
  }, [isDrawerOpen]);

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
              <section className="space-y-5">
                <p className="text-base font-black uppercase tracking-[0.25em] text-neutral-500">
                  A Philosophy Turned Into An Ecosystem
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  BrandMonk began with a simple observation: the strongest businesses are built on timeless principles, not temporary trends.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  What started as an entrepreneurial journey evolved into a growing ecosystem of businesses, platforms, and initiatives dedicated to helping people and organizations realize their potential.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Over the years, we have worked across industries, built multiple ventures, mentored entrepreneurs, and empowered thousands of learners. Through every stage of growth, one principle has remained unchanged:
                </p>
                <p className="text-sm font-black leading-relaxed">
                  Value creation comes first. Everything else follows.
                </p>
              </section>

              <section className="space-y-5">
                <p className="text-base font-black uppercase tracking-[0.25em] text-neutral-500">
                  Our Thinking
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  The modern world moves fast.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Technology changes.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Markets evolve.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Consumer behavior shifts.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Yet the fundamentals of success remain remarkably consistent.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  People trust businesses that solve meaningful problems.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Teams follow leaders with clarity.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Growth comes from disciplined execution.
                </p>
                <p className="text-sm font-medium leading-relaxed">
                  Impact comes from purpose.
                </p>
                <p className="text-sm font-black leading-relaxed">
                  These beliefs shape every decision we make and every business we build.
                </p>
              </section>

              <section className="space-y-5">
                <p className="text-base font-black uppercase tracking-[0.25em] text-neutral-500">
                  Our Mission
                </p>
                <p className="text-sm font-black leading-relaxed">
                  To build enduring brands, scalable businesses, and future-ready leaders who create meaningful impact in the world.
                </p>
              </section>

              <section className="space-y-5">
                <p className="text-base font-black uppercase tracking-[0.25em] text-neutral-500">
                  Our Vision
                </p>
                <p className="text-sm font-black leading-relaxed">
                  To become a globally respected ecosystem of businesses known for innovation, integrity, and long-term value creation.
                </p>
              </section>

              <section className="space-y-5">
                <p className="text-base font-black uppercase tracking-[0.25em] text-neutral-500">
                  Our Values
                </p>
                <div className="space-y-5">
                  <div>
                    <h4 className="text-base font-black uppercase tracking-[0.12em] text-neutral-900">Wisdom</h4>
                    <p className="text-sm font-medium leading-relaxed text-neutral-700">
                      The ability to see opportunities where others see obstacles.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black uppercase tracking-[0.12em] text-neutral-900">Discipline</h4>
                    <p className="text-sm font-medium leading-relaxed text-neutral-700">
                      The consistency to execute long after motivation fades.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black uppercase tracking-[0.12em] text-neutral-900">Purpose</h4>
                    <p className="text-sm font-medium leading-relaxed text-neutral-700">
                      The commitment to create impact beyond profit.
                    </p>
                  </div>
                </div>
              </section>

              <div ref={signatureRef} className="mt-20 border-t border-black/10 pt-10">
                <p className="text-base font-black uppercase tracking-[0.28em] text-neutral-500">
                  Signature
                </p>
                <div
                  key={signatureKey}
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
                      Arunkumar Brandmonk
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
          will-change: transform;
        }

        .is-signature-written .signature-reveal-name {
          animation: reveal-signature-word 1.2s cubic-bezier(0.32, 0.72, 0, 1) forwards;
        }

        @keyframes reveal-signature-word {
          0% {
            transform: scaleX(0);
          }
          100% {
            transform: scaleX(1);
          }
        }
      `}</style>
    </>
  );
}
