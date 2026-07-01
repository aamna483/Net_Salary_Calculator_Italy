"use client";

import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import type { AccordionItem } from "@/components/ui/Accordion";
import { toHeadingCase } from "@/lib/heading-case";
import styles from "@/components/sections/FAQ.module.css";

function FaqChevron({ open }: { open: boolean }) {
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

function FaqCardArticle({
  item,
  isOpen,
  isHovered = false,
  index,
  onToggle,
  onHoverEnter,
  onHoverLeave,
}: {
  item: AccordionItem;
  isOpen: boolean;
  isHovered?: boolean;
  index: number;
  onToggle?: () => void;
  onHoverEnter?: () => void;
  onHoverLeave?: () => void;
}) {
  return (
    <article
      className={`${styles.faqCard} ${isOpen ? styles.faqCardOpen : ""} ${isHovered && !isOpen ? styles.faqCardHover : ""}`}
      onMouseEnter={onHoverEnter}
      onMouseLeave={onHoverLeave}
    >
      <h3 className={styles.faqQuestion}>
        <button
          type="button"
          className={styles.faqTrigger}
          onClick={onToggle}
          aria-expanded={isOpen}
          id={`faq-trigger-${index}`}
          tabIndex={onToggle ? undefined : -1}
        >
          <span className={styles.faqQuestionText}>{toHeadingCase(item.question)}</span>
          <span className={styles.chevronWrap}>
            <FaqChevron open={isOpen} />
          </span>
        </button>
      </h3>
      <div
        className={`${styles.faqContentWrapper} ${isOpen ? styles.faqContentOpen : ""}`}
        id={`faq-panel-${index}`}
        role="region"
        aria-labelledby={`faq-trigger-${index}`}
        aria-hidden={!isOpen}
        inert={isOpen ? undefined : true}
      >
        <div className={styles.faqContent}>
          <p>{item.answer}</p>
        </div>
      </div>
    </article>
  );
}

export function FaqGrid({ items }: { items: readonly AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className={styles.faqColumns}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const isHovered = hoverIndex === index;

        return (
          <FadeIn
            key={item.question}
            delay={index * 0.03}
            direction="none"
            className={styles.faqGridItem}
          >
            <FaqCardArticle
              item={item}
              index={index}
              isOpen={isOpen}
              isHovered={isHovered}
              onToggle={() => handleToggle(index)}
              onHoverEnter={() => setHoverIndex(index)}
              onHoverLeave={() => setHoverIndex(null)}
            />
          </FadeIn>
        );
      })}
    </div>
  );
}
