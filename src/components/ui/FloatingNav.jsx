"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileText,
  FolderKanban,
  GitCommitHorizontal,
  Home,
  Mail,
  User,
} from "lucide-react";
import { NAV_LINKS, SOCIAL_LINKS } from "@/data/portfolio";

const navIcons = {
  home: Home,
  about: User,
  skills: Cpu,
  services: Briefcase,
  projects: FolderKanban,
  journey: GitCommitHorizontal,
  contact: Mail,
};

function FloatingTooltip({ label, align = "center", visibilityClass = "lg:hidden" }) {
  const alignClasses =
    align === "left"
      ? "left-0 translate-x-0 sm:left-1/2 sm:-translate-x-1/2"
      : align === "right"
        ? "right-0 translate-x-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2"
        : "left-1/2 -translate-x-1/2";

  const arrowClasses =
    align === "left"
      ? "left-3.5 sm:left-1/2 sm:-translate-x-1/2"
      : align === "right"
        ? "right-3.5 sm:right-auto sm:left-1/2 sm:-translate-x-1/2"
        : "left-1/2 -translate-x-1/2";

  return (
    <motion.span
      role="tooltip"
      initial={{ opacity: 0, y: 6, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 4, scale: 0.94 }}
      transition={{ duration: 0.16, ease: "easeOut" }}
      className={`pointer-events-none absolute -top-11 z-50 rounded-lg bg-[#243B53] px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap text-white shadow-md shadow-[#243B53]/20 ${alignClasses} ${visibilityClass}`}
    >
      {label}
      <span
        aria-hidden="true"
        className={`absolute top-full border-4 border-transparent border-t-[#243B53] ${arrowClasses}`}
      />
    </motion.span>
  );
}

