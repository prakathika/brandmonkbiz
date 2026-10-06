"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

const videos = [
  "/videos/social-1.mp4",
  "/videos/social-2.mp4",
  "/videos/social-3.mp4",
  "/videos/social-4.mp4",
  "/videos/social-5.mp4",
];

function VideoCard({ src, index }: { src: string; index: number }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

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
      className="group relative aspect-[9/16] h-full max-h-[58vh] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-neutral-900 sm:max-h-[64vh] lg:h-auto lg:max-h-none lg:w-full lg:shrink"
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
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
  return (
    <section
      id="social"
      className="snap-section relative flex h-[100dvh] w-full flex-col overflow-hidden bg-black text-white"
    >
      <div className="px-6 pt-10 sm:px-10 lg:px-16 lg:pt-12">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
          className="text-3xl font-black uppercase leading-none tracking-tight text-white sm:text-5xl lg:text-7xl"
        >
          Bites from Social Media
        </motion.h2>
      </div>

      <div className="mt-6 flex min-h-0 flex-1 items-center gap-3 overflow-x-auto px-6 pb-8 no-scrollbar sm:mt-8 sm:gap-4 sm:px-10 lg:mt-10 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-16 lg:pb-12">
        {videos.map((src, index) => (
          <VideoCard key={src} src={src} index={index} />
        ))}
      </div>
    </section>
  );
}
