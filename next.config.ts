import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Uncomment to enable static export for deployment to CDN / GitHub Pages
  // output: "export",

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },

  // Performance
  compress: true,

  // Strict mode
  reactStrictMode: true,
};

export default nextConfig;
