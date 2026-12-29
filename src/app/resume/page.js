"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, Mail, Printer, RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  PERSONAL_INFO,
  PROJECTS,
  RESUME_CONTENT,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from "@/data/portfolio";

const STORAGE_KEY = "mohsin_portfolio_resume_overrides_v1";

const DEFAULT_CUSTOM_FIELDS = {
  location: "",
  phone: "",
  educationTitle: RESUME_CONTENT.education.degree,
  educationSubtitle: RESUME_CONTENT.education.institution,
  educationYears: RESUME_CONTENT.education.years,
  experienceNote: "",
};

export default function ResumePage() {
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [fields, setFields] = useState(DEFAULT_CUSTOM_FIELDS);
  const [storageMessage, setStorageMessage] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return;

      const parsed = JSON.parse(saved);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Saved resume details have an invalid format.");
      }

      const restored = { ...DEFAULT_CUSTOM_FIELDS };
      let hasInvalidValue = false;
      for (const key of Object.keys(DEFAULT_CUSTOM_FIELDS)) {
        if (typeof parsed[key] === "string") {
          restored[key] = parsed[key];
        } else if (key in parsed) {
          hasInvalidValue = true;
        }
      }
      setFields(restored);
      if (hasInvalidValue) {
        setStorageMessage(
          "Some saved resume details were invalid and have been reset. You can enter them again below."
        );
      }
    } catch {
      setStorageMessage(
        "Saved resume details could not be read. You can still customize this copy, but check your browser storage settings."
      );
    }
  }, []);

  const updateField = (key, value) => {
    const next = { ...fields, [key]: value };
    setFields(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setStorageMessage("");
    } catch {
      setStorageMessage(
        "Your changes are visible now but could not be saved in this browser. They may be lost when you leave or refresh."
      );
    }
  };

  const resetFields = () => {
    setFields(DEFAULT_CUSTOM_FIELDS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setStorageMessage("");
    } catch {
      setStorageMessage(
        "The resume fields were reset for this page, but saved browser data could not be removed."
      );
    }
  };

  const pdfHref = SOCIAL_LINKS.resumeUrl || SOCIAL_LINKS.resumePdf;

  return (
    <div className="min-h-screen bg-[#F8FAFC] px-4 py-8 sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Top Action Bar */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E5EAF0] bg-white px-4 py-2 text-sm font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCustomizeOpen((prev) => !prev)}
              aria-expanded={customizeOpen}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                customizeOpen
                  ? "border-[#356AE6] bg-[#EAF2F8] text-[#243B53]"
                  : "border-[#E5EAF0] bg-white text-[#243B53] hover:border-[#627D98]"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4 text-[#356AE6]" />
              <span>{customizeOpen ? "Hide Editor" : "Customize Details"}</span>
            </button>

            <a
              href={pdfHref}
              download="Mohsinali-Momin-Resume.pdf"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#D9E4F0] bg-[#EAF2F8] px-4 py-2 text-sm font-semibold text-[#243B53] transition-colors hover:border-[#627D98]"
            >
              <Download className="h-4 w-4 text-[#356AE6]" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#243B53] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1a2c3e]"
            >
              <Printer className="h-4 w-4" />
              <span>Print / Save Custom PDF</span>
            </button>
          </div>
        </div>

        {/* Optional Live Customizer Panel */}
        {customizeOpen && (
          <section
            aria-label="Customize resume fields"
            className="no-print mb-6 rounded-3xl border border-[#D9E4F0] bg-white p-6 shadow-xs"
          >
            {storageMessage && (
              <p
                role="alert"
                className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-950"
              >
                {storageMessage}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
              <div>
                <h2 className="font-display text-base font-bold text-[#243B53]">
                  Personalize Your Resume Before Printing
                </h2>
                <p className="text-xs text-[#64748B]">
                  Add your college, location, phone, or experience locally in your browser, then click Print / Save Custom PDF.
                </p>
              </div>
              <button
                type="button"
                onClick={resetFields}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-semibold text-[#64748B] hover:text-[#243B53]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#243B53] uppercase">
                  City / Location
                </span>
                <input
                  type="text"
                  value={fields.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  placeholder="e.g., Ahmedabad, Gujarat, India"
                  className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#243B53]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#243B53] uppercase">
                  Phone (Optional)
                </span>
                <input
                  type="text"
                  value={fields.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="e.g., +91 98XXXXXXXX"
                  className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#243B53]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#243B53] uppercase">
                  Degree / Education Title
                </span>
                <input
                  type="text"
                  value={fields.educationTitle}
                  onChange={(e) => updateField("educationTitle", e.target.value)}
                  className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#243B53]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#243B53] uppercase">
                  College / University
                </span>
                <input
                  type="text"
                  value={fields.educationSubtitle}
                  onChange={(e) => updateField("educationSubtitle", e.target.value)}
                  placeholder="e.g., Your University Name"
                  className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#243B53]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#243B53] uppercase">
                  Academic Years
                </span>
                <input
                  type="text"
                  value={fields.educationYears}
                  onChange={(e) => updateField("educationYears", e.target.value)}
                  placeholder="e.g., 2023 – 2026"
                  className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#243B53]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-bold text-[#243B53] uppercase">
                  Internship / Experience (Optional)
                </span>
                <input
                  type="text"
                  value={fields.experienceNote}
                  onChange={(e) => updateField("experienceNote", e.target.value)}
                  placeholder="e.g., Freelance Web Developer — Built client UI & APIs"
                  className="w-full rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#243B53]"
                />
              </label>
            </div>
          </section>
        )}

        {/* ATS-Ready Printable A4 Resume Sheet */}
        <article className="print-sheet space-y-6 rounded-3xl border border-[#E5EAF0] bg-white p-7 sm:p-11">
          <header className="border-b border-[#E5EAF0] pb-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#243B53]">
                {PERSONAL_INFO.name}
              </h1>
              {fields.location && (
                <span className="text-xs font-medium text-[#64748B]">
                  {fields.location}
                </span>
              )}
            </div>
            <p className="mt-1 text-base font-semibold text-[#356AE6]">
              {PERSONAL_INFO.role}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#64748B] sm:text-sm">
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#243B53]"
              >
                <Mail className="h-3.5 w-3.5 text-[#627D98]" />
                {SOCIAL_LINKS.email}
              </a>
              {fields.phone && <span>{fields.phone}</span>}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#D9E4F0] underline-offset-4 hover:text-[#243B53]"
              >
                GitHub Profile
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#D9E4F0] underline-offset-4 hover:text-[#243B53]"
              >
                LinkedIn Profile
              </a>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#64748B]">
              {RESUME_CONTENT.summary}
            </p>
          </header>

          <section>
            <h2 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
              Technical Skills
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  className="rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-3.5"
                >
                  <h3 className="font-display text-xs font-bold text-[#243B53]">
                    {category.label}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {category.items.map((item) => item.name).join(" • ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
              Selected Projects
            </h2>
            <div className="mt-3 space-y-3">
              {PROJECTS.filter((p) => !p.isPlaceholder).map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-[#E5EAF0] p-4"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#243B53]">
                      {project.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#627D98]">
                      {project.techStack.join(" • ")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64748B]">
                    {project.description}
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[#243B53]">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {fields.experienceNote && (
            <section>
              <h2 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
                Experience
              </h2>
              <div className="mt-3 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4 text-xs leading-relaxed text-[#243B53]">
                {fields.experienceNote}
              </div>
            </section>
          )}

          <section>
            <h2 className="font-display text-xs font-bold tracking-widest text-[#627D98] uppercase">
              Education &amp; Core Focus
            </h2>
            <div className="mt-3 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[#243B53]">
                  {fields.educationTitle || RESUME_CONTENT.education.degree}
                </h3>
                {fields.educationYears && (
                  <span className="text-xs font-semibold text-[#627D98]">
                    {fields.educationYears}
                  </span>
                )}
              </div>
              {fields.educationSubtitle && (
                <p className="mt-0.5 text-xs font-semibold text-[#356AE6]">
                  {fields.educationSubtitle}
                </p>
              )}
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                {RESUME_CONTENT.education.focus}
              </p>
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
