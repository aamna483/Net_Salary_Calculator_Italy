"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import styles from "./section-media.module.css";

export type SectionMediaVariant = "split-left" | "split-right" | "background" | "strip";

type SectionMediaLayoutProps = {
  image: string;
  alt: string;
  variant?: SectionMediaVariant;
  priority?: boolean;
  className?: string;
  overlayClassName?: string;
  imageClassName?: string;
  frameClassName?: string;
  fadeDirection?: "up" | "down" | "left" | "right" | "none";
  children: ReactNode;
};

export function SectionMediaLayout({
  image,
  alt,
  variant = "split-left",
  priority = false,
  className = "",
  overlayClassName = "",
  imageClassName = "",
  frameClassName = "",
  fadeDirection = "up",
  children,
}: SectionMediaLayoutProps) {
  if (variant === "strip") {
    return (
      <>
        <div className={`${styles.strip} ${className}`}>
          <Image
            src={image}
            alt={alt}
            fill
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
        <div className={styles.backdrop} aria-hidden>
          <Image
            src={image}
            alt=""
            fill
            priority={priority}
            sizes="100vw"
            className={`${styles.backdropImage} ${imageClassName}`}
          />
          <div className={`${styles.backdropOverlay} ${overlayClassName}`} />
        </div>
        <div className={styles.stageContent}>{children}</div>
      </div>
    );
  }

  const isRight = variant === "split-right";

  return (
    <FadeIn
      direction={fadeDirection}
      className={`${styles.split} ${isRight ? styles.splitReverse : ""} ${className}`}
    >
      <div className={styles.visual}>
        <div className={`${styles.visualFrame} ${frameClassName}`}>
          <Image
            src={image}
            alt={alt}
            fill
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
