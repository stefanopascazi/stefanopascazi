import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // i.ytimg.com: miniature YouTube di Press Start Lab
  images: { qualities: [75, 90], remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },
  // Dev: test da 127.0.0.1 e sottodomini locali (es. dev.localhost)
  allowedDevOrigins: ["127.0.0.1", "*.localhost"],
  experimental: {
    agentFeedback: true,
    // 404 unica: ogni sito ha il proprio root layout
    globalNotFound: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
