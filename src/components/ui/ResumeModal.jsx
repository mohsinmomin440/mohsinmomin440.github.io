"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Mail, Printer, X } from "lucide-react";
import {
  PERSONAL_INFO,
  PROJECTS,
  RESUME_CONTENT,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from "@/data/portfolio";

export default function ResumeModal({ open, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open || !dialogRef.current) return undefined;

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
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  const pdfHref = SOCIAL_LINKS.resumeUrl || SOCIAL_LINKS.resumePdf;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="no-print fixed inset-0 bg-[#243B53]/45 backdrop-blur-xs"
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
            aria-labelledby="resume-modal-title"
            tabIndex={-1}
          >
            {/* Modal Toolbar */}
            <div className="no-print sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] bg-white/95 px-6 py-4 backdrop-blur-sm">
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-base font-bold text-[#243B53]"
                >
                  Curriculum Vitae
                </h2>
                <p className="text-xs text-[#64748B]">
                  Download PDF directly, print, or customize fields on the full page
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={pdfHref}
                  download="Mohsinali-Momin-Resume.pdf"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#243B53] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
                >
                  <Printer className="h-3.5 w-3.5 text-[#627D98]" />
                  <span>Print</span>
                </button>

                <Link
                  href="/resume"
                  onClick={onClose}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D9E4F0] bg-[#EAF2F8] px-3.5 py-2 text-xs font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
                >
                  <span>Customize / Full Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] text-[#243B53] transition-colors hover:bg-[#EAF2F8]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Resume Sheet Content */}
            <div className="print-sheet space-y-6 p-6 sm:p-9">
              <div className="border-b border-[#E5EAF0] pb-5">
                <h3 className="font-display text-2xl font-extrabold tracking-tight text-[#243B53]">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#356AE6]">
                  {PERSONAL_INFO.role}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-[#64748B]">
                  <a
                    href={`mailto:${SOCIAL_LINKS.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#243B53]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#627D98]" />
                    {SOCIAL_LINKS.email}
                  </a>
                  <a
                    href={SOCIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#243B53]"
                  >
                    <span>GitHub Profile</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#243B53]"
                  >
                    <span>LinkedIn Profile</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
                  {RESUME_CONTENT.summary}
                </p>
              </div>

              {/* Technical Skills */}
              <div>
                <h4 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
                  Technical Stack
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {SKILL_CATEGORIES.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5"
                    >
                      <p className="text-xs font-bold text-[#243B53]">
                        {cat.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                        {cat.items.map((item) => item.name).join(" • ")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Projects */}
              <div>
                <h4 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
                  Selected Projects
                </h4>
                <div className="mt-3 space-y-2.5">
                  {PROJECTS.filter((p) => !p.isPlaceholder).map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-xl border border-[#E5EAF0] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-sm font-bold text-[#243B53] hover:text-[#356AE6]"
                        >
                          {proj.title}
                        </a>
                        <span className="text-xs font-medium text-[#627D98]">
                          {proj.techStack.join(" • ")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                        {proj.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Engineering Capabilities */}
              <div>
                <h4 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
                  Core Engineering Focus
                </h4>
                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {RESUME_CONTENT.coreFocus.map((item) => (
                    <li
                      key={item}
                      className="rounded-xl border border-[#E5EAF0] bg-[#F8FAFC]/70 px-3.5 py-2.5 text-xs font-medium text-[#243B53]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
