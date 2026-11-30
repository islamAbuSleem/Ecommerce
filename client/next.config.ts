import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * `standalone` produces the self-contained server bundle the Dockerfile
   * copies into its runtime image. The Cloudflare Workers build (vinext)
   * emits its own bundle and must not have it, so it is opt-in per build
   * rather than always on.
   */
  ...(process.env.NEXT_STANDALONE === "1" ? { output: "standalone" as const } : {}),
  images: {
    // ProductCard renders seeded catalog photos through next/image.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
};

export default nextConfig;
