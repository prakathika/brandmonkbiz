"use client";

import { useState } from "react";
import Link from "next/link";
import DomeGallery, { ImageItem } from "@/components/DomeGallery";
import CustomCursor from "@/components/CustomCursor";
import { motion } from "framer-motion";

const galleryImages: ImageItem[] = [
  { src: "/gallery/img  (1).webp", alt: "Brandmonk Academy students in digital marketing training session, Coimbatore" },
  { src: "/gallery/img  (2).webp", alt: "BrandMonk Group team at corporate event, Coimbatore" },
  { src: "/gallery/img  (3).webp", alt: "Zutail professional pet grooming at customer doorstep, South India" },
  { src: "/gallery/img  (4).webp", alt: "Brandmonk Academy graduation ceremony with digital marketing certificates" },
  { src: "/gallery/img  (5).webp", alt: "Zika Design luxury interior bedroom project, Coimbatore" },
  { src: "/gallery/img  (6).webp", alt: "BrandMonk hospitality consulting team at restaurant planning session" },
  { src: "/gallery/img  (7).webp", alt: "Arunkumar Visweswaran, Founder of BrandMonk Group, Coimbatore" },
  { src: "/gallery/img  (8).webp", alt: "Digital Learners Hub online education platform launch event" },
  { src: "/gallery/img  (9).webp", alt: "Zutail pet care branch opening with team, Madurai" },
  { src: "/gallery/img  (10).webp", alt: "Zika Design modular kitchen interior project, South India" },
  { src: "/gallery/img  (11).webp", alt: "Brandmonk Academy classroom with AI marketing tools, Coimbatore" },
  { src: "/gallery/img  (12).webp", alt: "Gradezze college admission guidance session with counselors" },
  { src: "/gallery/img  (13).webp", alt: "BrandMonk Group office interior at R.S. Puram, Coimbatore" },
  { src: "/gallery/img  (14).webp", alt: "Restaurant consulting kitchen design review with chefs" },
  { src: "/gallery/img  (15).webp", alt: "Zutail happy pet customer after doorstep grooming service" },
  { src: "/gallery/img  (16).webp", alt: "Brandmonk Academy student portfolio showcase event" },
  { src: "/gallery/img  (17).webp", alt: "Zika Design full home interior project living room, Coimbatore" },
  { src: "/gallery/img  (18).webp", alt: "BrandMonk Group team building workshop, Coimbatore" },
  { src: "/gallery/img  (19).webp", alt: "Digital Learners Hub students in multilingual online class" },
  { src: "/gallery/img  (20).webp", alt: "Brandmonk Consulting restaurant menu engineering session" },
  { src: "/gallery/img  (21).webp", alt: "Zutail pet groomer with happy dog client, South India" },
  { src: "/gallery/img  (22).webp", alt: "Gradezze students celebrating college admission success" },
  { src: "/gallery/img  (23).webp", alt: "Zika Design false ceiling work in residential project" },
  { src: "/gallery/img  (24).webp", alt: "Brandmonk Academy faculty conducting digital marketing workshop" },
  { src: "/gallery/img  (25).webp", alt: "BrandMonk Group brand launch event, Coimbatore" },
  { src: "/gallery/img  (26).webp", alt: "Restaurant consulting team at new restaurant opening" },
  { src: "/gallery/img  (27).webp", alt: "Zutail pet care donation drive for rescue shelters" },
  { src: "/gallery/img  (28).webp", alt: "Arunkumar Visweswaran speaking at business conference, Tamil Nadu" },
  { src: "/gallery/img  (29).webp", alt: "Zika Design bedroom interior with custom furnishings" },
  { src: "/gallery/img  (30).webp", alt: "Brandmonk Academy AI-integrated marketing lab, Coimbatore" },
  { src: "/gallery/img  (31).webp", alt: "BrandMonk Group diverse team meeting at headquarters" },
  { src: "/gallery/img  (32).webp", alt: "Digital Learners Hub certificate distribution ceremony" },
  { src: "/gallery/img  (33).webp", alt: "BrandMonk Group culture and workplace celebration, Coimbatore" }
];

export default function GalleryPage() {
  const [isEnlarged, setIsEnlarged] = useState(false);

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden font-sans text-white">
      {/* UNIFIED CUSTOM CURSOR */}
      <CustomCursor />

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
            Moments That Made Us
          </h1>
          <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-semibold mt-0.5">
            From branch openings to graduation days — the BrandMonk story, in pictures.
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
