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
    // Seed catalog serves product photos from picsum; ProductCard renders via next/image.
    remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }],
  },
};

export default nextConfig;
