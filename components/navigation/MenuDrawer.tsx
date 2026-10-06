"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export type FamilyTreeMenuAction = "home" | "tree" | "characters" | "timeline" | "about";

interface MenuDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (action: FamilyTreeMenuAction) => void;
}

const items: { label: string; action: FamilyTreeMenuAction }[] = [
  { label: "Home", action: "home" },
  { label: "Family tree", action: "tree" },
  { label: "Characters", action: "characters" },
  { label: "Timeline", action: "timeline" },
  { label: "About", action: "about" },
];

export default function MenuDrawer({ open, onClose, onSelect }: MenuDrawerProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<HTMLButtonElement[]>([]);

  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    if (!overlay || !panel) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reducedMotion ? 0 : 0.65;
    const timeline = gsap.timeline();

    if (open) {
      timeline
        .to(overlay, { autoAlpha: 1, duration: duration * 0.7, ease: "power2.out" })
        .to(panel, { xPercent: 0, duration, ease: "power3.inOut" }, "<")
        .to(itemRefs.current, { autoAlpha: 1, y: 0, duration: duration * 0.55, stagger: reducedMotion ? 0 : 0.075, ease: "power2.out" }, "-=0.2");
    } else {
      timeline
        .to(itemRefs.current, { autoAlpha: 0, y: 8, duration: reducedMotion ? 0 : 0.15, stagger: 0.02 })
        .to(panel, { xPercent: -102, duration, ease: "power2.in" }, "<")
        .to(overlay, { autoAlpha: 0, duration: duration * 0.7 }, "-=0.12");
    }

    return () => { timeline.kill(); };
  }, [open]);

  return (
    <div ref={overlayRef} className="tree-menu-overlay fixed inset-0 z-50 invisible opacity-0" aria-hidden={!open}>
      <button type="button" className="absolute inset-0 h-full w-full bg-black/75 backdrop-blur-sm" aria-label="Close menu" onClick={onClose} tabIndex={open ? 0 : -1} />
      <nav ref={panelRef} style={{ transform: "translateX(-102%)" }} className="tree-menu-panel absolute inset-y-0 left-0 flex w-[min(420px,88vw)] flex-col justify-center border-r border-white/10 bg-[#090a0a]/95 px-10 sm:px-16" aria-label="Family tree navigation">
        <p className="mb-12 text-[9px] uppercase tracking-[0.38em] text-[#c6b58e]/60">Navigate the archive</p>
        <div className="flex flex-col items-start gap-5">
          {items.map((item, index) => (
            <button
              key={item.action}
              ref={(element) => { if (element) itemRefs.current[index] = element; }}
              type="button"
              tabIndex={open ? 0 : -1}
              onClick={() => onSelect(item.action)}
              className="tree-menu-item translate-y-4 text-left text-2xl font-light uppercase tracking-[0.14em] text-white/70 opacity-0 transition-colors hover:text-[#eee5d4] sm:text-3xl"
            >
              {item.label}
            </button>
          ))}
        </div>
        <button type="button" onClick={onClose} tabIndex={open ? 0 : -1} className="absolute right-6 top-6 p-3 text-white/45 transition hover:text-white" aria-label="Close navigation">
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.2"><path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" /></svg>
        </button>
      </nav>
    </div>
  );
}
