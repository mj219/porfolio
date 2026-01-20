import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Ensure the build succeeds even if Redis is unavailable
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
};

export default nextConfig;
