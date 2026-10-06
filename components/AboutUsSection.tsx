"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const storyParagraphs = [
  "It started in 2002 with a single goal: taking Indian cuisine global. We spent our first nine years on the front lines with Tuscany Pizza and Zucca Pizzeria, until a 2019 trademark challenge erased our brand identity overnight. That loss taught us a hard truth: great products mean nothing without unbreakable systems. We rebuilt by solving that exact problem, creating BOCS Pizza to be resilient and ruthlessly efficient. But scaling it exposed new bottlenecks. Rather than relying on outside help, we discovered new problems worth solving and just kept building.",
  "To run our own brands smoothly, we created our own restaurant blueprints and AI workflows. We then started Restaurant Consulting and pickMyAIAgent to share our hospitality playbooks and AI tools with other founders. Today, from R.S. Puram, Coimbatore, Brand Monk Group operates as a connected engine of eight brands. We survived twenty four years by solving our own roadblocks and now, we use those battle-tested tools to drive growth for others.",
];

// Rebuilds a paragraph as masked lines of whole-word spans: first wrap each
// word in a nowrap inline-block (spaces stay normal text, so wrapping is
// natural), then group words by rendered line into overflow-hidden wrappers.
// The reveal wipes each line left-to-right — like handwriting across the page.
function splitWordLines(el: HTMLElement): HTMLSpanElement[] {
  const text = el.textContent || "";
  el.textContent = "";
  const wordSpans: HTMLSpanElement[] = [];
  for (const token of text.split(/(\s+)/)) {
    if (!token) continue;
    if (/^\s+$/.test(token)) {
      el.appendChild(document.createTextNode(" "));
    } else {
      const s = document.createElement("span");
      s.style.display = "inline-block";
      s.style.whiteSpace = "nowrap";
      s.textContent = token;
      el.appendChild(s);
      wordSpans.push(s);
    }
  }

  const lines: HTMLSpanElement[][] = [];
  let top = -1;
  for (const s of wordSpans) {
    if (!lines.length || Math.abs(s.offsetTop - top) > 2) {
      lines.push([]);
      top = s.offsetTop;
    }
    lines[lines.length - 1].push(s);
  }

  el.textContent = "";
  return lines.map((lineWords) => {
    const wrap = document.createElement("span");
    wrap.style.display = "block";
    wrap.style.overflow = "hidden";
    const inner = document.createElement("span");
    inner.className = "story-line";
    inner.style.display = "inline-block";
    lineWords.forEach((w, i) => {
      inner.appendChild(w);
      if (i < lineWords.length - 1) inner.appendChild(document.createTextNode(" "));
    });
    wrap.appendChild(inner);
    el.appendChild(wrap);
    return inner;
  });
}

export default function AboutUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const content = contentRef.current;
    const circle = circleRef.current;
    if (!section || !stage || !content || !circle) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      const geometry = () => {
        const width = stage.clientWidth;
        const height = stage.clientHeight;
        return { cx: width / 2, cy: height, startRadius: width / 2, endRadius: Math.hypot(width / 2, height) + 80 };
      };

      const setCircle = (radius?: number) => {
        const { cx, cy, startRadius } = geometry();
        gsap.set(circle, { attr: { cx, cy, r: radius ?? startRadius } });
      };

      setCircle();
      gsap.set(circle, { attr: { fill: "#ffffff" } });
      gsap.set(content, { autoAlpha: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 24 });

      if (reducedMotion) {
        gsap.set(circle, { autoAlpha: 0 });
        return;
      }

      const reveal = { r: geometry().startRadius };
      let lineEls: HTMLSpanElement[] = [];
      let timeline: gsap.core.Timeline;
      let inView = false;

      const splitAll = () => {
        lineEls = [];
        content.querySelectorAll<HTMLElement>(".story-para").forEach((p) => {
          lineEls.push(...splitWordLines(p));
        });
        gsap.set(lineEls, { clipPath: "inset(0 100% 0 0)" });
      };

      const buildTimeline = () => {
        timeline = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
        timeline
          // The half-circle rises from the bottom edge and covers the screen.
          .to(reveal, {
            r: () => geometry().endRadius,
            duration: 0.7,
            ease: "power1.inOut",
            onUpdate: () => setCircle(reveal.r),
          })
          // The shape becomes the white page behind the story.
          .to(circle, { attr: { fill: "#ffffff" }, duration: 0.55 }, "-=0.12")
          .to(content, { autoAlpha: 1, y: 0, duration: 0.5 }, "<0.18")
          // Each line is written on left to right, one after another.
          .to(lineEls, { clipPath: "inset(0 0% 0 0)", duration: 1.2, stagger: 1.2, ease: "none" }, "-=0.15");
      };

      splitAll();
      buildTimeline();

      const observer = new IntersectionObserver(([entry]) => {
        const ratio = entry.intersectionRatio;
        if (!inView && ratio >= 0.85) {
          // Section entered — the half-circle rises and reveals the story.
          inView = true;
          timeline.restart();
        } else if (inView && ratio <= 0.4) {
          // Section leaving — the circle sinks back so it can rise again.
          inView = false;
          timeline.reverse();
        }
      }, { threshold: [0, 0.4, 0.85, 1] });

      observer.observe(section);

      // Re-split lines and rebuild the reveal when the layout width changes.
      let resizeTimer = 0;
      const onResize = () => {
        clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          splitAll();
          timeline.kill();
          buildTimeline();
          if (inView) timeline.progress(1);
          else setCircle();
        }, 250);
      };
      window.addEventListener("resize", onResize);

      return () => {
        observer.disconnect();
        clearTimeout(resizeTimer);
        window.removeEventListener("resize", onResize);
      };
    }, stage);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative h-screen w-full overflow-hidden bg-black text-white snap-section"
    >
      <div
        ref={stageRef}
        className="relative flex min-h-[100dvh] w-full items-start justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/DSC01858.JPG')" }}
      >
        <div className="absolute inset-0 z-[1] bg-black/55" />
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible" aria-hidden="true">
          <circle ref={circleRef} cx="0" cy="0" r="0" fill="#ffffff" fillOpacity="0.18" />
        </svg>

        <div ref={contentRef} className="relative z-20 mx-auto w-full px-0 pb-8 pt-12 text-center sm:pt-16">
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Our Story
          </h2>

          <div className="mt-[clamp(16rem,36vh,27rem)] w-full rounded-[24px] border border-white/20 bg-white/[0.08] p-3 text-left shadow-2xl backdrop-blur-xl sm:p-5 lg:p-6">
            <div className="flex w-full flex-col gap-6 text-sm leading-relaxed text-white/90 sm:gap-8 sm:text-base sm:leading-[1.75] lg:text-lg lg:leading-[1.7]">
              {storyParagraphs.map((paragraph, index) => (
                <p key={index} className="story-para w-full break-normal hyphens-none">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
