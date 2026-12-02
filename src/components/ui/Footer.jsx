"use client";

import { ArrowUp, Mail } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO, SOCIAL_LINKS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/TechIcons";

export default function Footer({ activeTab = "home", onSelectTab }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const year = new Date().getFullYear();

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    onSelectTab?.(id);
  };

  return (
    <footer className="no-print border-t border-[#E5EAF0] bg-white text-[#243B53]">
      <div className="mx-auto max-w-7xl px-5 pt-5 pb-20 sm:px-8 sm:pt-6 sm:pb-22 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-[#D9E4F0] pb-4 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          {/* Brand + Short Intro */}
          <div className="xl:max-w-[300px]">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, "home")}
              className="inline-flex items-center gap-2.5 rounded-lg"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#D9E4F0] bg-[#ECF1F7] font-display text-xs font-bold tracking-tight text-[#243B53]">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-base font-bold tracking-tight text-[#243B53]">
                {PERSONAL_INFO.name}
              </span>
            </a>

            <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
              Full Stack Developer &amp; App Developer crafting clean web
              applications, scalable backends, and mobile experiences.
            </p>
          </div>

          {/* Compact Inline Navigation Links */}
          <nav aria-label="Footer navigation" className="shrink-0">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-[13px]">
              {NAV_LINKS.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLinkClick(e, link.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`transition-colors ${
                        isActive
                          ? "font-semibold text-[#356AE6] underline decoration-[#356AE6] underline-offset-4"
                          : "text-[#64748B] hover:text-[#243B53]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Compact Socials + Back to Top */}
          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D9E4F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#ECF1F7] hover:text-[#356AE6]"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D9E4F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#ECF1F7] hover:text-[#356AE6]"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              aria-label="Send email"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#D9E4F0] bg-[#F8FAFC] px-2.5 text-xs font-medium text-[#243B53] transition-colors hover:border-[#627D98] hover:bg-[#ECF1F7] hover:text-[#356AE6]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-[#D9E4F0] bg-[#F8FAFC] px-3 text-xs font-semibold text-[#243B53] transition-all duration-200 hover:border-[#627D98] hover:bg-[#ECF1F7]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-4 flex flex-col items-start justify-between gap-2 text-[11px] text-[#64748B] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="text-[#64748B] transition-colors hover:text-[#243B53]"
          >
            {SOCIAL_LINKS.email}
          </a>
        </div>
      </div>
    </footer>
  );
}