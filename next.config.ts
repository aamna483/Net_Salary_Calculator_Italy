import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["jspdf", "jspdf-autotable"],
  },
  async redirects() {
    return [
      {
        source: "/calcolo-stipendio-netto",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
