"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Globe, Server, Smartphone } from "lucide-react";
import { ABOUT_CONTENT } from "@/data/portfolio";

const pillarIcons = {
  web: Globe,
  mobile: Smartphone,
  backend: Server,
};

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const revealProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section
      id="about"
      className="flex-1 border-b border-[#E5EAF0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Column */}
          <motion.div {...revealProps(0)} className="lg:col-span-6">
            <p className="font-display text-xs font-bold tracking-[0.18em] text-[#627D98] uppercase">
              {ABOUT_CONTENT.eyebrow}
            </p>

            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#243B53] sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>

            <div className="mt-6 space-y-5 text-base leading-relaxed text-[#64748B]">
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            {/* Personal Statement Quote */}
            <blockquote className="mt-8 rounded-2xl border border-[#D9E4F0] bg-[#F8FAFC] p-6">
              <div className="flex gap-4">
                <span
                  aria-hidden="true"
                  className="w-1 shrink-0 rounded-full gradient-accent-bar"
                />
                <p className="font-editorial text-base leading-relaxed font-semibold text-[#243B53] sm:text-lg">
                  &ldquo;{ABOUT_CONTENT.statement}&rdquo;
                </p>
              </div>
            </blockquote>
          </motion.div>

          {/* Right Three Information Blocks */}
          <div className="flex flex-col justify-center gap-5 lg:col-span-6">
            {ABOUT_CONTENT.pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.id] || Globe;
              return (
                <motion.div
                  key={pillar.id}
                  {...revealProps(0.08 * (index + 1))}
                  className="group rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC]/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#627D98] hover:bg-white hover:shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D9E4F0] bg-white text-[#356AE6] transition-colors duration-200 group-hover:bg-[#EAF2F8]">
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-lg font-bold tracking-tight text-[#243B53]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                        {pillar.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {pillar.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-[#E5EAF0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#627D98]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
