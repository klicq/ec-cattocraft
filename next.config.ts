import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true, qualities: [75, 85] },
  poweredByHeader: false,
  devIndicators: false,
  // Match the two available Workers Builds vCPUs during the large multilingual export.
  experimental: { cpus: 2 },
};

export default nextConfig;
