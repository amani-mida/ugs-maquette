import type { NextConfig } from "next";

/** En ligne, seule la maquette 3 est montrée. En local, les trois maquettes restent accessibles. */
const otherMockups = ["/", "/about", "/services/:path*", "/blog/:path*", "/contact", "/legal/:path*", "/maquette-2/:path*"];

const nextConfig: NextConfig = {
  async redirects() {
    return process.env.VERCEL
      ? otherMockups.map((source) => ({ source, destination: "/maquette-3", permanent: false }))
      : [];
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "images.pexels.com", pathname: "/**" },
    ],
  },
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
