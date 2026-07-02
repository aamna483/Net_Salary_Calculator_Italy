"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import type { SiteImage } from "@/lib/site-image";
import styles from "./IrpefSectionSplit.module.css";

type IrpefSectionSplitProps = {
  image: SiteImage;
  imagePosition?: "left" | "right";
  priority?: boolean;
  children: ReactNode;
};

export function IrpefSectionSplit({
  image,
  imagePosition = "left",
  priority = false,
  children,
}: IrpefSectionSplitProps) {
  return (
    <FadeIn
      className={`${styles.split} ${imagePosition === "right" ? styles.splitReverse : ""}`}
    >
      <div className={styles.visual}>
        <div className={styles.visualFrame}>
          <Image
            src={image.src}
            alt={image.alt}
            title={image.description}
            fill
            priority={priority}
            loading={priority ? undefined : "lazy"}
            sizes="(max-width: 900px) 100vw, 44vw"
            className={styles.visualImage}
          />
          <div className={styles.visualShine} aria-hidden />
        </div>
      </div>
      <div className={styles.content}>{children}</div>
    </FadeIn>
  );
}
