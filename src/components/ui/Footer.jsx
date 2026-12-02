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
    <footer className="no-print border-t border-[#1C3045] bg-[#243B53] text-white">
      <div className="mx-auto max-w-7xl px-5 pt-5 pb-20 sm:px-8 sm:pt-6 sm:pb-22 lg:px-12">
        <div className="flex flex-col gap-4 border-b border-white/12 pb-4 xl:flex-row xl:items-center xl:justify-between xl:gap-6">
          {/* Brand + Short Intro */}
          <div className="xl:max-w-[300px]">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, "home")}
              className="inline-flex items-center gap-2.5 rounded-lg"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-white/10 font-display text-xs font-bold tracking-tight text-white">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-base font-bold tracking-tight text-white">
                {PERSONAL_INFO.name}
              </span>
            </a>

            <p className="mt-2 text-xs leading-relaxed text-[#CBD5E1]">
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
                          ? "font-semibold text-white underline decoration-[#627D98] underline-offset-4"
                          : "text-[#CBD5E1] hover:text-white"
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
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              aria-label="Send email"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 text-xs font-medium text-[#E2E8F0] transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-4 flex flex-col items-start justify-between gap-2 text-[11px] text-[#9FB3C8] sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <a
            href={`mailto:${SOCIAL_LINKS.email}`}
            className="text-[#CBD5E1] transition-colors hover:text-white"
          >
            {SOCIAL_LINKS.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
