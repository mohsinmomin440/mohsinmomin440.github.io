"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Info, X } from "lucide-react";
import { GitHubIcon } from "@/components/icons/TechIcons";

export default function ProjectModal({ project, onClose }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project || !dialogRef.current) return undefined;

    const previousFocus = document.activeElement;
    const dialog = dialogRef.current;
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    dialog.querySelector(focusableSelector)?.focus();

    const handleKey = (e) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab") return;

      const focusable = dialog.querySelectorAll(focusableSelector);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) {
        e.preventDefault();
      } else if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
        previousFocus.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#243B53]/45 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E5EAF0] bg-white shadow-xl"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5EAF0] bg-white/95 px-6 py-4 backdrop-blur-sm">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#D9E4F0] bg-[#EAF2F8] px-3 py-1 text-xs font-semibold text-[#243B53]">
                  {project.category}
                </span>
                <span className="rounded-full border border-[#E5EAF0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#64748B]">
                  {project.statusLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project preview"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] text-[#243B53] transition-colors hover:bg-[#EAF2F8]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Preview Image */}
            <div className="p-6 sm:p-8">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC]">
                {!imageLoaded && !imageError && (
                  <div
                    aria-hidden="true"
                    className="skeleton-shimmer absolute inset-0"
                  />
                )}
                {imageError ? (
                  <div
                    role="img"
                    aria-label={project.imageAlt}
                    className="flex h-full items-center justify-center px-6 text-center text-sm text-[#64748B]"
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
                    sizes="(max-width: 768px) 100vw, 720px"
                    className={`object-cover transition-opacity duration-300 ${
                      imageLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />
                )}
              </div>

              <div className="mt-6">
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl font-bold tracking-tight text-[#243B53] sm:text-3xl"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  {project.description}
                </p>
              </div>

              {/* Architecture Highlights */}
              <div className="mt-6 rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-5">
                <h3 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
                  Key Engineering Details
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#243B53]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#356AE6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div className="mt-6">
                <h3 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
                  Technology Stack
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#D9E4F0] bg-[#EAF2F8]/60 px-3 py-1.5 text-xs font-semibold text-[#243B53]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Honest Link Status Notice when Live URL or Placeholder Repo isn't supplied yet */}
              {(!project.liveUrl || !project.githubUrl) && (
                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#D9E4F0] bg-[#EAF2F8]/65 p-4 text-xs leading-relaxed text-[#243B53]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#356AE6]" />
                  <p>
                    {project.isPlaceholder
                      ? "This entry is a realistic concept placeholder in src/data/portfolio.js. Replace its title, preview image, GitHub URL, and live URL when your next full-stack project is published."
                      : "A live deployment URL has not been linked for this project yet. You can explore the full source code directly on GitHub or add liveUrl in src/data/portfolio.js once hosted."}
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E5EAF0] pt-6">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#243B53] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>View on GitHub</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#D9E4F0] bg-[#EAF2F8] px-5 py-2.5 text-sm font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[#E5EAF0] bg-white px-5 py-2.5 text-sm font-medium text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#243B53]"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
