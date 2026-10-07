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
  // Always re-split from the original text: line-boundary spaces are dropped
  // by the first split, so splitting the live DOM again would merge words.
  if (!el.dataset.originalText) el.dataset.originalText = el.textContent || "";
  const text = el.dataset.originalText;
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
  return lines.map((lineWords, lineIndex) => {
    const wrap = document.createElement("span");
    wrap.className = "story-line";
    wrap.style.display = "block";
    wrap.style.overflow = "hidden";
    if (lineIndex === lines.length - 1) wrap.classList.add("story-line-last");
    lineWords.forEach((w, i) => {
      wrap.appendChild(w);
      if (i < lineWords.length - 1) wrap.appendChild(document.createTextNode(" "));
    });
    el.appendChild(wrap);
    return wrap;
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
      gsap.set(content, { autoAlpha: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 24 });

      let lineEls: HTMLSpanElement[] = [];
      let timeline: gsap.core.Timeline;
      let inView = false;

      const splitAll = () => {
        lineEls = [];
        content.querySelectorAll<HTMLElement>(".story-para").forEach((p) => {
          lineEls.push(...splitWordLines(p));
        });
      };

      const buildTimeline = () => {
        const reveal = { r: geometry().startRadius };
        timeline = gsap.timeline({ paused: true, defaults: { ease: "power2.out" } });
        timeline
          // The half-circle rises from the bottom edge and covers the screen.
          .to(reveal, {
            r: () => geometry().endRadius,
            duration: 0.45,
            ease: "power1.inOut",
            onUpdate: () => setCircle(reveal.r),
          })
          // The shape becomes the white page behind the story.
          .to(circle, { attr: { fill: "#ffffff" }, duration: 0.25 }, "-=0.05")
          // Content appears the moment the circle has covered the screen.
          .to(content, { autoAlpha: 1, y: 0, duration: 0.25 }, "<0");
      };

      splitAll();

      if (reducedMotion) {
        gsap.set(circle, { autoAlpha: 0 });
        gsap.set(stage, { backgroundColor: "#ffffff" });
        return;
      }

      buildTimeline();

      // Fire when ~85% of the *visible part* is on screen. On mobile the
      // section is taller than the viewport, so we measure against the
      // smaller of the two — equivalent to the old 85% rule on desktop.
      const observer = new IntersectionObserver(([entry]) => {
        const base = Math.min(section.offsetHeight, window.innerHeight);
        const covered = entry.intersectionRect.height / base;
        if (!inView && covered >= 0.85) {
          // Section entered — the half-circle rises and reveals the story.
          inView = true;
          timeline.restart();
        } else if (inView && covered <= 0.05) {
          // Section fully out of view — reset so it can rise again on return.
          inView = false;
          timeline.reverse();
        }
      }, { threshold: Array.from({ length: 21 }, (_, i) => i * 0.05) });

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
      className="safe-full relative w-full overflow-hidden bg-white text-black snap-section"
    >
      <div
        ref={stageRef}
        className="safe-full relative flex w-full items-start justify-center overflow-hidden bg-black"
      >
        <svg className="pointer-events-none absolute inset-0 z-10 h-full w-full overflow-visible" aria-hidden="true">
          <circle ref={circleRef} cx="0" cy="0" r="0" fill="#ffffff" />
        </svg>

        <div ref={contentRef} className="site-px safe-full relative z-20 mx-auto flex w-full flex-col pb-10 pt-12 text-center sm:pt-16">
          <h2 className="text-4xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-6xl xl:text-7xl">
            Our Story
          </h2>

          <div className="mt-10 w-full text-center sm:mt-14 lg:mt-16">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 text-base leading-relaxed text-black/80 sm:gap-8 sm:text-lg sm:leading-[1.7] lg:text-xl lg:leading-[1.65]">
              {storyParagraphs.map((paragraph, index) => (
                <p key={index} className="story-para w-full break-normal hyphens-none text-justify">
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
