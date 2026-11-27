
import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",

  basePath: "/hemraj-portfolio",

  poweredByHeader: false,
  devIndicators: false,

  turbopack: {
    root: path.resolve(__dirname),
  },

  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
};

export default nextConfig;
