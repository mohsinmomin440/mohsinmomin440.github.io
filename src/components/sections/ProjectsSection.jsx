"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Eye, FolderGit2 } from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "@/data/portfolio";
import { GitHubIcon } from "@/components/icons/TechIcons";

function ProjectCard({ project, featured = false, onOpenModal }) {
  const prefersReducedMotion = useReducedMotion();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`group overflow-hidden rounded-3xl border border-[#E5EAF0] bg-white transition-all duration-300 hover:border-[#627D98] hover:shadow-md hover:shadow-[#243B53]/6 ${
        featured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
      }`}
    >
      {/* Preview Image */}
      <div
        className={`relative overflow-hidden bg-[#EAF2F8] ${
          featured
            ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]"
            : "aspect-[16/10] w-full"
        }`}
      >
        {!imageLoaded && !imageError && (
          <div
            aria-hidden="true"
            className="skeleton-shimmer absolute inset-0 z-0"
          />
        )}
        {imageError ? (
          <div
            role="img"
            aria-label={project.imageAlt}
            className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-[#64748B]"
          >
            Project preview image could not be loaded.
          </div>
        ) : (
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            sizes={
              featured
                ? "(max-width: 1024px) 100vw, 58vw"
                : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            }
            className={`object-cover transition-all duration-500 ease-out group-hover:scale-[1.04] ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        {/* Subtle Top-Left Status Badge */}
        <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2">
          <span className="rounded-full border border-[#E5EAF0]/90 bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#243B53] backdrop-blur-xs">
            {project.category}
          </span>
          {project.isPlaceholder && (
            <span className="rounded-full border border-[#D9E4F0] bg-[#EAF2F8]/95 px-2.5 py-1 text-[11px] font-semibold text-[#627D98]">
              Placeholder
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${
          featured ? "lg:col-span-5 lg:p-9" : ""
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] font-bold tracking-widest text-[#627D98] uppercase">
              {project.statusLabel}
            </span>
          </div>

          <h3
            className={`mt-2.5 font-display font-extrabold tracking-tight text-[#243B53] ${
              featured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            {project.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#64748B] sm:text-[15px]">
            {project.summary}
          </p>

          {/* Technology Stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#E5EAF0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-semibold text-[#243B53]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5EAF0] pt-5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#EAF2F8]"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#64748B] transition-colors hover:border-[#627D98] hover:text-[#243B53]"
            >
              <FolderGit2 className="h-4 w-4" />
              <span>Repo Placeholder</span>
            </button>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#243B53] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
            >
              <span>Live Preview</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(project)}
              className="group/btn inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#243B53] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
            >
              <Eye className="h-4 w-4" />
              <span>Live Preview</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const prefersReducedMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.category === activeCategory ||
        p.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  const showFeaturedBanner = activeCategory === "All Projects" && filteredProjects.length > 1;
  const featuredProject = showFeaturedBanner ? filteredProjects[0] : null;
  const gridProjects = showFeaturedBanner ? filteredProjects.slice(1) : filteredProjects;

  return (
    <section
      id="projects"
      className="flex-1 border-b border-[#E5EAF0] bg-[#F8FAFC] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header + Category Filter */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="font-display text-xs font-bold tracking-[0.18em] text-[#627D98] uppercase">
              Portfolio Showcase
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#243B53] sm:text-4xl">
              Selected Works
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 rounded-2xl border border-[#E5EAF0] bg-white p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[38px] cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                    isSelected
                      ? "text-white"
                      : "text-[#64748B] hover:text-[#243B53]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-category-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-[#243B53]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Asymmetric Project Grid */}
        <div className="mt-12 space-y-6">
          <AnimatePresence mode="popLayout">
            {featuredProject && (
              <ProjectCard
                key={featuredProject.id}
                project={featuredProject}
                featured
                onOpenModal={onSelectProject}
              />
            )}
          </AnimatePresence>

          <motion.div
            layout={!prefersReducedMotion}
            className={`grid grid-cols-1 gap-6 ${
              gridProjects.length === 1
                ? "max-w-3xl"
                : gridProjects.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            <AnimatePresence mode="popLayout">
              {gridProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenModal={onSelectProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
