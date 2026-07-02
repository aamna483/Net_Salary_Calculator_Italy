import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/constants";

export const OG_IMAGES = {
  home: {
    src: "/og/og-home.webp",
    width: 1200,
    height: 630,
  },
  irpef: {
    src: "/og/og-irpef.webp",
    width: 1200,
    height: 630,
  },
  ccnl: {
    src: "/og/og-ccnl.webp",
    width: 1200,
    height: 630,
  },
  tredicesima: {
    src: "/og/og-tredicesima.webp",
    width: 1200,
    height: 630,
  },
  bustaPaga: {
    src: "/og/og-busta-paga.webp",
    width: 1200,
    height: 630,
  },
  default: {
    src: "/og/og-default.webp",
    width: 1200,
    height: 630,
  },
} as const;

export type OgImageKey = keyof typeof OG_IMAGES;

export function openGraphImages(title: string, key: OgImageKey = "default") {
  const image = OG_IMAGES[key];
  return [
    {
      url: image.src,
      width: image.width,
      height: image.height,
      alt: title,
      type: "image/webp",
    },
  ];
}

export function twitterImages(key: OgImageKey = "default") {
  return [OG_IMAGES[key].src];
}

type SocialMetadataOptions = {
  title: string;
  description: string;
  url: string;
  imageKey?: OgImageKey;
  type?: "website" | "article";
};

export function createSocialMetadata({
  title,
  description,
  url,
  imageKey = "default",
  type = "website",
}: SocialMetadataOptions): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      locale: "it_IT",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: openGraphImages(title, imageKey),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: twitterImages(imageKey),
    },
  };
}
