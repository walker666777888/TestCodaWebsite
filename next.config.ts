import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // CODA_DIST lets local test builds use their own folder, so they never clobber a running `next dev`
  ...(process.env.CODA_DIST ? { distDir: process.env.CODA_DIST } : {}),
  outputFileTracingRoot: path.join(__dirname),
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
};

export default nextConfig;
