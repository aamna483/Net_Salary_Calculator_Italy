"use client";

import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import type { AccordionItem } from "@/components/ui/Accordion";
import { formatFaqQuestion } from "@/lib/heading-case";
import styles from "@/components/sections/FAQ.module.css";

/** Space (px) reserved below the cards for one open answer, so the footer never shifts. */
const ANSWER_RESERVE = 0;

function useIsMobile(breakpoint = 768) {
  const query = `(max-width: ${breakpoint}px)`;

  return useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onStoreChange);
      return () => media.removeEventListener("change", onStoreChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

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
      <div className={styles.faqCardHead}>
        <h3 className={styles.faqQuestion}>
          <button
            type="button"
            className={styles.faqTrigger}
            onClick={onToggle}
            aria-expanded={isOpen}
            id={`faq-trigger-${index}`}
          >
            <span className={styles.faqQuestionText}>{formatFaqQuestion(item.question)}</span>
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
      </div>
    </article>
  );
}

type ColumnEntry = {
  item: AccordionItem;
  index: number;
};

function FaqColumn({
  entries,
  openIndex,
  hoverIndex,
  onToggle,
  onHoverEnter,
  onHoverLeave,
}: {
  entries: ColumnEntry[];
  openIndex: number | null;
  hoverIndex: number | null;
  onToggle: (index: number) => void;
  onHoverEnter: (index: number) => void;
  onHoverLeave: () => void;
}) {
  return (
    <div className={styles.faqColumn}>
      {entries.map(({ item, index }) => (
        <FadeIn
          key={item.question}
          delay={index * 0.03}
          direction="none"
          className={`${styles.faqGridItem} ${openIndex === index ? styles.faqGridItemOpen : ""}`}
        >
          <FaqCardArticle
            item={item}
            index={index}
            isOpen={openIndex === index}
            isHovered={hoverIndex === index}
            onToggle={() => onToggle(index)}
            onHoverEnter={() => onHoverEnter(index)}
            onHoverLeave={onHoverLeave}
          />
        </FadeIn>
      ))}
    </div>
  );
}

export function FaqGrid({ items }: { items: readonly AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const isMobile = useIsMobile();
  const innerRef = useRef<HTMLDivElement>(null);
  const [reservedHeight, setReservedHeight] = useState<number | undefined>(
    undefined,
  );

  // Measure the collapsed height and reserve room for one open answer, so the
  // grid keeps a constant height (no footer shift) while answers expand inline.
  useLayoutEffect(() => {
    if (openIndex !== null) return;
    const el = innerRef.current;
    if (!el) return;
    setReservedHeight(el.offsetHeight + ANSWER_RESERVE);
  }, [openIndex, isMobile, items]);

  const wrapStyle = reservedHeight ? { minHeight: reservedHeight } : undefined;

  const mobileEntries = useMemo(
    () => items.map((item, index) => ({ item, index })),
    [items],
  );

  const handleToggle = (index: number) => {
    setHoverIndex(null);
    setOpenIndex((current) => (current === index ? null : index));
  };

  if (isMobile) {
    return (
      <div className={styles.faqGridWrap} style={wrapStyle}>
        <div ref={innerRef}>
          <FaqColumn
            entries={mobileEntries}
            openIndex={openIndex}
            hoverIndex={hoverIndex}
            onToggle={handleToggle}
            onHoverEnter={setHoverIndex}
            onHoverLeave={() => setHoverIndex(null)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.faqGridWrap} style={wrapStyle}>
      <div className={styles.faqColumns} ref={innerRef}>
        {items.map((item, index) => (
          <FadeIn
            key={item.question}
            delay={index * 0.03}
            direction="none"
            className={`${styles.faqGridItem} ${openIndex === index ? styles.faqGridItemOpen : ""}`}
          >
            <FaqCardArticle
              item={item}
              index={index}
              isOpen={openIndex === index}
              isHovered={hoverIndex === index}
              onToggle={() => handleToggle(index)}
              onHoverEnter={() => setHoverIndex(index)}
              onHoverLeave={() => setHoverIndex(null)}
            />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
