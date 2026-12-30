# Mohsinali Momin: portfolio

Built with Next.js, React, TypeScript and Tailwind CSS.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

| To change | Edit |
| --- | --- |
| Name, email, links, projects, education | `src/data/site.ts` |
| Skills | `src/data/skills.ts` |
| Colours, hover effects and animations | `src/app/globals.css` |
| Experience | `src/data/experience.ts` |
| Address of the published site | `url` in `src/data/site.ts` (needed for share previews and the sitemap) |
| Share preview image | Edit `scripts/og-image.html` and save a 1200 x 630 screenshot as `src/app/opengraph-image.jpg` |
| CV | Edit `cv/cv.html`, open it in a browser and print to PDF as `public/Mohsinali_Momin_CV.pdf` |

To deploy, upload the `out/` folder to any static host, such as Cloudflare Pages.
