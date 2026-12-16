import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Source photos are 1600px wide, so larger variants add work without adding quality.
    deviceSizes: [390, 640, 828, 1080, 1200, 1600],
    // WebP only: AVIF encoding is much slower on the server for little gain on these photos.
    formats: ["image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
