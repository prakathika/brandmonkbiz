"use client";

import { useEffect, useRef, useState } from "react";

interface AboutUsSectionProps {
  isDrawerOpen: boolean;
  onDrawerClose: () => void;
}

export default function AboutUsSection({ isDrawerOpen, onDrawerClose }: AboutUsSectionProps) {
  const drawerScrollRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const [signatureVisible, setSignatureVisible] = useState(false);
  const [signatureKey, setSignatureKey] = useState(0);
  const wasVisibleRef = useRef(false);

  useEffect(() => {
    if (!isDrawerOpen) {
      setSignatureVisible(false);
      wasVisibleRef.current = false;
      return;
    }

    // Reset scroll to top whenever the drawer opens
    const scrollRoot = drawerScrollRef.current;
    if (scrollRoot) {
      scrollRoot.scrollTop = 0;
    }
  }, [isDrawerOpen]);

  useEffect(() => {
    if (!isDrawerOpen) return;

    const signature = signatureRef.current;
    const scrollRoot = drawerScrollRef.current;
    if (!signature || !scrollRoot) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !wasVisibleRef.current) {
          wasVisibleRef.current = true;
          setSignatureKey((k) => k + 1);
          setSignatureVisible(true);
        }
      },
      {
        root: scrollRoot,
        threshold: 0.1,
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
          className={`fixed right-0 top-0 h-screen w-full sm:w-1/2 overflow-hidden bg-white text-black shadow-2xl transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div
            ref={drawerScrollRef}
            className="about-drawer-content relative h-full overflow-y-auto overscroll-contain px-8 py-8 md:px-20 md:py-14"
          >
            <button
              type="button"
              aria-label="Close About Us drawer"
              onClick={onDrawerClose}
              className="sticky top-0 z-10 ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-xl font-black leading-none text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
            >
              ×
            </button>

            <div className="pb-16">
              {/* Header */}
              <section className="mb-10">
                <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-neutral-400">
                  About BrandMonk Group
                </p>
                <h2 className="text-3xl font-black uppercase leading-[1.05] tracking-tight text-[#1a1a2e]">
                  Why BrandMonk? Purpose Beyond Profit
                </h2>
                <p className="mt-4 text-base leading-relaxed text-neutral-600">
                  BrandMonk Group is a Coimbatore-based ecosystem of purposeful companies united by one mission: <span className="font-bold text-[#1a1a2e]">Create Value. Build Trust. Leave a Legacy.</span>
                </p>
                <p className="mt-3 text-base leading-relaxed text-neutral-600">
                  Founded by Arunkumar Visweswaran eight years ago, BrandMonk began as a personal commitment to ethical branding and resilient entrepreneurship. What started in hospitality has grown into a multi-vertical platform spanning education, consulting, F&amp;B, trading, real estate, design, technology, and pet care.
                </p>
              </section>

              {/* Our Journey So Far */}
              <section className="mb-10">
                <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-[#1a1a2e]">
                  Our Journey So Far
                </h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  Early experiences in F&amp;B, including the launch and scaling of BOCS Pizza with international insights, brought rapid growth followed by hard lessons — notably the 2019 trademark challenges. These setbacks forged stronger systems and deeper customer focus. From this foundation emerged BrandMonk Academy (agency-integrated digital skills training with live projects), Creamy Crush (joyful neighborhood snacks and desserts), specialized Restaurant Consulting, and Vision Traders and Real Estate India.
                </p>
                <p className="mt-3 text-base leading-relaxed text-neutral-600">
                  Today we operate with headquarters in R.S. Puram, Coimbatore, and expanding presence across regions. The group has moved from startup survival to consistent, intentional growth through better talent, processes, and cross-vertical collaboration.
                </p>
              </section>

              {/* The Cog Wheel Model */}
              <section className="mb-10">
                <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-[#1a1a2e]">
                  The Cog Wheel Model &#9881;
                </h3>
                <p className="text-base leading-relaxed text-neutral-600">
                  At the heart of our operations is the <span className="font-bold text-[#1a1a2e]">Cog Wheel Model</span> — our unique approach to building sustainable businesses. Like interlocking gears in a precise mechanism, each venture and team member contributes to the whole. No single part dominates; instead, clarity, discipline, and synergy drive collective momentum.
                </p>

                <p className="mt-4 mb-3 text-xs font-black uppercase tracking-[0.25em] text-neutral-400">
                  This Model Ensures
                </p>

                <div className="space-y-4">
                  <div>
                    <h4 className="text-base font-black text-neutral-900">
                      Interconnected Growth
                    </h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Education feeds consulting expertise. Hospitality insights strengthen operations. Trading and real estate provide stability.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-neutral-900">
                      Systems-First Execution
                    </h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Rigorous processes turn ideas into scalable realities.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-neutral-900">
                      Team-Powered Progress
                    </h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Every individual is a vital cog, aligned toward shared outcomes.
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-base leading-relaxed text-neutral-600">
                  The result is resilient performance that compounds over time rather than chasing isolated wins.
                </p>
              </section>

              {/* Core Values */}
              <section className="mb-10">
                <h3 className="mb-4 text-xl font-black uppercase tracking-tight text-[#1a1a2e]">
                  Core Values
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-base font-black text-neutral-900">Clarity</h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Focus on timeless opportunities and real problems.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-neutral-900">Discipline</h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Consistent execution inspired by structured thinking.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-neutral-900">Integrity</h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Trust built through honest promises and delivery.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-neutral-900">Impact</h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Measurable value for students, customers, teams, and communities.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-base font-black text-neutral-900">Legacy</h4>
                    <p className="mt-1.5 text-base leading-relaxed text-neutral-600">
                      Institutions designed to endure.
                    </p>
                  </div>
                </div>
              </section>

              {/* Closing */}
              <section className="mb-10">
                <p className="text-base leading-relaxed text-neutral-600">
                  Guided by the monk philosophy of focused, patient mastery, we build brands and businesses with soul and substance.
                </p>
                <p className="mt-3 text-base leading-relaxed text-neutral-600">
                  BrandMonk is more than a group of companies — it is a living system creating opportunities, delivering excellence, and shaping a better way of doing business in India.
                </p>
              </section>

              {/* CTA */}
              <section className="mb-10">
                <p className="text-base font-bold text-[#1a1a2e]">
                  Ready to create lasting value?
                </p>
              </section>

              {/* Signature */}
              <div ref={signatureRef} className="mt-8">
                <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-neutral-400">
                  Signature
                </p>
                <div
                  key={signatureKey}
                  className={`w-full max-w-[400px] transition-opacity duration-700 ${signatureVisible ? "opacity-100 is-signature-written" : "opacity-0"}`}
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
                        {[0, 1, 2, 3].map((i) => (
                          <rect
                            key={i}
                            className={`signature-reveal signature-reveal-strip-${i}`}
                            x={i * 250}
                            y="0"
                            width="400"
                            height="220"
                          />
                        ))}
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

        /* 4 wide overlapping strips — slow smooth reveal for realistic handwriting */
        .is-signature-written .signature-reveal-strip-0 { animation: reveal-signature-word 2.2s cubic-bezier(0.45, 0, 0.15, 1) 0.0s forwards; }
        .is-signature-written .signature-reveal-strip-1 { animation: reveal-signature-word 2.2s cubic-bezier(0.45, 0, 0.15, 1) 0.45s forwards; }
        .is-signature-written .signature-reveal-strip-2 { animation: reveal-signature-word 2.2s cubic-bezier(0.45, 0, 0.15, 1) 0.9s forwards; }
        .is-signature-written .signature-reveal-strip-3 { animation: reveal-signature-word 2.2s cubic-bezier(0.45, 0, 0.15, 1) 1.35s forwards; }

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
