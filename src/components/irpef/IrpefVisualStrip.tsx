"use client";

import Image from "next/image";
import styles from "./IrpefVisualStrip.module.css";
import pageStyles from "./irpef-page.module.css";

type IrpefVisualStripProps = {
  image: string;
  alt: string;
};

export function IrpefVisualStrip({ image, alt }: IrpefVisualStripProps) {
  return (
    <div className={`${pageStyles.visualStrip} ${styles.strip}`}>
      <Image src={image} alt={alt} fill sizes="1180px" className={styles.stripImage} />
      <div className={styles.stripOverlay} aria-hidden />
    </div>
  );
}
