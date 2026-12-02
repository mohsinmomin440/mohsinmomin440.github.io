"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { TechIcon } from "@/components/icons/TechIcons";

const BENTO_LAYOUT = {
  frontend: {
    span: "lg:col-span-8",
    grid: "grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3",
    surface: "bg-white border-[#E5EAF0]",
    tileSurface: "bg-[#F8FAFC]/80 hover:bg-white",
    number: "01",
  },
  backend: {
    span: "lg:col-span-4",
    grid: "grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3",
    surface: "bg-white border-[#E5EAF0]",
    tileSurface: "bg-[#F8FAFC]/80 hover:bg-white",
    number: "02",
  },
  database: {
    span: "lg:col-span-3",
    grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3",
    surface: "bg-white border-[#E5EAF0]",
    tileSurface: "bg-[#F8FAFC]/80 hover:bg-white",
    number: "03",
  },
  mobile: {
    span: "lg:col-span-4",
    grid: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3",
    surface: "surface-soft-blue border-[#D9E4F0]",
    tileSurface: "bg-white/90 hover:bg-white",
    number: "04",
  },
  tools: {
    span: "lg:col-span-5",
    grid: "grid-cols-1 sm:grid-cols-2 gap-3",
    surface: "bg-white border-[#E5EAF0]",
    tileSurface: "bg-[#F8FAFC]/80 hover:bg-white",
    number: "05",
  },
};

const SPOTLIGHT_LABELS = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  mobile: "Mobile",
  tools: "Tools",
};

export default function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [focusedCategory, setFocusedCategory] = useState(null);

  const toggleFocus = (id) => {
    setFocusedCategory((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="skills"
      className="flex-1 border-b border-[#E5EAF0] bg-[#F8FAFC] py-12 sm:py-16 lg:py-16"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Header + Interactive Category Focus Bar */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-[#627D98] uppercase">
              Technical Stack
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#243B53] sm:text-4xl">
              Technologies I Work With
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
              A cohesive full-stack and cross-platform mobile toolkit focused on
              clean UI craft, dependable APIs, and maintainable data layers.
            </p>
          </div>

          {/* Interactive Category Spotlight Pills */}
          <div
            role="group"
            aria-label="Highlight technology category"
            className="flex shrink-0 flex-wrap items-center gap-1 rounded-2xl border border-[#E5EAF0] bg-white p-1.5"
          >
            <button
              type="button"
              onClick={() => setFocusedCategory(null)}
              className={`min-h-[36px] cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                focusedCategory === null
                  ? "bg-[#243B53] text-white"
                  : "text-[#64748B] hover:text-[#243B53]"
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((category) => {
              const active = focusedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => toggleFocus(category.id)}
                  aria-pressed={active}
                  className={`min-h-[36px] cursor-pointer rounded-xl px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? "bg-[#243B53] text-white"
                      : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#243B53]"
                  }`}
                >
                  {SPOTLIGHT_LABELS[category.id] || category.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Balanced 12-Column Editorial Bento Grid */}
        <div className="mt-9 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {SKILL_CATEGORIES.map((category, catIdx) => {
            const layout = BENTO_LAYOUT[category.id] || {
              span: "lg:col-span-6",
              grid: "grid-cols-1 sm:grid-cols-2 gap-3",
              surface: "bg-white border-[#E5EAF0]",
              tileSurface: "bg-[#F8FAFC]/80 hover:bg-white",
              number: `0${catIdx + 1}`,
            };

            const isHighlighted = focusedCategory === category.id;
            const isDimmed = focusedCategory !== null && !isHighlighted;

            return (
              <motion.article
                key={category.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                }
                animate={{
                  opacity: isDimmed ? 0.45 : 1,
                  y: 0,
                  scale: isHighlighted && !prefersReducedMotion ? 1.005 : 1,
                }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : catIdx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-6 transition-all duration-200 ${layout.span} ${layout.surface} ${
                  isHighlighted
                    ? "border-[#356AE6] ring-2 ring-[#D9E4F0]"
                    : "hover:border-[#627D98]"
                }`}
              >
                {/* Top subtle gradient hairline on highlighted/mobile accent card */}
                {(isHighlighted || category.id === "mobile") && (
                  <span
                    aria-hidden="true"
                    className="gradient-accent-bar absolute inset-x-0 top-0 h-[3px]"
                  />
                )}

                <div>
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-3 border-b border-[#E5EAF0]/90 pb-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-display text-xs font-extrabold tracking-widest text-[#356AE6]">
                          {layout.number}
                        </span>
                        <h3 className="font-display text-base font-bold tracking-tight text-[#243B53]">
                          {category.label}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {category.description}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-full border border-[#E5EAF0] bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-[#627D98]">
                      {category.items.length}
                    </span>
                  </div>

                  {/* Skill Tiles Grid */}
                  <div className={`mt-4 grid ${layout.grid}`}>
                    {category.items.map((skill) => (
                      <div
                        key={skill.id}
                        className={`group flex items-center gap-3.5 rounded-2xl border border-[#E5EAF0] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#627D98] hover:shadow-xs ${layout.tileSurface}`}
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D9E4F0] bg-white text-[#243B53] transition-all duration-200 group-hover:scale-105 group-hover:border-[#627D98] group-hover:bg-[#EAF2F8] group-hover:text-[#356AE6]">
                          <TechIcon id={skill.id} className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="font-display text-sm leading-snug font-bold text-[#243B53]">
                            {skill.name}
                          </p>
                          <p className="mt-0.5 text-[11px] leading-snug font-medium text-[#64748B]">
                            {skill.role}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
