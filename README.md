# Mohsinali Momin — Full Stack & App Developer Portfolio

A light-theme editorial developer portfolio built with **Next.js 15**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, and **GSAP**, deployed statically to GitHub Pages.

## Live Site

- **Portfolio**: https://mohsinmomin440.github.io/
- **GitHub**: https://github.com/mohsinmomin440
- **LinkedIn**: https://www.linkedin.com/in/mohsinali-momin-910a64385

## Key Features

- **Cloud White & Slate Blue Editorial Design**: Light surfaces (`#F8FAFC`, `#FFFFFF`), Deep Slate Navy (`#243B53`) typography, Slate Blue (`#627D98` → `#356AE6`) accents, and themed custom scrollbars.
- **Single-Tab View Switching & Floating Dock**: Bottom floating navigation pill with smooth section transitions, adaptive mobile/tablet hover tooltips, Previous/Next steppers, and instant Resume access.
- **12-Column Editorial Skills Bento**: Categorized stack across Frontend, Backend, Database, Mobile Development, and Development Tools with interactive category spotlight filtering.
- **Selected Works Showcase**: Category filter tabs, hover image zoom, and an interactive Case Study & Architecture Preview modal.
- **Downloadable Resume PDF & Live Customizer**: Downloadable 1-page A4 resume (`/resume/Mohsinali-Momin-Resume.pdf`) plus an interactive `/resume` customizer and printable CV view.
- **Guided Contact Experience**: Quick inquiry topic chips, live IST time indicator, copyable contact channels, Formspree/webhook support, and prefilled `mailto:` fallback.

## Local Development

```bash
npm install
npm run dev
```

## Static Build & Export

```bash
npm run lint
npm run build
npm start
```

Next.js exports the static bundle into `out/` (including `.nojekyll`) for automated GitHub Pages deployment via `.github/workflows/deploy.yml`. Run `npm start` after building to preview that exported site locally.
