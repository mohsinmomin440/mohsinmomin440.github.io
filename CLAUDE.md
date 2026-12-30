# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev     # http://localhost:3000
npm run build   # static export to out/, then scripts/fix-export.mjs
npm run lint
npx tsc --noEmit
```

There is no test suite. `npm start` (`next start`) does not work with `output: "export"`; to check a production build, serve `out/` with any static file server.

## Architecture

A personal portfolio: Next.js App Router, React, TypeScript and Tailwind CSS v4, exported as a plain static site (`output: "export"`). Nothing runs on a server, so route handlers that need a request, server actions and image optimization are unavailable. The contact form only builds a `mailto:` link. Deploy by uploading `out/` to any static host.

`scripts/fix-export.mjs` works around Next writing prefetch files to nested folders on Windows, where the browser requests flat dotted names. Always build with `npm run build`, not `next build` alone.

**Layout.** `src/app/layout.tsx` renders the sticky `Header`, the page and the `Footer`. Every page except Home starts with `PageHead` (the dark band) followed by a `wrap` container, mostly made of `Row`s. Shared pieces are in `src/components/ui.tsx`. Below `lg` the links are in `MobileNav`, a bar at the bottom of the screen, instead of the header. Only `Header`, `MobileNav` and `ContactForm` are client components.

**Content lives in `src/data/`**, not in the pages: `site.ts` (personal details, navigation, projects, education), `skills.ts` and `experience.ts`. Some of it is linked by position or name, which the type checker will not catch:

- `featured` in `site.ts` and `selected` in `src/app/cv/page.tsx` pick projects by array index (`websites[0]`, `apps[2]`), so reordering or inserting projects changes what they show.
- Project anchors come from `slug(name)`. Renaming a project breaks the hardcoded `/projects#...` links in `experience.ts` and `featured`.
- `logo` in `skills.ts` is a file name (without `.svg`) in `public/logos`.

**The CV exists twice.** `/cv` is built from `src/data/`, while the downloadable PDF is made by hand: edit `cv/cv.html`, open it in a browser and print it to `public/Mohsinali_Momin_CV.pdf`. Content changes usually need both.

## Styling

- Tailwind runs through the `@tailwindcss/turbopack` loader set in `next.config.ts`. There is no PostCSS or Tailwind config file; theme colours and custom utilities are defined in `src/app/globals.css`.
- The design is built on two colours side by side, `#2C3E50` (primary) and `#34495E` (secondary). `split` paints both bands and `split-grid` lays content out on them; both meet at `--offset` (set on `html`, per breakpoint), so the bands line up between header, hero and footer. Below `md` a `split` is primary only.
- `btn-main` and `btn-line` are for white backgrounds, `btn-white` and `btn-ghost` for the dark bands. `link` adapts by itself inside `split`.
- The project filter on `/projects` is pure CSS (`has-[...:checked]` with `data-kind`), with no JavaScript state.
