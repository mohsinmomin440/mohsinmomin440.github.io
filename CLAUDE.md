# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Next.js 15 portfolio website for Mohsinali Momin, deployed statically to GitHub Pages. Built with React 19, Tailwind CSS v4, Framer Motion, and GSAP.

## Commands

```bash
npm install          # Install dependencies
npm run dev          # Start development server (next dev)
npm run build        # Build static export to out/
npm run lint         # Run ESLint
npm start            # Preview local build (serves out/ with serve)
```

## Architecture & Structure

### App Router (Next.js 15)

- **`src/app/layout.js`** - Root layout with fonts (Manrope, Inter, DM Sans), metadata, and global CSS imports
- **`src/app/page.js`** - Homepage entry point, renders `PortfolioShell`
- **`src/app/resume/page.js`** - Interactive resume page with localStorage customization
- **`src/app/loading.js`** - Loading state using `SectionSkeleton` component
- **`src/app/error.js`** - Error boundary page
- **`src/app/not-found.js`** - 404 page with return-to-portfolio link
- **`src/app/globals.css`** - Tailwind CSS with inline theme configuration, custom scrollbar styles, and print media queries

### Core Components

**`src/components/PortfolioShell.jsx`** - Main orchestrator component managing:
- Section state (`activeTab`, `selectedProject`, `resumeOpen`)
- Hash-based navigation synchronization
- Dynamic section rendering via `renderActiveSection()`
- Modals (ProjectModal, ResumeModal)

**Section Components** (all in `src/components/sections/):
- `HeroSection.jsx` - Landing section with parallax portrait, intro copy, and CTAs
- `AboutSection.jsx` - Personal philosophy and development pillars
- `SkillsSection.jsx` - 12-column "Bento" grid of technology skills
- `ServicesSection.jsx` - Available services offerings
- `ProjectsSection.jsx` - Category-filterable project showcase with modal preview
- `JourneySection.jsx` - Timeline/learning journey
- `ContactSection.jsx` - Inquiry form (Formspree/webhook compatible)

**UI Components** (in `src/components/ui/`):
- `FloatingNav.jsx` - Bottom navigation dock with tooltips, Previous/Next arrows, and Resume action
- `ProjectModal.jsx` - Full-screen project preview dialog
- `ResumeModal.jsx` - Inline resume preview dialog
- `Footer.jsx` - Dark footer with navigation links and socials
- `ScrollProgress.jsx` - Top scroll progress bar (animated gradient)
- `MagneticButton.jsx` - Interactive button with hover physics (magnetic effect)
- `SectionSkeleton.jsx` - Loading placeholder with shimmer animation for dynamic imports

### Data Layer

**`src/data/portfolio.js`** - Single source of truth for all content:
- `PERSONAL_INFO` - Name, role, greeting, headlines, identities
- `SOCIAL_LINKS` - Email, GitHub, LinkedIn, resume URLs
- `SKILL_CATEGORIES` - Frontend, Backend, Database, Mobile, Tools
- `SERVICES` - Service offerings with numbers and highlights
- `PROJECTS` - Project array with techStack, images, GitHub/live URLs
- `JOURNEY_ITEMS` - Timeline entries
- `CONTACT_CONTENT` - Form labels and messaging

### Styling

**Color Palette** (defined in `globals.css` and `next.config.mjs`):
- `--bg-cloud: #F8FAFC` - Light background
- `--surface-white: #FFFFFF` - Cards/surfaces
- `--ink-navy: #243B53` - Primary text
- `--accent-slate: #627D98` - Secondary accents
- `--accent-royal: #356AE6` - Primary action color
- `--surface-mist: #D9E4F0` - Borders, placeholders

**Typography**: Manrope (headings), Inter (body), DM Sans (editorial)

### Build Output

Static export to `out/` directory, deployed via GitHub Actions to `gh-pages` branch. Configured with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`.

### Key Patterns

1. **Section Switching**: Hash-based navigation (`#home`, `#about`, etc.) with smooth scroll
2. **Dynamic Imports**: Sections use `next/dynamic` with `SectionSkeleton` loading states
3. **Motion Animations**: Framer Motion `AnimatePresence` for enter/exit, `motion.div` for page transitions
4. **Responsive Bento Grid**: Skills section uses asymmetric 12-column layout
5. **Modal Dialogs**: Project and Resume modals trap focus, handle Escape key, restore focus on close
6. **Accessibility**: All interactive elements have proper ARIA attributes, keyboard navigation support

### Assets

- **`public/images/me.webp`** - Profile portrait (main photo)
- **`public/images/projects/*.webp`** - Project preview images (webp format)
- **`src/assets/projects/*.jpg`** - Source images (not used in production)
- **`public/resume/Mohsinali-Momin-Resume.pdf`** - Downloadable resume

### GitHub Workflows

- **`.github/workflows/ci.yml`** - Runs lint + build on PRs
- **`.github/workflows/deploy.yml`** - Deploys to GitHub Pages on push to main