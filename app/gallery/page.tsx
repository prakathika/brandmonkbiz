"use client";

import { useState } from "react";
import Link from "next/link";
import DomeGallery, { ImageItem } from "@/components/DomeGallery";
import CustomCursor from "@/components/CustomCursor";
import { motion } from "framer-motion";

const galleryImages: ImageItem[] = [
  { src: "/gallery/img  (1).webp", alt: "Brandmonk Identity 1" },
  { src: "/gallery/img  (2).webp", alt: "Brandmonk Identity 2" },
  { src: "/gallery/img  (3).webp", alt: "Brandmonk Identity 3" },
  { src: "/gallery/img  (4).webp", alt: "Brandmonk Identity 4" },
  { src: "/gallery/img  (5).webp", alt: "Brandmonk Identity 5" },
  { src: "/gallery/img  (6).webp", alt: "Brandmonk Identity 6" },
  { src: "/gallery/img  (7).webp", alt: "Brandmonk Identity 7" },
  { src: "/gallery/img  (8).webp", alt: "Brandmonk Identity 8" },
  { src: "/gallery/img  (9).webp", alt: "Brandmonk Identity 9" },
  { src: "/gallery/img  (10).webp", alt: "Brandmonk Identity 10" },
  { src: "/gallery/img  (11).webp", alt: "Brandmonk Identity 11" },
  { src: "/gallery/img  (12).webp", alt: "Brandmonk Identity 12" },
  { src: "/gallery/img  (13).webp", alt: "Brandmonk Identity 13" },
  { src: "/gallery/img  (14).webp", alt: "Brandmonk Identity 14" },
  { src: "/gallery/img  (15).webp", alt: "Brandmonk Identity 15" },
  { src: "/gallery/img  (16).webp", alt: "Brandmonk Identity 16" },
  { src: "/gallery/img  (17).webp", alt: "Brandmonk Identity 17" },
  { src: "/gallery/img  (18).webp", alt: "Brandmonk Identity 18" },
  { src: "/gallery/img  (19).webp", alt: "Brandmonk Identity 19" },
  { src: "/gallery/img  (20).webp", alt: "Brandmonk Identity 20" },
  { src: "/gallery/img  (21).webp", alt: "Brandmonk Identity 21" },
  { src: "/gallery/img  (22).webp", alt: "Brandmonk Identity 22" },
  { src: "/gallery/img  (23).webp", alt: "Brandmonk Identity 23" },
  { src: "/gallery/img  (24).webp", alt: "Brandmonk Identity 24" },
  { src: "/gallery/img  (25).webp", alt: "Brandmonk Identity 25" },
  { src: "/gallery/img  (26).webp", alt: "Brandmonk Identity 26" },
  { src: "/gallery/img  (27).webp", alt: "Brandmonk Identity 27" },
  { src: "/gallery/img  (28).webp", alt: "Brandmonk Identity 28" },
  { src: "/gallery/img  (29).webp", alt: "Brandmonk Identity 29" },
  { src: "/gallery/img  (30).webp", alt: "Brandmonk Identity 30" },
  { src: "/gallery/img  (31).webp", alt: "Brandmonk Identity 31" },
  { src: "/gallery/img  (32).webp", alt: "Brandmonk Identity 32" },
  { src: "/gallery/img  (33).webp", alt: "Brandmonk Identity 33" }
];

export default function GalleryPage() {
  const [isEnlarged, setIsEnlarged] = useState(false);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden font-sans text-white">
      {/* UNIFIED CUSTOM CURSOR */}
      <CustomCursor mode={isEnlarged ? "dot" : "view"} />

      {/* 3D DOME GALLERY WRAPPER */}
      <div className="absolute inset-0 w-full h-full z-0">
        <DomeGallery 
          images={galleryImages}
          fit={0.65}
          minRadius={700}
          maxRadius={1400}
          imageBorderRadius="12px"
          openedImageBorderRadius="24px"
          grayscale={true}
          overlayBlurColor="#000000"
          openedImageWidth="360px"
          openedImageHeight="360px"
          onEnlargeChange={setIsEnlarged}
        />
      </div>

      {/* OVERLAY NAVIGATION HEADER */}
      <header className="absolute top-0 left-0 w-full z-10 p-6 md:p-8 flex items-center justify-between pointer-events-none">
        {/* Back Link */}
        <Link 
          href="/" 
          className="pointer-events-auto flex items-center gap-2.5 text-xs font-semibold tracking-widest uppercase border border-white/[0.08] hover:border-white/20 text-neutral-400 hover:text-white px-5 py-3 rounded-full bg-neutral-900/40 backdrop-blur transition-all duration-300"
        >
          <svg 
            viewBox="0 0 24 24" 
            strokeWidth="2.5" 
            stroke="currentColor" 
            className="w-4 h-4"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Home
        </Link>

        {/* Title */}
        <div className="text-right">
          <h1 className="text-sm md:text-base font-black tracking-[0.3em] uppercase text-white">
            Gallery
          </h1>
          <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-semibold mt-0.5">
            Brandmonk Showcase
          </p>
        </div>
      </header>

      {/* INSTRUCTIONS ON FOOTER */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 pointer-events-none text-center">
        <p className="text-[10px] tracking-[0.25em] uppercase text-neutral-500 font-medium bg-neutral-950/60 border border-white/[0.03] backdrop-blur-md px-5 py-2.5 rounded-full">
          Drag to explore • Click image to zoom
        </p>
      </div>
    </div>
  );
}
