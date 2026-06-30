import type { Metadata } from "next";
import { BustaPagaPage } from "@/components/pages/BustaPagaPage";
import {
  BUSTA_PAGA_PAGE_FOCUS_KEYWORD,
  BUSTA_PAGA_PAGE_META_DESCRIPTION,
  BUSTA_PAGA_PAGE_META_TITLE,
  BUSTA_PAGA_PAGE_SLUG,
  SITE_NAME,
  SITE_URL,
} from "@/lib/constants";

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
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: BUSTA_PAGA_PAGE_META_TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: BUSTA_PAGA_PAGE_META_TITLE,
    description: BUSTA_PAGA_PAGE_META_DESCRIPTION,
    images: ["/og-image.svg"],
  },
};

export default function ComeLeggereBustaPagaPage() {
  return <BustaPagaPage />;
}
