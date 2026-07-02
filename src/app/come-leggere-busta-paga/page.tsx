import type { Metadata } from "next";
import { BustaPagaPage } from "@/components/pages/BustaPagaPage";
import { PageStructuredData } from "@/components/seo/PageStructuredData";
import { openGraphImages, twitterImages } from "@/lib/og-images";
import {
  BUSTA_PAGA_PAGE_FOCUS_KEYWORD,
  BUSTA_PAGA_PAGE_META_DESCRIPTION,
  BUSTA_PAGA_PAGE_META_TITLE,
  BUSTA_PAGA_PAGE_SLUG,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";
import { withHomeBreadcrumb } from "@/lib/structured-data";

const canonicalUrl = `${SITE_URL}${BUSTA_PAGA_PAGE_SLUG}`;

export const metadata: Metadata = {
  title: {
    absolute: BUSTA_PAGA_PAGE_META_TITLE,
  },
  description: BUSTA_PAGA_PAGE_META_DESCRIPTION,
  keywords: [
    BUSTA_PAGA_PAGE_FOCUS_KEYWORD,
    "busta paga",
    "cedolino paga",
    "retribuzione lorda netta",
    "detrazioni busta paga",
    "voci retributive",
    "codici fiscali busta paga",
  ],
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    type: "article",
    locale: "it_IT",
    url: canonicalUrl,
    siteName: SITE_NAME,
    title: BUSTA_PAGA_PAGE_META_TITLE,
    description: BUSTA_PAGA_PAGE_META_DESCRIPTION,
    images: openGraphImages(BUSTA_PAGA_PAGE_META_TITLE, "bustaPaga"),
  },
  twitter: {
    card: "summary_large_image",
    title: BUSTA_PAGA_PAGE_META_TITLE,
    description: BUSTA_PAGA_PAGE_META_DESCRIPTION,
    images: twitterImages("bustaPaga"),
  },
};

export default function ComeLeggereBustaPagaPage() {
  return (
    <>
      <PageStructuredData
        breadcrumbs={withHomeBreadcrumb({
          name: "Come leggere busta paga",
          path: BUSTA_PAGA_PAGE_SLUG,
        })}
        article={{
          title: BUSTA_PAGA_PAGE_META_TITLE,
          description: BUSTA_PAGA_PAGE_META_DESCRIPTION,
          url: canonicalUrl,
          imageKey: "bustaPaga",
        }}
      />
      <BustaPagaPage />
    </>
  );
}
