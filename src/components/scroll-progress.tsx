"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const springProgress = useSpring(scrollYProgress, { stiffness: 150, damping: 30, restDelta: 0.001 });
  const scaleX = reduceMotion ? scrollYProgress : springProgress;
  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      aria-hidden="true"
    />
  );
}