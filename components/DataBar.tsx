"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const metrics = [
  { value: "24", label: "Years" },
  { value: "6", label: "Industries" },
  { value: "1+", label: "Professionals Empowered" },
  { value: "10+", label: "Countries" },
  { value: "1", label: "Philosophy" },
];

function CountUpValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : value;
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      const duration = 1800;
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        setDisplay(Math.round(eased * target));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        run();
      } else {
        cancelAnimationFrame(raf);
        setDisplay(0);
      }
    }, { threshold: 0.4 });

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function DataBar() {
  return (
    <div id="data-bar" className="w-full shrink-0 bg-white">
      <h2 className="px-6 pb-5 pt-6 text-3xl font-black uppercase leading-none tracking-tight text-black sm:px-10 sm:text-5xl lg:px-24 lg:pb-8 lg:pt-10 lg:text-7xl">
        Data Bar
      </h2>
      <div className="px-4 pb-4 sm:px-10 sm:pb-6 lg:px-24 lg:pb-8">
        <div className="grid w-full grid-cols-2 overflow-hidden rounded-2xl border-2 border-white bg-black sm:grid-cols-3 sm:rounded-3xl lg:grid-cols-5">
          {metrics.map((metric, index) => (
            <motion.article
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.32, 0.72, 0, 1] }}
              className={`flex min-h-[100px] flex-col items-center justify-center bg-black px-1.5 py-4 text-center sm:min-h-[150px] sm:px-4 sm:py-6 lg:min-h-[180px] ${index < metrics.length - 1 ? "border-r border-white/10" : ""}`}
            >
              <p className="text-2xl font-black leading-none tracking-tight text-white sm:text-5xl lg:text-6xl">
                <CountUpValue value={metric.value} />
              </p>
              <h3 className="mt-2 text-[8px] font-bold uppercase tracking-[0.14em] text-[#f6efe3] sm:mt-3 sm:text-[9px] sm:tracking-[0.24em] lg:text-[11px]">
                {metric.label}
              </h3>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
