"use client";

import { useState } from "react";
import styles from "./Accordion.module.css";

export interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: readonly AccordionItem[];
  variant?: "default" | "faq";
  fillHeight?: boolean;
  defaultOpenIndex?: number | null;
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
    >
      <path
        d="M6 9L12 15L18 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Accordion({
  items,
  variant = "default",
  fillHeight = false,
  defaultOpenIndex = 0,
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const isFaq = variant === "faq";

  return (
    <div
      className={`${styles.accordion} ${isFaq ? styles.faq : ""} ${fillHeight && isFaq ? styles.faqFill : ""}`}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const isHovered = hoverIndex === index;
        return (
          <div
            key={item.question}
            className={`${styles.item} ${isOpen && isFaq ? styles.itemOpen : ""} ${isHovered && isFaq && !isOpen ? styles.itemHover : ""}`}
            onMouseEnter={isFaq ? () => setHoverIndex(index) : undefined}
            onMouseLeave={isFaq ? () => setHoverIndex(null) : undefined}
          >
            {isFaq ? (
              <h3 className={styles.questionHeading}>
                <button
                  type="button"
                  className={`${styles.trigger} ${isOpen ? styles.active : ""}`}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  id={`accordion-trigger-${index}`}
                >
                  <span className={styles.question}>{item.question}</span>
                  <span className={styles.chevronWrap}>
                    <Chevron open={isOpen} />
                  </span>
                </button>
              </h3>
            ) : (
              <button
                type="button"
                className={`${styles.trigger} ${isOpen ? styles.active : ""}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
              >
                {item.question}
                <span className={`${styles.icon} ${isOpen ? styles.iconOpen : ""}`}>
                  +
                </span>
              </button>
            )}
            <div
              className={`${styles.contentWrapper} ${isOpen ? styles.contentOpen : ""}`}
              {...(isFaq
                ? {
                    id: `accordion-panel-${index}`,
                    role: "region",
                    "aria-labelledby": `accordion-trigger-${index}`,
                  }
                : {})}
            >
              <div className={styles.content}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
