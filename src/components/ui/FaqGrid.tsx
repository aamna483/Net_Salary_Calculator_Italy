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

/** Matches `.faqContent` max-height — reserve so the footer never shifts on expand. */
const ANSWER_RESERVE = 140;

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
  allowHover = true,
  index,
  onToggle,
  onHoverEnter,
  onHoverLeave,
}: {
  item: AccordionItem;
  isOpen: boolean;
  isHovered?: boolean;
  allowHover?: boolean;
  index: number;
  onToggle?: () => void;
  onHoverEnter?: () => void;
  onHoverLeave?: () => void;
}) {
  return (
    <article
      className={`${styles.faqCard} ${isOpen ? styles.faqCardOpen : ""} ${allowHover && isHovered && !isOpen ? styles.faqCardHover : ""}`}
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
  const allowHover = openIndex === null;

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
            allowHover={allowHover}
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
  const collapsedHeightRef = useRef<number | null>(null);
  const [reservedHeight, setReservedHeight] = useState<number | undefined>(
    undefined,
  );

  const mobileEntries = useMemo(
    () => items.map((item, index) => ({ item, index })),
    [items],
  );

  const columns = useMemo(() => {
    const left: ColumnEntry[] = [];
    const right: ColumnEntry[] = [];

    items.forEach((item, index) => {
      const entry = { item, index };
      if (index % 2 === 0) {
        left.push(entry);
      } else {
        right.push(entry);
      }
    });

    return [left, right];
  }, [items]);

  // Lock wrap height from collapsed snapshot so expand never moves the footer.
  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!el) return;

    if (openIndex === null) {
      collapsedHeightRef.current = el.offsetHeight;
    }

    if (collapsedHeightRef.current !== null) {
      setReservedHeight(collapsedHeightRef.current + ANSWER_RESERVE);
    }
  }, [openIndex, isMobile, items]);

  // Equal facing card heights while collapsed (independent columns, no row stretch).
  useLayoutEffect(() => {
    const root = innerRef.current;
    if (!root || isMobile) return;

    const cards = root.querySelectorAll<HTMLElement>(`.${styles.faqCard}`);
    cards.forEach((card) => {
      card.style.minHeight = "";
    });

    if (openIndex !== null) return;

    const columnEls = root.querySelectorAll<HTMLElement>(`.${styles.faqColumn}`);
    if (columnEls.length < 2) return;

    const leftCards = columnEls[0].querySelectorAll<HTMLElement>(`.${styles.faqCard}`);
    const rightCards = columnEls[1].querySelectorAll<HTMLElement>(`.${styles.faqCard}`);
    const pairCount = Math.max(leftCards.length, rightCards.length);

    for (let i = 0; i < pairCount; i++) {
      const left = leftCards[i];
      const right = rightCards[i];
      const maxHeight = Math.max(left?.offsetHeight ?? 0, right?.offsetHeight ?? 0);

      if (left && maxHeight > 0) {
        left.style.minHeight = `${maxHeight}px`;
      }
      if (right && maxHeight > 0) {
        right.style.minHeight = `${maxHeight}px`;
      }
    }
  }, [openIndex, isMobile, items, reservedHeight]);

  const wrapStyle = reservedHeight ? { minHeight: reservedHeight } : undefined;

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
        {columns.map((column, columnIndex) => (
          <FaqColumn
            key={columnIndex}
            entries={column}
            openIndex={openIndex}
            hoverIndex={hoverIndex}
            onToggle={handleToggle}
            onHoverEnter={setHoverIndex}
            onHoverLeave={() => setHoverIndex(null)}
          />
        ))}
      </div>
    </div>
  );
}
