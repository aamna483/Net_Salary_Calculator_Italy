"use client";

import { Heading } from "@/components/ui/Heading";
import { FadeIn } from "@/components/ui/FadeIn";
import styles from "./irpef-shared.module.css";

type IrpefSectionHeaderProps = {
  label: string;
  title?: string;
  description: string;
  align?: "center" | "left";
  className?: string;
};

export function IrpefSectionHeader({
  label,
  title,
  description,
  align = "center",
  className = "",
}: IrpefSectionHeaderProps) {
  return (
    <FadeIn
      className={`${styles.header} ${align === "left" ? styles.headerLeft : ""} ${className}`}
    >
      <span className="section-label">{label}</span>
      {title ? <Heading level={2}>{title}</Heading> : null}
      <p>{description}</p>
    </FadeIn>
  );
}
