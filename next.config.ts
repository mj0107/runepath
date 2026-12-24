import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  headers() {
    return [
      {
        source: "/lor/:path*.:ext(webp|png|svg)",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600" }],
      },
    ];
  },
  experimental: {
    agentFeedback: true,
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
