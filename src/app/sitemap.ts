import type { MetadataRoute } from "next";
import {
  ABOUT_PAGE_SLUG,
  BUSTA_PAGA_PAGE_SLUG,
  CONTACT_PAGE_SLUG,
  CCNL_COMMERCIO_PAGE_SLUG,
  DISCLAIMER_PAGE_SLUG,
  HOME_SLUG,
  IRPEF_PAGE_SLUG,
  PRIVACY_PAGE_SLUG,
  SITE_URL,
  TERMS_PAGE_SLUG,
  TREDICESIMA_PAGE_SLUG,
} from "@/lib/constants";

const HIGH_PRIORITY_ROUTES = new Set([
  HOME_SLUG,
  IRPEF_PAGE_SLUG,
  CCNL_COMMERCIO_PAGE_SLUG,
  TREDICESIMA_PAGE_SLUG,
  BUSTA_PAGA_PAGE_SLUG,
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    HOME_SLUG,
    IRPEF_PAGE_SLUG,
    CCNL_COMMERCIO_PAGE_SLUG,
    TREDICESIMA_PAGE_SLUG,
    BUSTA_PAGA_PAGE_SLUG,
    PRIVACY_PAGE_SLUG,
    TERMS_PAGE_SLUG,
    DISCLAIMER_PAGE_SLUG,
    CONTACT_PAGE_SLUG,
    ABOUT_PAGE_SLUG,
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: HIGH_PRIORITY_ROUTES.has(route) ? "weekly" : "monthly",
    priority: route === HOME_SLUG ? 1 : HIGH_PRIORITY_ROUTES.has(route) ? 0.9 : 0.7,
  }));
}
