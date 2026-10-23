import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // CODA_DIST lets local test builds use their own folder, so they never clobber a running `next dev`
  ...(process.env.CODA_DIST ? { distDir: process.env.CODA_DIST } : {}),
  outputFileTracingRoot: path.join(__dirname),
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "motion"],
  },
};

export default nextConfig;
