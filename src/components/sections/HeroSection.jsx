"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, Code2, Layers, Smartphone } from "lucide-react";
import portraitImg from "@/assets/me.jpeg";
import { PERSONAL_INFO, SOCIAL_LINKS } from "@/data/portfolio";
import MagneticButton from "@/components/ui/MagneticButton";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/TechIcons";

const badgeIcons = [Code2, Smartphone, Layers];

export default function HeroSection({ onSelectTab }) {
  const sectionRef = useRef(null);
  const gridAccentRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const portraitParallax = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const backdropParallax = useTransform(scrollYProgress, [0, 1], [0, -24]);

  useEffect(() => {
    if (prefersReducedMotion || !gridAccentRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridAccentRef.current,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1.1, ease: "power2.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.09,
        delayChildren: prefersReducedMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[#E5EAF0] surface-soft-blue"
    >
      {/* Subtle architectural grid texture */}
      <div
        ref={gridAccentRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grid-bg opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#D9E4F0]/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 pt-10 pb-28 sm:px-8 sm:pt-12 sm:pb-32 lg:px-12 lg:pt-10 lg:pb-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN: Editorial Introduction */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Availability Pill */}
            <motion.div variants={itemVariants} className="inline-flex">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#D9E4F0] bg-white px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#243B53] uppercase shadow-2xs">
                <span className="relative flex h-2 w-2">
                  {!prefersReducedMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#356AE6] opacity-60" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#356AE6]" />
                </span>
                {PERSONAL_INFO.availabilityLabel}
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="mt-5 font-editorial text-lg font-semibold tracking-tight text-[#627D98] sm:text-xl"
            >
              {PERSONAL_INFO.greeting}
            </motion.p>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-2.5 font-display text-[1.95rem] leading-[1.1] font-extrabold tracking-[-0.03em] text-[#243B53] min-[380px]:text-[2.25rem] sm:text-5xl lg:text-[3.05rem] xl:text-[3.75rem]"
            >
              Crafting{" "}
              <span className="gradient-slate-text">Digital Experiences</span>{" "}
              Through{" "}
              <span className="gradient-slate-text">Code &amp; Creativity.</span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#64748B] sm:text-lg"
            >
              {PERSONAL_INFO.heroSupporting}
            </motion.p>

            {/* Role Identity Tags */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {PERSONAL_INFO.identities.map((identity) => (
                <span
                  key={identity}
                  className="rounded-lg border border-[#E5EAF0] bg-white/85 px-3 py-1 text-xs font-medium text-[#243B53]"
                >
                  {identity}
                </span>
              ))}
            </motion.div>

            {/* Primary Actions */}
            <motion.div
              variants={itemVariants}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  onClick={(e) => {
                    if (onSelectTab) {
                      e.preventDefault();
                      onSelectTab("projects");
                    }
                  }}
                  className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-[#243B53] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1a2c3e] hover:shadow-md hover:shadow-[#243B53]/15"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </MagneticButton>

              <MagneticButton strength={0.18}>
                <a
                  href="#contact"
                  onClick={(e) => {
                    if (onSelectTab) {
                      e.preventDefault();
                      onSelectTab("contact");
                    }
                  }}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#D9E4F0] bg-white px-6 py-3.5 text-sm font-semibold text-[#243B53] transition-all duration-200 hover:border-[#627D98] hover:bg-[#F8FAFC]"
                >
                  <span>Let&apos;s Connect</span>
                </a>
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={itemVariants}
              className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#E5EAF0] pt-5"
            >
              <span className="text-xs font-semibold tracking-wider text-[#64748B] uppercase">
                Connect
              </span>

              <div className="flex items-center gap-3">
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-xs font-semibold text-[#243B53] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#627D98]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#243B53]" />
                  <span>GitHub</span>
                </a>

                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-3.5 py-2 text-xs font-semibold text-[#243B53] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#627D98]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#356AE6]" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Editorial Real Portrait Composition */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[430px] lg:ml-auto lg:max-w-none">
              {/* Soft Blue Geometric Backdrop Shape */}
              <motion.div
                aria-hidden="true"
                style={prefersReducedMotion ? undefined : { y: backdropParallax }}
                className="absolute -inset-3 -z-10 translate-x-3 translate-y-3 rounded-[2rem] border border-[#D9E4F0] bg-gradient-to-br from-[#D9E4F0]/65 via-[#EAF2F8]/80 to-white sm:translate-x-5 sm:translate-y-5"
              />

              {/* Subtle Decorative Dot Pattern */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 -right-6 -z-10 h-28 w-28 editorial-dot-bg opacity-75"
              />

              {/* Portrait Container with Reveal Animation */}
              <motion.div
                style={prefersReducedMotion ? undefined : { y: portraitParallax }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, clipPath: "inset(8% 0% 0% 0% round 1.75rem)", scale: 0.97 }
                }
                animate={{
                  opacity: 1,
                  clipPath: "inset(0% 0% 0% 0% round 1.75rem)",
                  scale: 1,
                }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                className="relative overflow-hidden rounded-[1.75rem] border border-[#E5EAF0] bg-white p-2.5 shadow-lg shadow-[#243B53]/8"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.35rem] bg-[#EAF2F8]">
                  <Image
                    src={portraitImg}
                    alt={`${PERSONAL_INFO.name} — ${PERSONAL_INFO.role}`}
                    fill
                    priority
                    placeholder="blur"
                    sizes="(max-width: 768px) 92vw, (max-width: 1200px) 42vw, 460px"
                    className="object-cover object-[50%_10%] contrast-[1.02] brightness-[1.01]"
                  />
                  {/* Subtle edge lighting gradient along bottom only to frame label cleanly */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#243B53]/25 via-transparent to-transparent"
                  />
                </div>
              </motion.div>

              {/* Floating Info Labels (Positioned cleanly around frame, never covering face) */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:mt-0">
                {PERSONAL_INFO.heroLabels.map((label, index) => {
                  const Icon = badgeIcons[index] || Code2;
                  const positionClasses = [
                    "lg:absolute lg:-left-12 lg:top-32 xl:-left-10 xl:top-24 lg:w-max lg:max-w-[265px]",
                    "lg:absolute lg:-right-6 lg:bottom-28 lg:w-max lg:max-w-[265px]",
                    "lg:absolute lg:-left-6 lg:-bottom-5 lg:w-max lg:max-w-[265px]",
                  ][index];

                  return (
                    <motion.div
                      key={label.title}
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : {
                              opacity: 1,
                              y: [0, index % 2 === 0 ? -4 : 4, 0],
                            }
                      }
                      transition={{
                        opacity: { duration: 0.5, delay: 0.35 + index * 0.12 },
                        y: prefersReducedMotion
                          ? undefined
                          : {
                              duration: 5 + index * 0.7,
                              repeat: Infinity,
                              ease: "easeInOut",
                              delay: 0.8 + index * 0.3,
                            },
                      }}
                      className={`rounded-2xl border border-[#E5EAF0] bg-white/95 px-3.5 py-2.5 shadow-sm shadow-[#243B53]/6 backdrop-blur-xs ${positionClasses}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#D9E4F0] bg-[#EAF2F8] text-[#356AE6]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-xs font-bold text-[#243B53] lg:whitespace-nowrap">
                            {label.title}
                          </p>
                          <p className="text-[11px] text-[#64748B] lg:whitespace-nowrap">
                            {label.subtitle}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
