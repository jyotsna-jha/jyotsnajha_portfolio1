import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is plain files on Cloudflare Pages, which publishes the `build` folder.
  output: "export",
  distDir: process.env.NODE_ENV === "production" ? "build" : undefined,
  images: {
    // No image server there. The files in src/assets are already sized and compressed.
    unoptimized: true,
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
