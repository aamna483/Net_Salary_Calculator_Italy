import type { Metadata } from "next";
import { CcnlPage } from "@/components/pages/CcnlPage";
import { openGraphImages, twitterImages } from "@/lib/og-images";
import {
  CCNL_COMMERCIO_PAGE_FOCUS_KEYWORD,
  CCNL_COMMERCIO_PAGE_META_DESCRIPTION,
  CCNL_COMMERCIO_PAGE_META_TITLE,
  CCNL_COMMERCIO_PAGE_SLUG,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";

const canonicalUrl = `${SITE_URL}${CCNL_COMMERCIO_PAGE_SLUG}`;

export const metadata: Metadata = {
  title: {
    absolute: CCNL_COMMERCIO_PAGE_META_TITLE,
  },
  description: CCNL_COMMERCIO_PAGE_META_DESCRIPTION,
  keywords: [
    CCNL_COMMERCIO_PAGE_FOCUS_KEYWORD,
    "tabelle retributive commercio",
    "livelli ccnl commercio",
    "stipendio netto commercio",
    "apprendistato commercio",
    "ccnl terziario 2026",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "article",
    locale: "it_IT",
    url: canonicalUrl,
    siteName: SITE_NAME,
    title: CCNL_COMMERCIO_PAGE_META_TITLE,
    description: CCNL_COMMERCIO_PAGE_META_DESCRIPTION,
    images: openGraphImages(CCNL_COMMERCIO_PAGE_META_TITLE, "ccnl"),
  },
  twitter: {
    card: "summary_large_image",
    title: CCNL_COMMERCIO_PAGE_META_TITLE,
    description: CCNL_COMMERCIO_PAGE_META_DESCRIPTION,
    images: twitterImages("ccnl"),
  },
};

export default function CcnlCommercioPage() {
  return <CcnlPage />;
}
