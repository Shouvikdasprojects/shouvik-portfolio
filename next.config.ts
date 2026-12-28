import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Compatible across Vercel, Cloudflare Pages, and Cloudflare Workers (OpenNext)
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
