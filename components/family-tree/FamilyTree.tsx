"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { characters, type FamilyTreeCharacter } from "@/data/familyTree";
import AtmosphericBackground from "./AtmosphericBackground";
import CharacterDetails from "./CharacterDetails";
import TreeCanvas from "./TreeCanvas";
import FamilyTreeHeader from "@/components/navigation/FamilyTreeHeader";
import MenuDrawer, { type FamilyTreeMenuAction } from "@/components/navigation/MenuDrawer";

export default function FamilyTree() {
  const sectionRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<FamilyTreeCharacter | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const interfaceElements = section.querySelectorAll<HTMLElement>(".tree-interface");
    const intro = gsap.fromTo(interfaceElements,
      { autoAlpha: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 10 },
      { autoAlpha: 1, y: 0, duration: reducedMotion ? 0 : 1.15, stagger: reducedMotion ? 0 : 0.12, delay: reducedMotion ? 0 : 0.45, ease: "power2.out" }
    );
    return () => { intro.kill(); };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const navigate = (action: FamilyTreeMenuAction) => {
    setMenuOpen(false);
    if (action === "characters") {
      setSelectedCharacter(characters[0]);
      return;
    }
    if (action === "timeline") {
      setSelectedCharacter(characters[characters.length - 1]);
      return;
    }
    const targetId = action === "home" ? "hero-section" : action === "about" ? "about" : "family-tree";
    window.setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" }), 220);
  };

  return (
    <section ref={sectionRef} id="family-tree" className="family-tree-section snap-section relative h-screen h-[100dvh] w-full overflow-hidden bg-[#070808] text-white">
      <AtmosphericBackground />
      <div className="tree-vignette pointer-events-none absolute inset-0 z-[2]" />
      <div className="tree-interface relative z-[3] h-full">
        <FamilyTreeHeader
          onOpenMenu={() => setMenuOpen(true)}
          onContinue={() => document.getElementById("gallery")?.scrollIntoView({ behavior: "smooth" })}
        />
        <div className="pointer-events-none absolute left-6 top-[96px] z-10 sm:left-10">
          <p className="text-[8px] uppercase tracking-[0.34em] text-white/30">A study in connection</p>
          <p className="mt-2 text-[9px] uppercase tracking-[0.22em] text-white/45">Move to drift <span className="mx-1 text-white/20">·</span> Horizontal drag to pan</p>
          <p className="mt-1 text-[9px] uppercase tracking-[0.22em] text-white/45">Vertical drag or Ctrl + wheel to zoom <span className="mx-1 text-white/20">·</span> Scroll to navigate</p>
        </div>
        <TreeCanvas
          selectedId={selectedCharacter?.id ?? null}
          onSelect={setSelectedCharacter}
        />
        <CharacterDetails character={selectedCharacter} onClose={() => setSelectedCharacter(null)} />
      </div>
      <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} onSelect={navigate} />
    </section>
  );
}
