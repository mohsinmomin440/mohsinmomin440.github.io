"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2, Database, LayoutTemplate, Smartphone } from "lucide-react";
import { SERVICES } from "@/data/portfolio";

const serviceIcons = {
  "fullstack-web": Code2,
  "mobile-app": Smartphone,
  "backend-api": Database,
  "ui-implementation": LayoutTemplate,
};

export default function ServicesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="services"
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
              Capabilities &amp; Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#243B53] sm:text-4xl">
              What I Can Build
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#64748B]">
            End-to-end engineering services focused on maintainable codebases,
            clean product interfaces, and dependable system design.
          </p>
        </motion.div>

        {/* Four Service Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service, index) => {
            const Icon = serviceIcons[service.id] || Code2;
            return (
              <motion.article
                key={service.id}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: prefersReducedMotion ? 0 : index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-3xl border border-[#E5EAF0] bg-[#F8FAFC]/55 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#627D98] hover:bg-white hover:shadow-md hover:shadow-[#243B53]/5 sm:p-8"
              >
                {/* Top subtle blue hover bar */}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 gradient-accent-bar transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#D9E4F0] bg-white text-[#356AE6] transition-colors duration-200 group-hover:bg-[#EAF2F8]">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="font-display text-2xl font-extrabold tracking-tight text-[#D9E4F0] transition-colors duration-200 group-hover:text-[#627D98]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[#243B53]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
                  {service.description}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2 border-t border-[#E5EAF0] pt-5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-[#E5EAF0] bg-white px-2.5 py-1 text-xs font-medium text-[#627D98]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
