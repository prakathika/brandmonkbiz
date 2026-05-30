"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { CursorMode } from "./CustomCursor";

interface NavbarProps {
  theme: "dark" | "light";
  setTheme: (theme: "dark" | "light") => void;
  setCursorMode: (mode: CursorMode) => void;
  visibleSections: Record<string, boolean>;
  galleryEnlarged: boolean;
}

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Founder", href: "#founder" },
  { label: "Business", href: "#business" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ theme, setTheme }: NavbarProps) {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-40 px-6 py-5 md:px-10 flex items-center justify-center border-b backdrop-blur-md transition-colors duration-500 ${
        theme === "light"
          ? "bg-stone-100/80 border-black/10 text-black"
          : "bg-[#0d0d0d]/80 border-white/[0.05] text-white"
      }`}
    >
      {/* Left: text-only brand */}
      <span className="absolute left-6 md:left-10 font-black text-sm tracking-[0.15em] uppercase">
        BM.BIZ
      </span>

      {/* Center: horizontal nav links */}
      <div className="hidden md:flex items-center gap-6">
        {navLinks.map((link) => {
          const isAnchor = link.href.startsWith("#");
          const Comp = isAnchor ? "a" : Link;
          return (
            <Comp
              key={link.href}
              href={link.href}
              onClick={(e: any) => isAnchor && handleScroll(e, link.href)}
              className={`font-sans text-[13px] font-black tracking-[0.22em] uppercase transition-colors hover:text-[#F5A800] ${
                theme === "light" ? "text-neutral-600" : "text-neutral-400"
              }`}
            >
              {link.label.toUpperCase()}
            </Comp>
          );
        })}
      </div>

      {/* Right: theme toggle */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className={`absolute right-6 md:right-10 w-12 h-6 rounded-full p-0.5 transition-colors cursor-pointer border ${
          theme === "light" ? "bg-stone-200 border-black/10" : "bg-neutral-900 border-white/10"
        }`}
      >
        <motion.div
          layout
          className={`w-[18px] h-[18px] rounded-full shadow-md ${
            theme === "light" ? "bg-black" : "bg-white"
          }`}
          animate={{ x: theme === "light" ? 22 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      </button>
    </nav>
  );
}
