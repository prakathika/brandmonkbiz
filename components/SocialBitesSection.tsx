"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const videos = [
  "/videos/social-1.mp4",
  "/videos/social-2.mp4",
  "/videos/social-3.mp4",
  "/videos/social-4-new.mp4",
  "/videos/social-5.mp4",
];

function VideoCard({ src, index }: { src: string; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  const syncState = () => setPlaying(!(videoRef.current?.paused ?? true));

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.32, 0.72, 0, 1] }}
      data-card
      className="group relative aspect-[9/16] w-full flex-none snap-center snap-always overflow-hidden rounded-2xl border border-black/10 bg-neutral-900 shadow-md lg:h-auto lg:max-h-none lg:w-full lg:snap-align-none"
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={syncState}
        onPause={syncState}
        className="pointer-events-none h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="absolute bottom-3 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-white/25 bg-black/60 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100 hover:scale-110 hover:bg-black/80 focus-visible:opacity-100"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <rect x="6" y="4" width="4" height="16" rx="1" />
            <rect x="14" y="4" width="4" height="16" rx="1" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-current">
            <path d="M8 5.14v13.72c0 .8.87 1.3 1.56.88l10.5-6.86a1.04 1.04 0 0 0 0-1.76L9.56 4.26A1.03 1.03 0 0 0 8 5.14Z" />
          </svg>
        )}
      </button>
    </motion.div>
  );
}

export default function SocialBitesSection() {
  const rowRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    let io: IntersectionObserver | null = null;

    const setup = () => {
      if (!mq.matches) return;
      const cards = Array.from(row.querySelectorAll<HTMLElement>("[data-card]"));
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const v = e.target.querySelector("video");
          const i = cards.indexOf(e.target as HTMLElement);
          if (e.intersectionRatio >= 0.6) {
            v?.play();
            if (i >= 0) setActive(i);
          } else {
            v?.pause();
          }
        });
      }, { root: row, threshold: 0.6 });
      cards.forEach((c) => io!.observe(c));
    };

    const teardown = () => {
      io?.disconnect();
      io = null;
      // Restore desktop behavior — all videos autoplay.
      row.querySelectorAll("video").forEach((v) => v.play());
    };

    const onChange = () => {
      teardown();
      setup();
    };

    setup();
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      io?.disconnect();
    };
  }, []);

  return (
    <section
      id="social"
      className="snap-section safe-full relative flex w-full flex-col overflow-hidden bg-white text-black"
    >
      <div className="site-px pt-[calc(var(--header-h)+1rem)] lg:pt-12">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className="text-3xl font-black uppercase leading-none tracking-tight text-black sm:text-5xl lg:text-7xl"
        >
          Bites from Social Media
        </motion.h2>
      </div>

      <div
        ref={rowRef}
        className="social-scroller mt-4 flex min-h-0 flex-1 items-center gap-0 overflow-x-auto snap-x snap-mandatory overscroll-x-contain no-scrollbar [touch-action:pan-x_pan-y] sm:mt-6 lg:mt-10 lg:w-full lg:grid lg:grid-cols-5 lg:gap-4 lg:snap-none lg:overflow-visible lg:pb-12"
      >
        {videos.map((src, index) => (
          <VideoCard key={src} src={src} index={index} />
        ))}
      </div>

      {/* Mobile position indicator */}
      <div className="pb-5 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-black/40 lg:hidden">
        {active + 1} / {videos.length}
      </div>
    </section>
  );
}
