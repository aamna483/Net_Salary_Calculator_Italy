"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import type { SiteImage } from "@/lib/site-image";
import styles from "./section-media.module.css";

export type SectionMediaVariant = "split-left" | "split-right" | "background" | "strip";

type SectionMediaLayoutProps = {
  image: SiteImage;
  variant?: SectionMediaVariant;
  priority?: boolean;
  className?: string;
  overlayClassName?: string;
  imageClassName?: string;
  frameClassName?: string;
  fadeDirection?: "up" | "down" | "left" | "right" | "none";
  /**
   * Optional heading (label + title) for split variants. When provided, the
   * heading renders above the content on the text column for desktop, and the
   * mobile stacking order becomes: heading -> image -> content.
   */
  heading?: ReactNode;
  children: ReactNode;
};

function MediaImage({
  image,
  className,
  sizes,
  priority = false,
}: {
  image: SiteImage;
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      title={image.description}
      fill
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      quality={70}
      className={className}
    />
  );
}

export function SectionMediaLayout({
  image,
  variant = "split-left",
  priority = false,
  className = "",
  overlayClassName = "",
  imageClassName = "",
  frameClassName = "",
  fadeDirection = "up",
  heading,
  children,
}: SectionMediaLayoutProps) {
  if (variant === "strip") {
    return (
      <>
        <div className={`${styles.strip} ${className}`}>
          <MediaImage
            image={image}
            priority={priority}
            sizes="1180px"
            className={`${styles.stripImage} ${imageClassName}`}
          />
          <div className={`${styles.stripOverlay} ${overlayClassName}`} aria-hidden />
        </div>
        {children}
      </>
    );
  }

  if (variant === "background") {
    return (
      <div className={`${styles.stage} ${styles.stageFullBleed} ${className}`}>
        <div className={styles.backdrop}>
          <MediaImage
            image={image}
            priority={priority}
            sizes="100vw"
            className={`${styles.backdropImage} ${imageClassName}`}
          />
          <div className={`${styles.backdropOverlay} ${overlayClassName}`} aria-hidden />
        </div>
        <div className={styles.stageContent}>{children}</div>
      </div>
    );
  }

  const isRight = variant === "split-right";
  const hasHeading = Boolean(heading);

  return (
    <FadeIn
      direction={fadeDirection}
      className={`${styles.split} ${isRight ? styles.splitReverse : ""} ${
        hasHeading ? styles.hasHeading : ""
      } ${className}`}
    >
      {hasHeading ? <div className={styles.headingArea}>{heading}</div> : null}
      <div className={styles.visual}>
        <div className={`${styles.visualFrame} ${frameClassName}`}>
          <MediaImage
            image={image}
            priority={priority}
            sizes="(max-width: 900px) 100vw, 44vw"
            className={`${styles.visualImage} ${imageClassName}`}
          />
          <div className={styles.visualShine} aria-hidden />
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </FadeIn>
  );
}
