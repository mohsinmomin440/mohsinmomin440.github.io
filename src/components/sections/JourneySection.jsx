"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { BookOpen, Briefcase, Code, GraduationCap } from "lucide-react";
import { JOURNEY_ITEMS } from "@/data/portfolio";

const journeyIcons = {
  education: GraduationCap,
  learning: BookOpen,
  "projects-phase": Code,
  experience: Briefcase,
};

export default function JourneySection() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !spineRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 0.9,
          delay: 0.12,
          ease: "power2.out",
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="flex-1 border-b border-[#E5EAF0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-display text-xs font-bold tracking-[0.18em] text-[#627D98] uppercase">
              Milestones &amp; Growth
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#243B53] sm:text-4xl">
              My Development Journey
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64748B]">
            Structured timeline tracking academic foundations, hands-on engineering,
            and upcoming career milestones.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="relative mt-14">
          {/* Static Track Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-6 w-[2px] bg-[#E5EAF0] md:left-1/2 md:-translate-x-1/2"
          />

          {/* GSAP Animated Progress Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="gradient-accent-bar absolute top-2 bottom-2 left-6 w-[2px] origin-top md:left-1/2 md:-translate-x-1/2"
            style={prefersReducedMotion ? { transform: "scaleY(1)" } : undefined}
          />

          <div className="space-y-10 md:space-y-12">
            {JOURNEY_ITEMS.map((item, index) => {
              const Icon = journeyIcons[item.id] || Code;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="relative grid grid-cols-1 items-start md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline Node Marker */}
                  <div className="absolute top-6 left-6 z-10 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-2xl border border-[#D9E4F0] bg-white text-[#356AE6] shadow-xs md:left-1/2">
                    <Icon className="h-5 w-5" />
                  </div>

                  {/* Card Placement (Alternating on md+) */}
                  <motion.article
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 18 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: prefersReducedMotion ? 0 : 0.08 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`ml-14 rounded-3xl border border-[#E5EAF0] bg-[#F8FAFC]/70 p-6 transition-all duration-200 hover:border-[#627D98] hover:bg-white hover:shadow-sm sm:p-7 md:ml-0 ${
                      isLeft
                        ? "md:col-start-1 md:mr-8"
                        : "md:col-start-2 md:ml-8"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#D9E4F0] bg-white px-3 py-1 text-[11px] font-bold tracking-wider text-[#243B53] uppercase">
                        <span className="text-[#356AE6]">{item.phase}</span>
                        <span>&middot;</span>
                        <span>{item.category}</span>
                      </span>

                      <span className="text-xs font-semibold text-[#627D98]">
                        {item.timeframe}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-[#243B53] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-[#627D98]">
                      {item.subtitle}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">
                      {item.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#E5EAF0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#64748B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
