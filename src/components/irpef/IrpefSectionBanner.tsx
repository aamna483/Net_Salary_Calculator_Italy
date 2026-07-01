"use client";

import Image from "next/image";
import styles from "./IrpefSectionBanner.module.css";

type IrpefSectionBannerProps = {
  image: string;
  alt: string;
};

export function IrpefSectionBanner({ image, alt }: IrpefSectionBannerProps) {
  return (
    <div className={styles.banner}>
      <Image src={image} alt={alt} fill sizes="880px" className={styles.bannerImage} />
      <div className={styles.bannerOverlay} aria-hidden />
    </div>
  );
}
