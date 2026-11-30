import type { NextConfig } from "next";

// Fully static site: `next build` writes plain HTML/CSS/JS to ./out.
// Redirects and response headers for hosting live in vercel.json
// (static exports cannot use next.config redirects).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true }, // images are pre-optimised by scripts/optimize-images.mjs
  experimental: {
    globalNotFound: true, // single 404 page shared by the EN and VI root layouts
  },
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
