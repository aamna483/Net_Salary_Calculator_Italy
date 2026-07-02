export type SiteImage = {
  src: string;
  alt: string;
  description: string;
};

export function siteImage(
  src: string,
  alt: string,
  description: string
): SiteImage {
  return { src, alt, description };
}
