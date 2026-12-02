"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_LINKS } from "@/data/portfolio";
import Preloader from "@/components/ui/Preloader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import FloatingNav from "@/components/ui/FloatingNav";
import Footer from "@/components/ui/Footer";
import ProjectModal from "@/components/ui/ProjectModal";
import ResumeModal from "@/components/ui/ResumeModal";
import SectionSkeleton from "@/components/ui/SectionSkeleton";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import JourneySection from "@/components/sections/JourneySection";
import ContactSection from "@/components/sections/ContactSection";

const VALID_TABS = new Set(NAV_LINKS.map((item) => item.id));

export default function PortfolioShell() {
  const [activeTab, setActiveTab] = useState("home");
  const [isTabLoading, setIsTabLoading] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const switchTimerRef = useRef(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hashId = window.location.hash.replace(/^#/, "");
      if (VALID_TABS.has(hashId)) {
        setActiveTab(hashId);
      }
    };

    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      if (switchTimerRef.current) window.clearTimeout(switchTimerRef.current);
    };
  }, []);

  const handleSelectTab = useCallback(
    (tabId) => {
      if (!VALID_TABS.has(tabId)) return;

      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }

      if (tabId !== activeTab && !prefersReducedMotion) {
        setIsTabLoading(true);
        switchTimerRef.current = window.setTimeout(() => {
          setIsTabLoading(false);
        }, 220);
      } else {
        setIsTabLoading(false);
      }

      setActiveTab(tabId);
      if (typeof window !== "undefined") {
        const nextHash = `#${tabId}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, "", nextHash);
        }
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [activeTab, prefersReducedMotion]
  );

  const renderActiveSection = () => {
    switch (activeTab) {
      case "home":
        return <HeroSection onSelectTab={handleSelectTab} />;
      case "about":
        return <AboutSection />;
      case "skills":
        return <SkillsSection />;
      case "services":
        return <ServicesSection />;
      case "projects":
        return <ProjectsSection onSelectProject={setSelectedProject} />;
      case "journey":
        return <JourneySection />;
      case "contact":
        return <ContactSection onOpenResume={() => setResumeOpen(true)} />;
      default:
        return <HeroSection onSelectTab={handleSelectTab} />;
    }
  };

  return (
    <>
      <Preloader />
      <ScrollProgress />

      <div className="flex min-h-screen flex-col">
        <main id="main-content" className="flex flex-1 flex-col">
          <AnimatePresence mode="wait">
            {isTabLoading ? (
              <motion.div
                key={`skeleton-${activeTab}`}
                initial={{ opacity: 0.4 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
                className="flex flex-1 flex-col"
              >
                <SectionSkeleton variant={activeTab} />
              </motion.div>
            ) : (
              <motion.div
                key={activeTab}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                }
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-1 flex-col"
              >
                {renderActiveSection()}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer activeTab={activeTab} onSelectTab={handleSelectTab} />
      </div>

      <FloatingNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
