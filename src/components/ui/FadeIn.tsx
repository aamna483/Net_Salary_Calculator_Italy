"use client";

import { useInView } from "@/lib/useInView";
import { useReducedMotion } from "@/lib/useReducedMotion";

const DIRECTION_CLASS = {
  up: "fade-in-up",
  down: "fade-in-down",
  left: "fade-in-left",
  right: "fade-in-right",
  none: "fade-in-none",
} as const;

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  direction?: keyof typeof DIRECTION_CLASS;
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
      className={[
        "fade-in",
        reducedMotion ? "fade-in-reduced" : DIRECTION_CLASS[direction],
        visible ? "fade-in-visible" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={reducedMotion ? undefined : { transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
