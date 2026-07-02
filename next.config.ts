import type { NextConfig } from "next";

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
};

export default nextConfig;
