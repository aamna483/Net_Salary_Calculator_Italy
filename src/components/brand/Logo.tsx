import Image from "next/image";
import { BRAND_NAME } from "@/lib/constants";
import { siteImage } from "@/lib/site-image";
import styles from "./Logo.module.css";

const LOGO_IMAGE = siteImage(
  "/images/logo.webp",
  BRAND_NAME,
  `Logo di ${BRAND_NAME}, calcolatore dello stipendio netto in Italia`
);

interface LogoProps {
  variant?: "light" | "dark";
  size?: "header" | "headerMobile" | "footer" | "icon";
  className?: string;
}

const iconSizes = {
  header: 36,
  headerMobile: 32,
  footer: 42,
  icon: 32,
} as const;

export function Logo({
  variant = "light",
  size = "header",
  className,
}: LogoProps) {
  const iconPx = iconSizes[size];
  const showWordmark = size !== "icon";
  const wordmarkClass =
    variant === "dark"
      ? `${styles.wordmark} ${styles.wordmarkDark}`
      : styles.wordmark;

  if (!showWordmark) {
    return (
      <Image
        src={LOGO_IMAGE.src}
        alt={LOGO_IMAGE.alt}
        title={LOGO_IMAGE.description}
        width={iconPx}
        height={iconPx}
        className={`${styles.iconOnly} ${className ?? ""}`}
        priority
      />
    );
  }

  return (
    <span className={`${styles.brand} ${className ?? ""}`}>
      <Image
        src={LOGO_IMAGE.src}
        alt=""
        title={LOGO_IMAGE.description}
        width={iconPx}
        height={iconPx}
        className={styles.mark}
        priority
        aria-hidden
      />
      <span className={wordmarkClass}>
        <span className={styles.title}>{BRAND_NAME}</span>
      </span>
    </span>
  );
}
