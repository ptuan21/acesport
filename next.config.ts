import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photography. Replace these seeds with real company photos
    // (host them locally in /public or behind your internal CDN).
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
