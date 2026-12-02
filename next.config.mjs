/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,

  // Image optimization for static export
  images: {
    unoptimized: true,
  },

  // Performance optimizations
  experimental: {
    // Enable gzip compression support
    gzip: true,
  },

  // Asset prefix for GitHub Pages subdirectory deployment
  // Uncomment if deploying to username.github.io/repository
  // assetPrefix: "/",

  // Note: For static exports, use GitHub Actions workflow to inject security headers:
  // https://nextjs.org/docs/messages/export-no-custom-routes
};

export default nextConfig;