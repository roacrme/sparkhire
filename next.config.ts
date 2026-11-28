import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve via Vercel Next.js runtime (not a public/-only static upload).
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
