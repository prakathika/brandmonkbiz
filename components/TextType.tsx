"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface TextTypeProps {
  text: string;
  className?: string;
  cursorClassName?: string;
  speed?: number; // words per second
  delay?: number;
  onComplete?: () => void;
}

export default function TextType({
  text,
  className = "",
  cursorClassName = "",
  speed = 3,
  delay = 0,
  onComplete,
}: TextTypeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  const words = text.split(" ");

  useEffect(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const container = containerRef.current;
    const cursor = cursorRef.current;
    if (!container || !cursor) return;

    const wordEls = container.querySelectorAll<HTMLSpanElement>(".type-word");
    wordEls.forEach((el) => {
      gsap.set(el, { opacity: 0 });
    });

    const tl = gsap.timeline({ delay: delay / 1000 });

    wordEls.forEach((el, i) => {
      tl.to(
        el,
        {
          opacity: 1,
          duration: 0.08,
          ease: "none",
        },
        i / speed
      );
    });

    tl.call(() => {
      gsap.to(cursor, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
      });
      onComplete?.();
    });

    return () => {
      tl.kill();
    };
  }, [words.length, speed, delay, onComplete]);

  return (
    <div ref={containerRef} className={`inline ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="type-word inline-block mr-[0.25em]">
          {word}
        </span>
      ))}
      <span
        ref={cursorRef}
        className={`inline-block w-[2px] h-[1em] bg-current ml-[2px] align-middle ${cursorClassName}`}
      />
    </div>
  );
}
