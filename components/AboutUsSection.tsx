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
          className={`fixed right-0 top-0 h-screen w-1/2 overflow-hidden bg-white text-black shadow-2xl transition-transform duration-[450ms] ease-[cubic-bezier(0.32,0.72,0,1)] ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div ref={drawerScrollRef} className="relative h-full overflow-y-auto overscroll-contain px-6 py-6 md:px-12 md:py-10">
            <button
              type="button"
              aria-label="Close About Us drawer"
              onClick={onDrawerClose}
              className="sticky top-0 z-10 ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-xl font-black leading-none text-black transition-colors hover:bg-black hover:text-white cursor-pointer"
            >
              ×
            </button>

            <div className="mt-10 min-h-[125vh] space-y-6 pb-24">
              <span className="block text-xs font-bold uppercase tracking-[0.3em] text-neutral-500">
                Who We Are
              </span>
              <h2 id="about-drawer-title" className="font-sans text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl">
                THE OPERATING SYSTEM FOR THE CREATOR ECOSYSTEM
              </h2>
              <p className="text-sm font-medium leading-relaxed md:text-base">
                Creators enter our ecosystem through any pillar; we help them scale across all.
              </p>
              <ul className="space-y-3 text-sm font-medium leading-relaxed md:text-base">
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[#F5A800]">-</span>
                  <span>
                    <strong>Creator Media:</strong> Amplifying reach, influence, and trust
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[#F5A800]">-</span>
                  <span>
                    <strong>Creator Community:</strong> Transforming audiences into connected tribes
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 text-[#F5A800]">-</span>
                  <span>
                    <strong>Creator Products:</strong> Providing creators with the infrastructure to build and back aligned products and ventures
                  </span>
                </li>
              </ul>
              <p className="text-sm font-medium leading-relaxed md:text-base">
                Powered by Creator Technology that turns creative instinct into data-driven decisions.
              </p>
              <p className="text-sm font-medium leading-relaxed md:text-base">
                Our integrated ecosystem puts trusted individuals at the centre of the three forces that shape our world: what we know, how we gather and what we build. This is how the world comes back together.
              </p>
              <p className="text-sm font-bold leading-relaxed md:text-base">
                Our mission is to accelerate the journey back to human.
              </p>

              <div ref={signatureRef} className="mt-20 border-t border-black/10 pt-10">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-neutral-500">
                  Signed by
                </p>
                <div
                  className={`mt-5 w-full max-w-[420px] ${signatureVisible ? "is-signature-written" : ""}`}
                  aria-label="Arunkumar signature"
                >
                  <svg
                    viewBox="0 0 760 220"
                    className="h-auto w-full"
                    fill="none"
                    role="img"
                    aria-labelledby="arunkumar-signature-title"
                  >
                    <title id="arunkumar-signature-title">Arunkumar handwritten signature</title>
                    <defs>
                      <clipPath id="arunkumar-signature-reveal">
                        <rect className="signature-reveal signature-reveal-name" x="0" y="0" width="760" height="220" />
                      </clipPath>
                    </defs>
                    <text
                      clipPath="url(#arunkumar-signature-reveal)"
                      x="26"
                      y="130"
                      className="signature-word"
                    >
                      Arunkumar
                    </text>
                    <path
                      className="signature-underline"
                      pathLength="1"
                      d="M315 159 C390 188 520 181 646 154"
                    />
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
        .signature-word {
          fill: #111111;
          stroke: rgba(17, 17, 17, 0.2);
          stroke-width: 0.35px;
          paint-order: stroke fill;
          font-family: "Lucida Handwriting", "Segoe Script", "Brush Script MT", "Apple Chancery", cursive;
          font-size: 106px;
          font-style: italic;
          font-weight: 400;
          letter-spacing: 0;
          filter: drop-shadow(0 1px 0 rgba(0, 0, 0, 0.08));
          transform: rotate(-2deg);
          transform-origin: 28px 122px;
        }

        .signature-reveal {
          transform-box: fill-box;
          transform-origin: left center;
          transform: scaleX(0);
        }

        .signature-underline {
          stroke: #111111;
          stroke-width: 3.25;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          opacity: 0.82;
        }

        .is-signature-written .signature-reveal-name {
          animation: reveal-signature-word 2.65s cubic-bezier(0.32, 0.02, 0.12, 1) forwards;
        }

        .is-signature-written .signature-underline {
          animation: draw-signature-underline 0.75s cubic-bezier(0.24, 0.66, 0.2, 1) 2.22s forwards;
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

        @keyframes draw-signature-underline {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </>
  );
}
