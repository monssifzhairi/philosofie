"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin gold reading-progress bar pinned above the header.
 * Uses Framer Motion's spring so fast scroller jumps stay smooth.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="scroll-progress" aria-hidden="true">
      <motion.div className="scroll-progress__bar" style={{ scaleX }} />
    </div>
  );
}
