import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The parent directory contains an unrelated lockfile; pin the root.
  turbopack: { root: __dirname },
};

export default nextConfig;
