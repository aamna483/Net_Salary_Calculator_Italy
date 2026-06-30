import type { Metadata } from "next";
import { TredicesimaPage } from "@/components/pages/TredicesimaPage";
import {
  SITE_NAME,
  SITE_URL,
  TREDICESIMA_PAGE_FOCUS_KEYWORD,
  TREDICESIMA_PAGE_META_DESCRIPTION,
  TREDICESIMA_PAGE_META_TITLE,
  TREDICESIMA_PAGE_SLUG,
} from "@/lib/constants";

const canonicalUrl = `${SITE_URL}${TREDICESIMA_PAGE_SLUG}`;

export const metadata: Metadata = {
  title: {
    absolute: TREDICESIMA_PAGE_META_TITLE,
  },
  description: TREDICESIMA_PAGE_META_DESCRIPTION,
  keywords: [
    TREDICESIMA_PAGE_FOCUS_KEYWORD,
    "calcolo tredicesima",
    "calcolo quattordicesima",
    "calcolo TFR",
    "tassazione tredicesima",
    "stipendio netto tredicesima",
    "13esima mensilità",
    "14esima mensilità",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "article",
    locale: "it_IT",
    url: canonicalUrl,
    siteName: SITE_NAME,
    title: TREDICESIMA_PAGE_META_TITLE,
    description: TREDICESIMA_PAGE_META_DESCRIPTION,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: TREDICESIMA_PAGE_META_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TREDICESIMA_PAGE_META_TITLE,
    description: TREDICESIMA_PAGE_META_DESCRIPTION,
    images: ["/og-image.svg"],
  },
};

export default function CalcolaLaTredicesimaPage() {
  return <TredicesimaPage />;
}
