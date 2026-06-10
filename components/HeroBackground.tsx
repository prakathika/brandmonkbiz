"use client";

import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";

const Orb = dynamic(() => import("./Orb"), { ssr: false });
const Threads = dynamic(() => import("./Threads"), { ssr: false });

interface HeroBackgroundProps {
  hovered: boolean;
}

export default function HeroBackground({ hovered }: HeroBackgroundProps) {
  return (
    <div className="absolute inset-0 z-0">
      <AnimatePresence mode="wait">
        {!hovered ? (
          <motion.div
            key="orb"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Orb className="w-full h-full" />
          </motion.div>
        ) : (
          <motion.div
            key="threads"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <Threads className="w-full h-full" color={[1, 1, 1]} amplitude={1} distance={0} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
