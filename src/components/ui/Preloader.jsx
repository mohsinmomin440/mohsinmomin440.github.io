"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 720);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#F8FAFC]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-5 px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#243B53] text-base font-bold tracking-tight text-white shadow-sm">
                {PERSONAL_INFO.initials}
              </div>
              <div className="text-left">
                <p className="font-display text-base font-bold tracking-tight text-[#243B53]">
                  {PERSONAL_INFO.name}
                </p>
                <p className="text-xs font-medium tracking-wide text-[#64748B]">
                  {PERSONAL_INFO.role}
                </p>
              </div>
            </motion.div>

            <div className="h-1 w-44 overflow-hidden rounded-full bg-[#E5EAF0]">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left gradient-accent-bar"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
