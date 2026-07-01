"use client";

import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";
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

function FaqMeasureLayer({
  measureRef,
  rows,
  items,
}: {
  measureRef: RefObject<HTMLDivElement | null>;
  rows: AccordionItem[][];
  items: readonly AccordionItem[];
}) {
  return (
    <div ref={measureRef} className={styles.faqMeasure} aria-hidden>
      <div className={styles.faqMeasureDesktop}>
        {rows.map((rowItems, rowIndex) => (
          <div key={rowIndex} className={styles.faqMeasureRowGroup}>
            <div className={styles.faqMeasureScenario} data-faq-row={rowIndex}>
              <div className={styles.faqRow}>
                {rowItems.map((item, colIndex) => (
                  <FaqCardArticle
                    key={item.question}
                    item={item}
                    index={rowIndex * 2 + colIndex}
                    isOpen={false}
                  />
                ))}
              </div>
            </div>
            {rowItems.map((_, openCol) => (
              <div key={openCol} className={styles.faqMeasureScenario} data-faq-row={rowIndex}>
                <div className={styles.faqRow}>
                  {rowItems.map((item, colIndex) => (
                    <FaqCardArticle
                      key={item.question}
                      item={item}
                      index={rowIndex * 2 + colIndex}
                      isOpen={colIndex === openCol}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.faqMeasureMobile}>
        {items.map((_, openIndex) => (
          <div key={openIndex} className={styles.faqMeasureScenario} data-faq-mobile>
            <div className={styles.faqRows}>
              {items.map((item, index) => (
                <div key={item.question} className={styles.faqRow}>
                  <FaqCardArticle item={item} index={index} isOpen={index === openIndex} />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function useFaqReservedHeights(
  measureRef: RefObject<HTMLDivElement | null>,
  rowCount: number,
  itemCount: number,
) {
  const [heights, setHeights] = useState<{ rows: number[]; mobile: number }>({
    rows: [],
    mobile: 0,
  });

  useLayoutEffect(() => {
    const root = measureRef.current;
    if (!root) return;

    const measure = () => {
      const rowHeights: number[] = [];

      for (let rowIndex = 0; rowIndex < rowCount; rowIndex += 1) {
        const scenarios = root.querySelectorAll(`[data-faq-row="${rowIndex}"]`);
        let rowMax = 0;
        scenarios.forEach((scenario) => {
          rowMax = Math.max(rowMax, scenario.getBoundingClientRect().height);
        });
        rowHeights[rowIndex] = rowMax;
      }

      let mobileMax = 0;
      root.querySelectorAll("[data-faq-mobile]").forEach((scenario) => {
        mobileMax = Math.max(mobileMax, scenario.getBoundingClientRect().height);
      });

      setHeights((current) => {
        const sameRows =
          current.rows.length === rowHeights.length &&
          current.rows.every((value, index) => value === rowHeights[index]);
        if (sameRows && current.mobile === mobileMax) {
          return current;
        }
        return { rows: rowHeights, mobile: mobileMax };
      });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [measureRef, rowCount, itemCount]);

  return heights;
}

export function FaqGrid({ items }: { items: readonly AccordionItem[] }) {
  const measureRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const rows = useMemo(() => {
    const pairs: AccordionItem[][] = [];
    for (let i = 0; i < items.length; i += 2) {
      pairs.push(items.slice(i, i + 2));
    }
    return pairs;
  }, [items]);

  const { rows: rowHeights, mobile: mobileHeight } = useFaqReservedHeights(
    measureRef,
    rows.length,
    items.length,
  );

  const handleToggle = (index: number) => {
    setHoverIndex(null);
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className={styles.faqGridWrap}>
      <FaqMeasureLayer measureRef={measureRef} rows={rows} items={items} />

      <div
        className={styles.faqRows}
        style={
          mobileHeight
            ? ({ "--faq-grid-min-mobile": `${mobileHeight}px` } as CSSProperties)
            : undefined
        }
      >
        {rows.map((rowItems, rowIndex) => (
          <div
            key={rowIndex}
            className={styles.faqRow}
            style={
              rowHeights[rowIndex]
                ? ({ minHeight: `${rowHeights[rowIndex]}px` } as CSSProperties)
                : undefined
            }
          >
            {rowItems.map((item, colIndex) => {
              const index = rowIndex * 2 + colIndex;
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
        ))}
      </div>
    </div>
  );
}
