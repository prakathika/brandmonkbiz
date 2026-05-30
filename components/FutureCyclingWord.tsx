"use client";

import { useEffect, useState } from "react";

const futureWords = [
  "create",
  "discover",
  "strategize",
  "ideate",
  "craft",
  "design",
  "build",
  "develop",
  "optimize",
];

type WordState = "idle" | "exiting" | "entering";

export default function FutureCyclingWord({ color = "currentColor" }: { color?: string }) {
  const [index, setIndex] = useState(0);
  const [wordState, setWordState] = useState<WordState>("idle");

  useEffect(() => {
    const swapWord = () => {
      setWordState("exiting");

      window.setTimeout(() => {
        setIndex((current) => (current + 1) % futureWords.length);
        setWordState("entering");

        window.requestAnimationFrame(() => {
          setWordState("idle");
        });
      }, 400);
    };

    const interval = window.setInterval(swapWord, 2000);
    return () => window.clearInterval(interval);
  }, []);

  const transform =
    wordState === "exiting"
      ? "translateY(-100%)"
      : wordState === "entering"
        ? "translateY(100%)"
        : "translateY(0)";

  return (
    <span
      className="inline-block overflow-hidden align-bottom"
      style={{ height: "1.05em", lineHeight: "1.05em" }}
    >
      <span
        className="block transition-all duration-[400ms] ease-in-out"
        style={{
          color,
          opacity: wordState === "exiting" ? 0 : 1,
          transform,
        }}
      >
        {futureWords[index]}
      </span>
    </span>
  );
}
