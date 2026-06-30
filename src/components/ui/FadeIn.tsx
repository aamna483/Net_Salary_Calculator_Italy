"use client";

import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./FadeIn.module.css";

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
}

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: FadeInProps) {
  const { ref, isInView } = useInView();
  const reducedMotion = useReducedMotion();
  const visible = reducedMotion || isInView;

  return (
    <div
      ref={ref}
      className={`${styles.fadeIn} ${reducedMotion ? styles.reducedMotion : styles[direction]} ${visible ? styles.visible : ""} ${className}`}
      style={reducedMotion ? undefined : { transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
