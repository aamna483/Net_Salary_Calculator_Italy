import type { Metadata } from "next";
import { IrpefPage } from "@/components/pages/IrpefPage";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { openGraphImages, twitterImages } from "@/lib/og-images";
import {
  IRPEF_PAGE_FOCUS_KEYWORD,
  IRPEF_PAGE_META_DESCRIPTION,
  IRPEF_PAGE_META_TITLE,
  IRPEF_PAGE_SLUG,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { withHomeBreadcrumb } from "@/lib/structured-data";

const canonicalUrl = `${SITE_URL}${IRPEF_PAGE_SLUG}`;

export const metadata: Metadata = {
  title: {
    absolute: IRPEF_PAGE_META_TITLE,
  },
  description: IRPEF_PAGE_META_DESCRIPTION,
  keywords: [
    IRPEF_PAGE_FOCUS_KEYWORD,
    "aliquote IRPEF 2026",
    "scaglioni IRPEF 2025",
    "imposta sul reddito",
    "detrazioni IRPEF",
    "calcolo IRPEF",
    "riforma fiscale Italia",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "article",
    locale: "it_IT",
    url: canonicalUrl,
    siteName: SITE_NAME,
    title: IRPEF_PAGE_META_TITLE,
    description: IRPEF_PAGE_META_DESCRIPTION,
    images: openGraphImages(IRPEF_PAGE_META_TITLE, "irpef"),
  },
  twitter: {
    card: "summary_large_image",
    title: IRPEF_PAGE_META_TITLE,
    description: IRPEF_PAGE_META_DESCRIPTION,
    images: twitterImages("irpef"),
  },
};

export default function ScaglioniIrpefPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Scaglioni IRPEF",
          path: IRPEF_PAGE_SLUG,
        })}
        article={{
          title: IRPEF_PAGE_META_TITLE,
          description: IRPEF_PAGE_META_DESCRIPTION,
          url: canonicalUrl,
          imageKey: "irpef",
        }}
      />
      <IrpefPage />
    </>
  );
}
