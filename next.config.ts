import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a plain static site into `out/`, so it can be hosted anywhere
  // (Cloudflare Pages, GitHub Pages, Vercel, Netlify).
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
