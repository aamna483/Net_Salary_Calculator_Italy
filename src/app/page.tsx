import type { Metadata } from "next";
import {
  BRAND_NAME,
  HOME_SLUG,
  SITE_FOCUS_KEYWORD,
  SITE_META_DESCRIPTION,
  SITE_META_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { HomePage } from "@/components/pages/HomePage";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { openGraphImages, twitterImages } from "@/lib/og-images";

const canonicalUrl = `${SITE_URL}${HOME_SLUG}`;

export const metadata: Metadata = {
  title: SITE_META_TITLE,
  description: SITE_META_DESCRIPTION,
  keywords: [
    SITE_FOCUS_KEYWORD,
    "stipendio netto 2026",
    "calcolatore stipendio lordo netto",
    "RAL netto",
    "contributi INPS",
    "IRPEF",
    "cuneo fiscale",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: canonicalUrl,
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
};

export default function RootPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={[{ name: BRAND_NAME, path: HOME_SLUG }]}
        organization
        webApplication
      />
      <HomePage />
    </>
  );
}
