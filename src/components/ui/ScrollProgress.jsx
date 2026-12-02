"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Reduce motion for accessibility
  const progressStyle = prefersReducedMotion
    ? { scaleX: scrollYProgress }
    : { scaleX };

  return (
    <div
      aria-hidden="true"
      role="status"
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-1.5 sm:h-2 bg-transparent"
    >
      <motion.div
        style={progressStyle}
        className="h-full origin-left transition-transform duration-150 [transition-duration:150ms]_motion-safe"
      />
    </div>
  );
}