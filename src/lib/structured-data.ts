import {
  AUTHOR_PAGE_SLUG,
  BRAND_NAME,
  HOME_SLUG,
  SITE_META_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { OG_IMAGES, type OgImageKey } from "@/lib/og-images";

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type ArticleSchemaInput = {
  title: string;
  description: string;
  url: string;
  imageKey?: OgImageKey;
  datePublished?: string;
  dateModified?: string;
};

const CONTENT_DATE_PUBLISHED = "2026-01-15";
const CONTENT_DATE_MODIFIED = "2026-07-01";

const publisher = {
  "@type": "Organization" as const,
  name: SITE_NAME,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject" as const,
    url: `${SITE_URL}/images/logo.webp`,
  },
};

const defaultAuthor = {
  "@type": "Person" as const,
  name: "Giulia Fontanelli",
  url: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
};

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.webp`,
    description: SITE_META_DESCRIPTION,
    sameAs: SOCIAL_LINKS.map((link) => link.href),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "info@netpayitalia.it",
      availableLanguage: ["Italian", "English"],
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}${HOME_SLUG}`,
    description: SITE_META_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}${HOME_SLUG}#calculator`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildWebApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Calcolo stipendio netto",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    url: `${SITE_URL}${HOME_SLUG}`,
    description: SITE_META_DESCRIPTION,
    inLanguage: "it-IT",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
    },
    publisher,
    featureList: [
      "Calcolo stipendio lordo-netto",
      "Stima contributi INPS",
      "Stima IRPEF e detrazioni",
      "Calcolo mensilita 12, 13 e 14",
    ],
  };
}

export function withHomeBreadcrumb(current: BreadcrumbItem): BreadcrumbItem[] {
  return [{ name: BRAND_NAME, path: HOME_SLUG }, current];
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === HOME_SLUG ? HOME_SLUG : item.path}`,
    })),
  };
}

export function buildArticleSchema({
  title,
  description,
  url,
  imageKey = "default",
  datePublished = CONTENT_DATE_PUBLISHED,
  dateModified = CONTENT_DATE_MODIFIED,
}: ArticleSchemaInput) {
  const image = OG_IMAGES[imageKey];

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    mainEntityOfPage: url,
    image: [`${SITE_URL}${image.src}`],
    datePublished,
    dateModified,
    inLanguage: "it-IT",
    author: defaultAuthor,
    publisher,
  };
}

export function buildAuthorProfileSchema(description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Autore",
    description,
    url: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
    inLanguage: "it-IT",
    mainEntity: {
      "@type": "Person",
      name: "Giulia Fontanelli",
      url: `${SITE_URL}${AUTHOR_PAGE_SLUG}`,
      image: `${SITE_URL}/images/author-giulia-fontanelli.webp`,
      jobTitle: "Autrice e curatrice dei contenuti",
      worksFor: publisher,
      affiliation: {
        "@type": "Organization",
        name: BRAND_NAME,
        url: SITE_URL,
      },
      knowsAbout: [
        "Calcolo stipendio netto",
        "Retribuzione lorda e netta",
        "Fiscalita del lavoro dipendente",
        "Contributi INPS",
        "IRPEF",
        "Busta paga",
      ],
    },
  };
}
