import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    // All artwork is pre-optimised to WebP at build time, so the runtime
    // optimiser is not required (keeps deploys dependency-free).
    unoptimized: true,
    formats: ["image/webp"],
  },
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
};

export default nextConfig;
