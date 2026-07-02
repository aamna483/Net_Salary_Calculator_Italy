import type { Metadata } from "next";
import { Inter } from "next/font/google";
import {
  HOME_SLUG,
  SITE_FOCUS_KEYWORD,
  SITE_META_DESCRIPTION,
  SITE_META_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { openGraphImages, twitterImages } from "@/lib/og-images";
import {
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/structured-data";
import "../styles/motion.css";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_META_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_META_DESCRIPTION,
  keywords: [
    SITE_FOCUS_KEYWORD,
    "stipendio netto 2026",
    "calcolatore stipendio lordo netto",
    "RAL netto",
    "contributi INPS",
    "IRPEF",
    "cuneo fiscale 2026",
  ],
  alternates: {
    canonical: `${SITE_URL}${HOME_SLUG}`,
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: `${SITE_URL}${HOME_SLUG}`,
    siteName: SITE_NAME,
    title: SITE_META_TITLE,
    description: SITE_META_DESCRIPTION,
    images: openGraphImages(SITE_META_TITLE, "home"),
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META_TITLE,
    description: SITE_META_DESCRIPTION,
    images: twitterImages("home"),
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.webp", type: "image/webp", sizes: "64x64" },
    ],
    apple: [{ url: "/apple-icon.webp", sizes: "180x180", type: "image/webp" }],
    shortcut: "/favicon.webp",
  },
};

const globalStructuredData = [
  buildOrganizationSchema(),
  buildWebsiteSchema(),
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={inter.variable}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(globalStructuredData),
          }}
        />
        {children}
      </body>
    </html>
  );
}
