import type { NextConfig } from "next";
import path from "node:path";

const modernPolyfillStub = path.join(
  process.cwd(),
  "src/lib/modern-polyfill-stub.js"
);

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 70, 75],
  },
  experimental: {
    optimizePackageImports: ["jspdf", "jspdf-autotable"],
    // Keep each route's CSS separate so a page never ships other routes' styles
    // (this is what fixed the "unused CSS" audit — no cross-route leakage).
    cssChunking: false,
    // Inline each page's own (already route-scoped) CSS into the HTML to remove
    // render-blocking stylesheet requests and shorten the critical request chain.
    inlineCss: true,
  },
  async redirects() {
    return [
      {
        source: "/calcolo-stipendio-netto",
        destination: "/",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contattaci",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/chi-siamo",
        permanent: true,
      },
      {
        source: "/privacy-policy",
        destination: "/informativa-privacy",
        permanent: true,
      },
      {
        source: "/terms-and-conditions",
        destination: "/termini-e-condizioni",
        permanent: true,
      },
      {
        source: "/disclaimer",
        destination: "/avvertenze-legali",
        permanent: true,
      },
    ];
  },
  webpack(config) {
    // Next.js injects polyfill-module unconditionally; alias to a minimal stub so
    // Baseline 2020+ polyfills (Array.at, flat, fromEntries, etc.) are not shipped.
    config.resolve.alias = {
      ...config.resolve.alias,
      "../build/polyfills/polyfill-module": modernPolyfillStub,
      "next/dist/build/polyfills/polyfill-module": modernPolyfillStub,
    };
    return config;
  },
};

export default nextConfig;