export default function FloatingNav({ activeTab, onSelectTab, onOpenResume }) {
  const prefersReducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState(null);
  const touchTimerRef = useRef(null);

  const currentIndex = Math.max(
    0,
    NAV_LINKS.findIndex((item) => item.id === activeTab)
  );

  useEffect(() => {
    return () => {
      if (touchTimerRef.current) {
        window.clearTimeout(touchTimerRef.current);
      }
    };
  }, []);

  const showTempTouchLabel = (id) => {
    if (touchTimerRef.current) {
      window.clearTimeout(touchTimerRef.current);
    }
    setHoveredId(id);
    touchTimerRef.current = window.setTimeout(() => {
      setHoveredId((prev) => (prev === id ? null : prev));
    }, 1100);
  };

  const handlePointerEnter = (e, id) => {
    if (e.pointerType !== "touch") {
      if (touchTimerRef.current) window.clearTimeout(touchTimerRef.current);
      setHoveredId(id);
    }
  };

  const handlePointerLeave = (e, id) => {
    if (e.pointerType !== "touch") {
      setHoveredId((prev) => (prev === id ? null : prev));
    }
  };

  const handleStep = (delta) => {
    const nextIndex =
      (currentIndex + delta + NAV_LINKS.length) % NAV_LINKS.length;
    onSelectTab(NAV_LINKS[nextIndex].id);
  };

  return (
    <motion.nav
      aria-label="Floating navigation"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="no-print fixed bottom-4 left-1/2 z-40 w-max max-w-[calc(100vw-16px)] -translate-x-1/2 sm:bottom-6"
    >
      <div className="flex items-center gap-0.5 rounded-2xl border border-[#D9E4F0] bg-white/95 p-1 shadow-lg shadow-[#243B53]/12 backdrop-blur-md min-[380px]:gap-1 min-[380px]:p-1.5 sm:gap-1.5 sm:rounded-full sm:px-2.5 sm:py-2">
        {/* Previous Tab Arrow */}
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Previous page"
          title="Previous page"
          className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#EAF2F8] hover:text-[#243B53] sm:inline-flex"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <span
          aria-hidden="true"
          className="hidden h-5 w-px bg-[#E5EAF0] sm:block"
        />

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio sections"
          className="flex items-center gap-0.5 sm:gap-1"
        >
          {NAV_LINKS.map((item, idx) => {
            const Icon = navIcons[item.id] || Home;
            const isActive = activeTab === item.id;
            const isHovered = hoveredId === item.id;
            const tooltipVisibility = isActive ? "sm:hidden" : "lg:hidden";

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={item.label}
                title={item.label}
                onPointerEnter={(e) => handlePointerEnter(e, item.id)}
                onPointerLeave={(e) => handlePointerLeave(e, item.id)}
                onFocus={() => setHoveredId(item.id)}
                onBlur={() =>
                  setHoveredId((prev) => (prev === item.id ? null : prev))
                }
                onClick={(e) => {
                  if (e.detail === 0 || window.matchMedia("(pointer: coarse)").matches) {
                    showTempTouchLabel(item.id);
                  }
                  onSelectTab(item.id);
                }}
                className={`group relative flex h-9 w-8 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-colors min-[380px]:h-10 min-[380px]:w-9 sm:w-auto sm:rounded-full sm:px-3 ${
                  isActive
                    ? "text-white"
                    : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#243B53]"
                }`}
              >
                <AnimatePresence>
                  {isHovered && (
                    <FloatingTooltip
                      label={item.label}
                      align={idx === 0 ? "left" : "center"}
                      visibilityClass={tooltipVisibility}
                    />
                  )}
                </AnimatePresence>

                {isActive && (
                  <motion.span
                    layoutId="floating-dock-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-[#243B53] sm:rounded-full"
                  />
                )}
                <Icon className="relative z-10 h-4 w-4 shrink-0" />
                <span
                  className={`relative z-10 whitespace-nowrap ${
                    isActive ? "hidden sm:inline" : "hidden lg:inline"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className="hidden h-5 w-px bg-[#E5EAF0] sm:block"
        />

        {/* Next Tab Arrow */}
        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Next page"
          title="Next page"
          className="hidden h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#64748B] transition-colors hover:bg-[#EAF2F8] hover:text-[#243B53] sm:inline-flex"
        >
          <ChevronRight className="h-4 w-4" />
        </button>

        <span aria-hidden="true" className="mx-0.5 h-5 w-px bg-[#E5EAF0]" />

        {/* Resume Action */}
        {SOCIAL_LINKS.resumeUrl ? (
          <a
            href={SOCIAL_LINKS.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Resume"
            title="Resume"
            onPointerEnter={(e) => handlePointerEnter(e, "resume")}
            onPointerLeave={(e) => handlePointerLeave(e, "resume")}
            onFocus={() => setHoveredId("resume")}
            onBlur={() =>
              setHoveredId((prev) => (prev === "resume" ? null : prev))
            }
            className="relative inline-flex h-9 w-8 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#D9E4F0] bg-[#F8FAFC] text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#EAF2F8] min-[380px]:h-10 min-[380px]:w-9 sm:w-auto sm:rounded-full sm:px-3.5"
          >
            <AnimatePresence>
              {hoveredId === "resume" && (
                <FloatingTooltip
                  label="Resume"
                  align="right"
                  visibilityClass="sm:hidden"
                />
              )}
            </AnimatePresence>
            <FileText className="h-4 w-4 shrink-0 text-[#356AE6]" />
            <span className="hidden sm:inline">Resume</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (window.matchMedia("(pointer: coarse)").matches) {
                showTempTouchLabel("resume");
              }
              onOpenResume?.();
            }}
            onPointerEnter={(e) => handlePointerEnter(e, "resume")}
            onPointerLeave={(e) => handlePointerLeave(e, "resume")}
            onFocus={() => setHoveredId("resume")}
            onBlur={() =>
              setHoveredId((prev) => (prev === "resume" ? null : prev))
            }
            aria-label="Open Resume"
            title="Resume"
            className="relative inline-flex h-9 w-8 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#D9E4F0] bg-[#F8FAFC] text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#EAF2F8] min-[380px]:h-10 min-[380px]:w-9 sm:w-auto sm:rounded-full sm:px-3.5"
          >
            <AnimatePresence>
              {hoveredId === "resume" && (
                <FloatingTooltip
                  label="Resume"
                  align="right"
                  visibilityClass="sm:hidden"
                />
              )}
            </AnimatePresence>
            <FileText className="h-4 w-4 shrink-0 text-[#356AE6]" />
            <span className="hidden sm:inline">Resume</span>
          </button>
        )}
      </div>
    </motion.nav>
  );
}
